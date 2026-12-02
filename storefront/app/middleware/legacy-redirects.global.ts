import { resolveLegacyRedirect } from "~/utils/legacy-redirects";

// Client-side navigation fallback. Real HTTP requests are redirected earlier
// (single 301, www + legacy path combined) by server/middleware/redirects.ts.
export default defineNuxtRouteMiddleware((to) => {
  const target = resolveLegacyRedirect(to.path);
  if (target) {
    return navigateTo(target, { redirectCode: 301, external: false });
  }
});
