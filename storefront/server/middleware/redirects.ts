import { resolveLegacyRedirect } from "../../app/utils/legacy-redirects";

// Single-hop 301 for every legacy variation: www → non-www, legacy paths,
// letter case and trailing slashes are all resolved into ONE redirect.
export default defineEventHandler((event) => {
  const method = event.method;
  if (method !== "GET" && method !== "HEAD") return;

  const url = getRequestURL(event);
  if (url.pathname.startsWith("/_") || url.pathname.startsWith("/api/")) return;

  const isWww = url.hostname.toLowerCase() === "www.apconsulting.id";
  const legacyTarget = resolveLegacyRedirect(url.pathname);
  const hasTrailingSlash = url.pathname.length > 1 && url.pathname.endsWith("/");

  if (!isWww && !legacyTarget && !hasTrailingSlash) return;

  const rawTarget = legacyTarget ?? (hasTrailingSlash ? url.pathname.replace(/\/+$/, "") : url.pathname);
  // Collapse leading slashes/backslashes: "//evil.com" would otherwise be a protocol-relative open redirect
  const path = "/" + rawTarget.replace(/^[/\\]+/, "");
  const location = `${isWww ? "https://apconsulting.id" : ""}${path}${url.search}`;

  return sendRedirect(event, location, 301);
});
