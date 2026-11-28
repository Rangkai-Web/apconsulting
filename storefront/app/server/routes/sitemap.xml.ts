export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const siteUrl = config.public.siteUrl || "https://apconsulting.id";
  const apiBase = config.public.apiBase || "https://admin.apconsulting.id/api";
  const today: string = String(new Date().toISOString().split("T")[0] || "2026-11-28");

  const staticUrls = [
    { loc: `${siteUrl}/`, lastmod: today, changefreq: "daily", priority: 1.0 },
    { loc: `${siteUrl}/services`, lastmod: today, changefreq: "weekly", priority: 0.9 },
    { loc: `${siteUrl}/about`, lastmod: today, changefreq: "monthly", priority: 0.8 },
    { loc: `${siteUrl}/insight`, lastmod: today, changefreq: "daily", priority: 0.8 },
    { loc: `${siteUrl}/contact`, lastmod: today, changefreq: "monthly", priority: 0.8 },
  ];

  let landingUrls: Array<{ loc: string; lastmod: string; changefreq: string; priority: number }> = [];

  try {
    const landingRes = await $fetch<{
      data: Array<{ slug: string; updated_at?: string }>;
    }>(`${apiBase}/landing-pages`);

    if (landingRes?.data && Array.isArray(landingRes.data)) {
      landingUrls = landingRes.data.map((item) => ({
        loc: `${siteUrl}/${item.slug}`,
        lastmod: String(item.updated_at?.split("T")[0] || today),
        changefreq: "weekly",
        priority: 0.8,
      }));
    }
  } catch {
    // Fallback to static 7 landing pages
    landingUrls = [
      { loc: `${siteUrl}/konsultan-pajak-jakarta-barat`, lastmod: today, changefreq: "weekly", priority: 0.8 },
      { loc: `${siteUrl}/konsultan-pajak-di-alam-sutera-tangerang`, lastmod: today, changefreq: "weekly", priority: 0.8 },
      { loc: `${siteUrl}/jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan`, lastmod: today, changefreq: "weekly", priority: 0.8 },
      { loc: `${siteUrl}/konsultan-pajak-jakarta-selatan-terpercaya-18`, lastmod: today, changefreq: "weekly", priority: 0.8 },
      { loc: `${siteUrl}/rekomendasi-jasa-tax-consultant-di-jakarta-19`, lastmod: today, changefreq: "weekly", priority: 0.8 },
      { loc: `${siteUrl}/jasa-pajak-jakarta-untuk-bisnis-dan-pribadi-14`, lastmod: today, changefreq: "weekly", priority: 0.8 },
      { loc: `${siteUrl}/jasa-pendampingan-pemeriksaan-pajak-terbaik-jakarta-13`, lastmod: today, changefreq: "weekly", priority: 0.8 },
    ];
  }

  let articleUrls: Array<{ loc: string; lastmod: string; changefreq: string; priority: number }> = [];

  try {
    const res = await $fetch<{
      data: Array<{ slug?: string; id: number; published_at?: string; updated_at?: string }>;
    }>(`${apiBase}/articles?per_page=100`);

    if (res?.data && Array.isArray(res.data)) {
      articleUrls = res.data.map((item) => {
        const lastmodDate: string = String(item.updated_at?.split("T")[0] || item.published_at || today);
        return {
          loc: `${siteUrl}/insight/${item.slug || item.id}`,
          lastmod: lastmodDate,
          changefreq: "monthly",
          priority: 0.7,
        };
      });
    }
  } catch {
    articleUrls = [
      { loc: `${siteUrl}/insight/new-business-do-you-need-to-pay-tax-right-away`, lastmod: "2023-12-18", changefreq: "monthly", priority: 0.7 },
      { loc: `${siteUrl}/insight/padankan-nik-npwp`, lastmod: "2023-12-15", changefreq: "monthly", priority: 0.7 },
      { loc: `${siteUrl}/insight/konsultan-pajak-spt-tahunan`, lastmod: "2023-10-18", changefreq: "monthly", priority: 0.7 },
    ];
  }

  const allUrls = [...staticUrls, ...landingUrls, ...articleUrls];

  const xmlEntries = allUrls
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
    )
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>`;

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=3600, s-maxage=3600");
  return sitemapXml;
});
