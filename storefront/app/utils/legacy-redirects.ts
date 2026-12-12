import { DUPLICATE_ARTICLE_REDIRECTS } from "./articles";

// Old-site article URLs with a typo slug -> the article's real URL.
// Never list a slug that still exists in the DB: its own URL would redirect away.
// Indexed in Google Search Console / client SEO checklist.
const LEGACY_ARTICLE_MAP: Record<string, string> = {
  "/article/detail/syarat-dancara-membuat-npwpbagi-orang-pribadi":
    "/article/detail/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi",
};

/**
 * Resolve a legacy/duplicate URL path to its canonical destination.
 * Canonical URLs follow the old site: /service, /article, /article/detail/<slug>.
 * Returns null when the path needs no redirect. Pure function: shared by the
 * Nitro server middleware (real HTTP 301) and the client route middleware.
 */
export function resolveLegacyRedirect(rawPath: string): string | null {
  // Strip trailing slashes for clean lookup, preserve root '/'
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;
  const target = resolveTarget(path.toLowerCase());
  // Already canonical (exact case) -> no redirect, otherwise we'd loop
  return target && target !== path ? target : null;
}

const articleUrl = (slug: string) =>
  `/article/detail/${DUPLICATE_ARTICLE_REDIRECTS[slug] || slug}`;

function resolveTarget(lowerPath: string): string | null {
  // 1. Core top-level pages. /services, /insight* were the new-UI URLs before
  //    the switch back to the old-site URLs; keep them redirecting.
  if (lowerPath === "/service" || lowerPath.startsWith("/service/")) return "/service";
  if (lowerPath === "/services" || lowerPath.startsWith("/services/")) return "/service";
  if (["/article", "/insight", "/insights", "/insigth"].includes(lowerPath)) return "/article";
  if (lowerPath === "/english" || lowerPath === "/indonesian") return "/";

  // 2. Specific legacy article map
  if (LEGACY_ARTICLE_MAP[lowerPath]) return LEGACY_ARTICLE_MAP[lowerPath];

  // 3. Article detail: old-site path or new-UI /insight/<slug> -> /article/detail/<clean-slug>
  const m = lowerPath.match(/^\/(?:article\/detail|insights?|insigth)\/(.+)$/);
  if (m) {
    const cleanSlug = m[1].replace(/--+/g, "-").replace(/^\/+|\/+$/g, "");
    return cleanSlug ? articleUrl(cleanSlug) : "/article";
  }
  if (lowerPath.startsWith("/article/")) return "/article";

  // 4. Duplicate article slug served at the root (old site) -> canonical article
  const rootSlug = lowerPath.slice(1);
  if (DUPLICATE_ARTICLE_REDIRECTS[rootSlug]) return articleUrl(rootSlug);

  return null;
}
