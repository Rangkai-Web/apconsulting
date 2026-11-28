export default defineNuxtRouteMiddleware((to) => {
  // Strip trailing slashes for clean lookup, preserve root '/'
  const rawPath = to.path;
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const lowerPath = path.toLowerCase();

  // 1. Core top-level redirects
  if (lowerPath === "/service") {
    return navigateTo("/services", { redirectCode: 301, external: false });
  }

  if (lowerPath === "/article") {
    return navigateTo("/insight", { redirectCode: 301, external: false });
  }

  if (lowerPath === "/english" || lowerPath === "/indonesian") {
    return navigateTo("/", { redirectCode: 301, external: false });
  }

  // 2. Specific legacy article redirects map (indexed in Google Search Console / PDF audit)
  const legacyArticleMap: Record<string, string> = {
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
    "/article/detail/ragam-layanan-pajak-dari-konsultan-pajak":
      "/services",
    "/article/detail/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi":
      "/insight/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi",
    "/article/detail/syarat-dancara-membuat-npwpbagi-orang-pribadi":
      "/insight/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi",
    "/article/detail/jasa-konsultan-pajak-di-jakarta":
      "/konsultan-pajak-jakarta-barat",
    "/article/detail/jasa-konsultan-pajak-di-tangerang-selatan":
      "/jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan",
  };

  if (legacyArticleMap[lowerPath]) {
    return navigateTo(legacyArticleMap[lowerPath], { redirectCode: 301, external: false });
  }

  // 3. Dynamic 301 redirect for all other legacy articles to their new clean /insight/<slug> URL
  if (lowerPath.startsWith("/article/detail/")) {
    const rawSlug = lowerPath.replace(/^\/article\/detail\//, "");
    const cleanSlug = rawSlug.replace(/--+/g, "-").replace(/^\/+|\/+$/g, "");
    if (cleanSlug) {
      return navigateTo(`/insight/${cleanSlug}`, { redirectCode: 301, external: false });
    }
    return navigateTo("/insight", { redirectCode: 301, external: false });
  }

  if (lowerPath.startsWith("/article/")) {
    return navigateTo("/insight", { redirectCode: 301, external: false });
  }

  if (lowerPath.startsWith("/service/")) {
    return navigateTo("/services", { redirectCode: 301, external: false });
  }
});
