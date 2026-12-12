import { writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildSitemapXml(urls, options = {}) {
  const entries = urls
    .map((item) => {
      if (typeof item === "string") {
        if (!options.detailed) {
          return `  <url><loc>${escapeXml(item)}</loc></url>`;
        }
        return `  <url>\n    <loc>${escapeXml(item)}</loc>\n  </url>`;
      }
      const loc = `    <loc>${escapeXml(item.loc)}</loc>`;
      const lastmod = item.lastmod ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>` : "";
      const changefreq = item.changefreq ? `\n    <changefreq>${escapeXml(item.changefreq)}</changefreq>` : "";
      const priority = item.priority !== undefined ? `\n    <priority>${item.priority.toFixed(1)}</priority>` : "";
      const alternates = (item.alternates || [])
        .map(
          (alt) =>
            `\n    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
        )
        .join("");
      return `  <url>\n${loc}${lastmod}${changefreq}${priority}${alternates}\n  </url>`;
    })
    .join("\n");

  const xhtmlNs = urls.some((u) => typeof u === "object" && u.alternates?.length)
    ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"'
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${xhtmlNs}>\n${entries}\n</urlset>\n`;
}

const EXCLUDED_DUPLICATE_SLUGS = new Set([
  "new-business-do-you-need-to-pay-tax-right-away",
  "padankan-nik-npwp",
  "konsultan-pajak-spt-tahunan",
]);

async function fetchAllArticleIdentifiers(apiBase) {
  const identifiers = [];
  const seen = new Set();
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const response = await fetch(`${apiBase}/articles?lang=id&per_page=100&page=${page}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch articles page ${page}: ${response.status}`);
    }
    const body = await response.json();
    if (Array.isArray(body.data)) {
      for (const article of body.data) {
        const id = String(article.slug || article.id || "").trim();
        if (!id || EXCLUDED_DUPLICATE_SLUGS.has(id.toLowerCase()) || seen.has(id.toLowerCase())) {
          continue;
        }
        seen.add(id.toLowerCase());
        identifiers.push(id);
      }
    }
    hasMore = Boolean(body.meta?.has_more || (body.meta?.last_page && page < body.meta.last_page));
    page += 1;
  }

  return identifiers;
}

async function main() {
  const apiBase = process.env.NUXT_PUBLIC_API_BASE || "https://admin.apconsulting.id/api";
  const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || "https://apconsulting.id";
  const outputDir = process.env.SITEMAP_OUTPUT_DIR || resolve(__dirname, "../.output/public");
  const publicDir = resolve(__dirname, "../app/public");
  const today = new Date().toISOString().split("T")[0];

  const staticRoutes = [
    {
      loc: `${siteUrl}/`,
      lastmod: today,
      changefreq: "daily",
      priority: 1.0,
    },
    {
      loc: `${siteUrl}/service`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.9,
    },
    {
      loc: `${siteUrl}/about`,
      lastmod: today,
      changefreq: "monthly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/article`,
      lastmod: today,
      changefreq: "daily",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/contact`,
      lastmod: today,
      changefreq: "monthly",
      priority: 0.8,
    },
    // 7 Location & Service Landing Pages
    {
      loc: `${siteUrl}/konsultan-pajak-jakarta-barat`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/konsultan-pajak-di-alam-sutera-tangerang`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/konsultan-pajak-jakarta-selatan-terpercaya-18`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/rekomendasi-jasa-tax-consultant-di-jakarta-19`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/jasa-pajak-jakarta-untuk-bisnis-dan-pribadi-14`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
    {
      loc: `${siteUrl}/jasa-pendampingan-pemeriksaan-pajak-terbaik-jakarta-13`,
      lastmod: today,
      changefreq: "weekly",
      priority: 0.8,
    },
  ];

  let articleIdentifiers = [];
  try {
    articleIdentifiers = await fetchAllArticleIdentifiers(apiBase);
  } catch (error) {
    console.warn(`[generate-sitemap] Could not fetch articles, sitemap will use static fallbacks: ${error.message}`);
    articleIdentifiers = [
      "usaha-baru-buka-harus-langsung-bayar-pajak",
      "padankan-nik-dan-npwp-sebelum-akhir-tahun-2023",
      "konsultan-pajak-spt-tahunan-tangerang-jadi-solusi-pintar-untuk-pajak-anda",
    ];
  }

  const articleRoutes = articleIdentifiers.map((id) => ({
    loc: `${siteUrl}/article/detail/${id}`,
    lastmod: today,
    changefreq: "monthly",
    priority: 0.7,
  }));

  const allRoutes = [...staticRoutes, ...articleRoutes];
  const xml = buildSitemapXml(allRoutes);

  try {
    await writeFile(resolve(outputDir, "sitemap.xml"), xml, "utf-8");
    console.log(`[generate-sitemap] Wrote .output/public/sitemap.xml with ${allRoutes.length} URLs.`);
  } catch (e) {
    // If .output/public doesn't exist yet (e.g. before generate), that's fine
  }
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((error) => {
    console.error("[generate-sitemap] Failed:", error);
    process.exit(1);
  });
}
