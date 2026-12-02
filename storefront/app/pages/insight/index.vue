<template>
  <main class="min-h-screen bg-white text-[#092F50] antialiased selection:bg-[#0869B2] selection:text-white">
    <InsightHero />
    <InsightArticles />
    <HomeCta />
  </main>
</template>

<script setup lang="ts">
import { useSeoText } from "~/composables/useSeoText";
import { useLanguage } from "~/composables/useLanguage";

definePageMeta({
  alias: ["/insigth", "/insights"],
});

const { currentLocale } = useLanguage();
const { toSafeJsonLd } = useSeoText();
const config = useRuntimeConfig();
const siteUrl = (config.public.siteUrl || "https://apconsulting.id").replace(/\/+$/, "").replace("://www.", "://");
const canonicalUrl = `${siteUrl}/insight`;
const title = "Insight Pajak & Artikel Perpajakan";
const description =
  "Insight Pajak dari AP Consulting: pembaruan regulasi perpajakan, panduan kepatuhan SPT, praktik akuntansi, dan strategi keuangan bisnis di Indonesia.";

useSeoMeta({
  title,
  ogTitle: `${title} | AP Consulting`,
  description,
  ogDescription: description,
  ogImage: `${siteUrl}/images/redesign/logo.webp`,
  ogUrl: canonicalUrl,
  twitterCard: "summary_large_image",
  twitterTitle: `${title} | AP Consulting`,
  twitterDescription: description,
  twitterImage: `${siteUrl}/images/redesign/logo.webp`,
  robots: () => (currentLocale.value === "en" ? "noindex, nofollow" : "index, follow"),
});

useHead({
  link: [
    { rel: "canonical", href: canonicalUrl },
    { rel: "alternate", hreflang: "id", href: canonicalUrl },
    { rel: "alternate", hreflang: "x-default", href: canonicalUrl },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: toSafeJsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${siteUrl}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Insight Pajak",
                item: canonicalUrl,
              },
            ],
          },
          {
            "@type": "Blog",
            name: title,
            description,
            url: canonicalUrl,
            inLanguage: "id-ID",
            publisher: {
              "@type": "Organization",
              "@id": `${siteUrl}/#organization`,
              name: "AP Consulting",
              logo: `${siteUrl}/images/redesign/logo.webp`,
            },
          },
        ],
      }),
    },
  ],
});
</script>
