import { filterPublicArticles } from "../../app/utils/articles";

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
}

const FALLBACK_LANDING_SLUGS = [
  "konsultan-pajak-jakarta-barat",
  "konsultan-pajak-di-alam-sutera-tangerang",
  "jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan",
  "konsultan-pajak-jakarta-selatan-terpercaya-18",
  "rekomendasi-jasa-tax-consultant-di-jakarta-19",
  "jasa-pajak-jakarta-untuk-bisnis-dan-pribadi-14",
  "jasa-pendampingan-pemeriksaan-pajak-terbaik-jakarta-13",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIsoDate(value?: string | null, fallback?: string): string | undefined {
  if (!value) return fallback;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toISOString().split("T")[0];
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const apiBase = ((config.public?.apiBase as string) || "https://admin.apconsulting.id/api").replace(/\/+$/, "");
  const rawSiteUrl = (config.public?.siteUrl as string) || "https://apconsulting.id";
  const siteUrl = rawSiteUrl.replace(/\/+$/, "").replace("://www.", "://");
  const today = new Date().toISOString().split("T")[0];
  const ssrKey = (config.storefrontSsrKey as string) || "";
  const fetchOpts = { timeout: 8000, headers: ssrKey ? { "X-Storefront-Key": ssrKey } : undefined };

  const entries: SitemapEntry[] = [
    { loc: `${siteUrl}/`, lastmod: today, changefreq: "daily", priority: 1.0 },
    { loc: `${siteUrl}/service`, lastmod: today, changefreq: "weekly", priority: 0.9 },
    { loc: `${siteUrl}/about`, lastmod: today, changefreq: "monthly", priority: 0.8 },
    { loc: `${siteUrl}/article`, lastmod: today, changefreq: "daily", priority: 0.8 },
    { loc: `${siteUrl}/contact`, lastmod: today, changefreq: "monthly", priority: 0.8 },
  ];

  // Fetch Landing Pages dynamically
  let landingSlugs: Array<{ slug: string; lastmod?: string }> = [];
  try {
    const landingRes = await $fetch<{ data?: Array<{ slug?: string; updated_at?: string }> }>(
      `${apiBase}/landing-pages`,
      fetchOpts
    );
    if (Array.isArray(landingRes?.data) && landingRes.data.length > 0) {
      landingSlugs = landingRes.data
        .filter((item) => Boolean(item.slug))
        .map((item) => ({
          slug: String(item.slug),
          lastmod: toIsoDate(item.updated_at, today),
        }));
    }
  } catch {
    // Fallback to known landing slugs
  }

  if (landingSlugs.length === 0) {
    landingSlugs = FALLBACK_LANDING_SLUGS.map((slug) => ({ slug, lastmod: today }));
  }

  for (const lp of landingSlugs) {
    entries.push({
      loc: `${siteUrl}/${lp.slug}`,
      lastmod: lp.lastmod || today,
      changefreq: "weekly",
      priority: 0.8,
    });
  }

  // Fetch ALL published articles (paginated, Indonesian canonical articles only)
  const collectedArticles: Array<{
    slug?: string;
    slug_id?: string;
    updated_at?: string;
    published_at?: string;
  }> = [];

  try {
    let page = 1;
    let lastPage = 1;
    do {
      const articleRes = await $fetch<{
        data?: Array<{
          slug?: string;
          slug_id?: string;
          updated_at?: string;
          published_at?: string;
        }>;
        meta?: { current_page?: number; last_page?: number };
      }>(`${apiBase}/articles?lang=id&per_page=100&page=${page}`, fetchOpts);

      if (Array.isArray(articleRes?.data)) {
        collectedArticles.push(...articleRes.data);
      }
      lastPage = articleRes?.meta?.last_page || 1;
      page += 1;
    } while (page <= lastPage && page <= 20);
  } catch {
    // Keep core + landing URLs even if article fetch temporarily fails
  }

  const uniqueArticles = filterPublicArticles(collectedArticles);
  for (const article of uniqueArticles) {
    const slug = (article.slug || article.slug_id || "").trim();
    if (!slug) continue;
    entries.push({
      loc: `${siteUrl}/article/detail/${slug}`,
      lastmod: toIsoDate(article.updated_at || article.published_at, today),
      changefreq: "monthly",
      priority: 0.7,
    });
  }

  const xmlRows = entries
    .map((item) => {
      const parts = [`    <loc>${escapeXml(item.loc)}</loc>`];
      if (item.lastmod) parts.push(`    <lastmod>${escapeXml(item.lastmod)}</lastmod>`);
      if (item.changefreq) parts.push(`    <changefreq>${escapeXml(item.changefreq)}</changefreq>`);
      if (item.priority !== undefined) parts.push(`    <priority>${item.priority.toFixed(1)}</priority>`);
      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlRows}\n</urlset>\n`;

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
  return xml;
});
