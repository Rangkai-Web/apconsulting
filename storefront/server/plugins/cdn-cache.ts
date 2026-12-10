// Let Vercel's CDN cache rendered HTML. Without this every visit waits for a full
// SSR pass (several API calls to admin.apconsulting.id), ~4s TTFB.
// Vercel's cache key includes host + path + query, and each deploy starts fresh.
// Only successful renders are cached; errors and redirects always hit the function.
// ponytail: admin edits show up within ~1 min (s-maxage); add on-demand purge if editors need instant.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("render:response", (response) => {
    if (response.statusCode && response.statusCode !== 200) return;
    // Storefront has no login/session; still never override an explicit private/no-store.
    if (/private|no-store/i.test(String(response.headers?.["cache-control"] ?? ""))) return;
    response.headers = {
      ...response.headers,
      "cache-control": "public, max-age=0, s-maxage=60, stale-while-revalidate=86400",
    };
  });
});
