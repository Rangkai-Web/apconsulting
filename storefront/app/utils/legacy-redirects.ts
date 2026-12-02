import { DUPLICATE_ARTICLE_REDIRECTS } from "./articles";

// Specific legacy article redirects (indexed in Google Search Console / client SEO checklist)
const LEGACY_ARTICLE_MAP: Record<string, string> = {
  "/article/detail/usaha-baru-buka-harus-langsung-bayar-pajak":
    "/insight/usaha-baru-buka-harus-langsung-bayar-pajak",
  "/article/detail/padankan-nik-dan-npwp-sebelum-akhir-tahun-2023":
    "/insight/padankan-nik-dan-npwp-sebelum-akhir-tahun-2023",
  "/article/detail/konsultan-pajak-spt-tahunan-tangerang-jadi-solusi-pintar-untuk-pajak-anda":
    "/konsultan-pajak-di-alam-sutera-tangerang",
  "/article/detail/mengatasi-pajak-dengan-mudah-konsultan-pajak-spt-tahunan-di-jakarta-siap-membantu":
    "/konsultan-pajak-jakarta-barat",
  "/article/detail/spt-tahunan-tanpa-stres-dengan-layanan-konsultan-pajak-profesional-di-serpong":
    "/jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan",
  "/article/detail/menggali-manfaat-jasa-konsultan-pajak-pribadi-di-tangerang":
    "/konsultan-pajak-di-alam-sutera-tangerang",
  "/article/detail/investasi-trading-saham--yuk-pahami-dulu-perpajakkannya-juga":
    "/insight/investasi-trading-saham-yuk-pahami-dulu-perpajakkannya-juga",
  "/article/detail/investasi-trading-saham-yuk-pahami-dulu-perpajakkannya-juga":
    "/insight/investasi-trading-saham-yuk-pahami-dulu-perpajakkannya-juga",
  "/article/detail/etik-profesi-yang-jadi-pedoman-bagi-konsultan-pajak":
    "/insight/etik-profesi-yang-jadi-pedoman-bagi-konsultan-pajak",
  "/article/detail/peran-konsultan-pajak-untuk-semua-kepentingan-wajib-pajak":
    "/insight/peran-konsultan-pajak-untuk-semua-kepentingan-wajib-pajak",
  "/article/detail/ragam-layanan-pajak-dari-konsultan-pajak": "/services",
  "/article/detail/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi":
    "/insight/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi",
  "/article/detail/syarat-dancara-membuat-npwpbagi-orang-pribadi":
    "/insight/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi",
  "/article/detail/jasa-konsultan-pajak-di-jakarta": "/konsultan-pajak-jakarta-barat",
  "/article/detail/jasa-konsultan-pajak-di-tangerang-selatan":
    "/jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan",
};

/**
 * Resolve a legacy/duplicate URL path to its canonical destination.
 * Returns null when the path needs no redirect. Pure function: shared by the
 * Nitro server middleware (real HTTP 301) and the client route middleware.
 */
export function resolveLegacyRedirect(rawPath: string): string | null {
  // Strip trailing slashes for clean lookup, preserve root '/'
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const lowerPath = path.toLowerCase();

  // 0. Duplicate article slugs → single canonical /insight/<slug>
  for (const [dupSlug, targetSlug] of Object.entries(DUPLICATE_ARTICLE_REDIRECTS)) {
    if (
      lowerPath === `/insight/${dupSlug}` ||
      lowerPath === `/insights/${dupSlug}` ||
      lowerPath === `/insigth/${dupSlug}` ||
      lowerPath === `/${dupSlug}`
    ) {
      return `/insight/${targetSlug}`;
    }
  }

  // 1. Core top-level redirects
  if (lowerPath === "/service") return "/services";
  if (lowerPath === "/article") return "/insight";
  if (lowerPath === "/english" || lowerPath === "/indonesian") return "/";

  // 2. Specific legacy article map
  if (LEGACY_ARTICLE_MAP[lowerPath]) return LEGACY_ARTICLE_MAP[lowerPath];

  // 3. Any other legacy article → /insight/<clean-slug>
  if (lowerPath.startsWith("/article/detail/")) {
    const cleanSlug = lowerPath
      .replace(/^\/article\/detail\//, "")
      .replace(/--+/g, "-")
      .replace(/^\/+|\/+$/g, "");
    if (cleanSlug) {
      return `/insight/${DUPLICATE_ARTICLE_REDIRECTS[cleanSlug] || cleanSlug}`;
    }
    return "/insight";
  }

  if (lowerPath.startsWith("/article/")) return "/insight";
  if (lowerPath.startsWith("/service/")) return "/services";

  return null;
}
