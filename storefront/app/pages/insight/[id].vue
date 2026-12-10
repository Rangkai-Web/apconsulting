<template>
  <main class="min-h-screen bg-white text-[#092F50] antialiased selection:bg-[#0869B2] selection:text-white">
    <!-- Top Editorial Breadcrumb & Header Band -->
    <section class="bg-[#F4F9FE] border-b border-[#DCE8F5] py-10 sm:py-12 lg:py-14">
      <div class="mx-auto max-w-[880px] px-5 sm:px-6 lg:px-8">
        <!-- Breadcrumb (mirrors the BreadcrumbList JSON-LD) -->
        <nav aria-label="Breadcrumb" class="text-xs sm:text-sm">
          <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#52687B]">
            <li>
              <NuxtLink to="/" class="font-semibold text-[#0869B2] hover:text-[#06477D] transition-colors">
                {{ currentLocale === "en" ? "Home" : "Beranda" }}
              </NuxtLink>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <NuxtLink to="/insight" class="font-semibold text-[#0869B2] hover:text-[#06477D] transition-colors">
                Insight
              </NuxtLink>
            </li>
            <template v-if="article">
              <li aria-hidden="true">/</li>
              <li aria-current="page" class="line-clamp-1 max-w-[60ch]">{{ article.title }}</li>
            </template>
          </ol>
        </nav>

        <!-- Skeleton Header -->
        <div v-if="pending" class="mt-6 space-y-4 animate-pulse">
          <div class="h-6 w-28 bg-[#DCE8F5] rounded-[2px]" />
          <div class="h-10 w-5/6 bg-[#DCE8F5] rounded-[2px]" />
          <div class="h-4 w-1/2 bg-[#DCE8F5] rounded-[2px]" />
        </div>

        <!-- Article Header -->
        <div v-else-if="article" class="mt-6">
          <span
            class="inline-block px-3 py-1 rounded-[2px] text-[11px] font-bold uppercase tracking-[0.12em] bg-[#E6F2FC] text-[#0869B2] border border-[#CFE4F7]"
          >
            {{ article.category_label || article.category }}
          </span>

          <h1
            class="mt-4 text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#092F50] leading-[1.18] tracking-[-0.025em]"
          >
            {{ article.title }}
          </h1>

          <div
            class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-[#52687B]"
          >
            <span class="font-bold text-[#092F50]">
              {{ article.author_name || t("insight.hero.author") }}
            </span>
            <span v-if="article.reviewed_by" data-testid="article-reviewed-by">
              {{ currentLocale === "en" ? "Reviewed by" : "Ditinjau oleh" }}
              <span class="font-semibold text-[#092F50]">{{ article.reviewed_by }}</span>
            </span>
            <span class="flex items-center gap-1.5">
              <UIcon name="i-heroicons-calendar" class="size-4 text-[#0869B2]" />
              {{ formatDate(article.published_at, currentLocale) }}
            </span>
            <span class="flex items-center gap-1.5">
              <UIcon name="i-heroicons-clock" class="size-4 text-[#0869B2]" />
              {{
                article.read_time
                  ? `${article.read_time} ${currentLocale === "en" ? "mins" : "Menit"}`
                  : t("insight.hero.readTime")
              }}
            </span>
            <ShareButton :url="canonicalUrl" :title="article.title" />
          </div>
        </div>
      </div>
    </section>

    <!-- Article Body Section -->
    <section class="py-10 sm:py-12 lg:py-16">
      <div class="mx-auto max-w-[880px] px-5 sm:px-6 lg:px-8">
        <!-- Skeleton Body -->
        <div v-if="pending" class="space-y-6 animate-pulse">
          <div class="h-72 sm:h-96 w-full bg-[#EBF3FA] rounded-[2px]" />
          <div class="space-y-3 pt-4">
            <div class="h-4 w-full bg-[#EBF3FA]" />
            <div class="h-4 w-full bg-[#EBF3FA]" />
            <div class="h-4 w-4/5 bg-[#EBF3FA]" />
          </div>
        </div>

        <!-- 404 / Empty State -->
        <div
          v-else-if="!article"
          class="p-10 sm:p-12 text-center border border-dashed border-[#B9D3EB] rounded-[2px] bg-[#F4F9FE]"
        >
          <UIcon
            name="i-heroicons-document-text"
            class="size-12 text-[#0869B2] mx-auto"
          />
          <h2 class="mt-4 text-xl sm:text-2xl font-bold text-[#092F50]">
            {{
              currentLocale === "en"
                ? "Article Not Found"
                : "Artikel Tidak Ditemukan"
            }}
          </h2>
          <p class="mt-2 text-sm text-[#52687B] max-w-md mx-auto">
            {{
              currentLocale === "en"
                ? "The article you are looking for might have been moved or removed."
                : "Artikel yang Anda cari tidak dapat ditemukan atau telah dipindahkan."
            }}
          </p>
          <NuxtLink
            to="/insight"
            class="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#0869B2] hover:bg-[#075997] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
          >
            <span>←</span>
            <span>{{ t("insight.detail.backLink") }}</span>
          </NuxtLink>
        </div>

        <!-- Article Content State -->
        <article v-else>
          <!-- Featured Image -->
          <div
            class="overflow-hidden aspect-[16/9] rounded-[2px] border border-[#DCE8F5] bg-[#EBF3FA]"
          >
            <img
              :src="resolveImageUrl(article.cover_image, '/images/redesign/article-featured.webp')"
              :alt="article.cover_image_alt || article.title"
              class="size-full object-cover"
            />
          </div>

          <!-- Article Excerpt / Highlight -->
          <div
            v-if="article.excerpt"
            class="mt-8 p-5 sm:p-6 bg-[#F4F9FE] border-l-4 border-[#0869B2] rounded-r-[2px]"
          >
            <p
              class="text-sm sm:text-base text-[#092F50] font-medium leading-[1.7] italic"
            >
              {{ article.excerpt }}
            </p>
          </div>

          <!-- Article Body Content -->
          <div
            class="mt-8 article-content text-[#2E465C] text-[15.5px] sm:text-[17px] leading-[1.8] font-normal space-y-5"
            v-html="formattedContent"
          />

          <!-- General Tax Information Disclaimer -->
          <div
            class="mt-8 pb-10 border-b border-[#DCE8F5]"
            role="note"
          >
            <div
              class="p-4 sm:p-5 bg-[#F4F9FE] border border-[#DCE8F5] rounded-[2px] flex items-start gap-3 text-xs sm:text-[13px] text-[#52687B] leading-relaxed"
            >
              <UIcon name="i-heroicons-information-circle" class="size-5 text-[#0869B2] shrink-0 mt-0.5" />
              <p>
                <strong class="font-semibold text-[#092F50]">Disclaimer:</strong>
                Informasi ini bersifat umum dan bukan nasihat pajak untuk kasus tertentu.
              </p>
            </div>
          </div>

          <!-- Bottom Navigation -->
          <div
            class="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <NuxtLink
              to="/insight"
              class="group inline-flex items-center gap-2 text-sm font-bold text-[#0869B2] hover:text-[#06477D] transition-colors"
            >
              <span class="transition-transform duration-200 group-hover:-translate-x-1">←</span>
              <span>{{ t("insight.detail.exploreMore") }}</span>
            </NuxtLink>

            <NuxtLink
              to="/contact"
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#0869B2] hover:bg-[#075997] text-white text-sm font-bold transition-colors shadow-xs"
            >
              <span>{{ t("insight.detail.discussBtn") }}</span>
              <span>→</span>
            </NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- Consultation CTA Banner -->
    <HomeCta />
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useLanguage } from "~/composables/useLanguage";
import { useSeoText } from "~/composables/useSeoText";
import { getApiBaseUrl, resolveImageUrl, formatDate, safeUseFetch } from "~/utils/api";
import { extractFaqsFromHtml } from "~/utils/articles";

interface ArticleDetail {
  id: number;
  title: string;
  slug: string;
  category: string;
  category_label?: string;
  excerpt: string;
  content: string;
  cover_image?: string;
  cover_image_alt?: string;
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  author_name?: string;
  reviewed_by?: string | null;
  read_time?: number;
  published_at?: string;
  updated_at?: string;
}

definePageMeta({
  alias: ["/insigth/:id", "/insights/:id"],
});

const { t, currentLocale } = useLanguage();
const { toSafeJsonLd, toPlainText } = useSeoText();
const route = useRoute();
const config = useRuntimeConfig();
const apiBase = getApiBaseUrl();
const siteUrl = (config.public.siteUrl || "https://apconsulting.id")
  .replace(/\/+$/, "")
  .replace("://www.", "://");

const articleId = computed(() => {
  return Array.isArray(route.params.id) ? route.params.id[0] : route.params.id;
});

const { data: apiResponse, pending, error } = await safeUseFetch<{ data: ArticleDetail | ArticleDetail[] }>(
  () => `${apiBase}/articles/${encodeURIComponent(articleId.value || "")}?lang=${currentLocale.value}`,
  {
    key: `article-detail-${articleId.value}`,
    watch: [articleId, currentLocale],
  }
);

// Unknown article slug → real HTTP 404 instead of a soft-404 empty state
if (error.value?.statusCode === 404) {
  throw createError({
    statusCode: 404,
    statusMessage: "Artikel Tidak Ditemukan",
    fatal: true,
  });
}

// API down / rate-limited during SSR → 503 so crawlers retry instead of indexing an empty page
if (import.meta.server && error.value) {
  throw createError({
    statusCode: 503,
    statusMessage: "Layanan Sementara Tidak Tersedia",
    fatal: true,
  });
}

const article = computed<ArticleDetail | null>(() => {
  const data = apiResponse.value?.data;
  if (!data) return null;
  if (Array.isArray(data)) {
    return data[0] ?? null;
  }
  return data;
});

const formattedContent = computed(() => {
  const rawContent = article.value?.content;
  if (!rawContent) return "";
  // Legacy-imported body images often lack alt; fall back to the article title
  const altText = (article.value?.title || "").replace(/[&"<>]/g, (c) => `&#${c.charCodeAt(0)};`);
  return rawContent
    .replace(/<img\b(?![^>]*\balt=)/gi, `<img alt="${altText}"`)
    .replace(
    /(<div[^>]*class="[^"]*table-wrapper[^"]*"[^>]*>[\s\S]*?<\/div>)|(<table[\s\S]*?<\/table>)/gi,
    (match, alreadyWrapped, tableOnly) => {
      if (alreadyWrapped) return alreadyWrapped;
      return `<div class="table-wrapper" tabindex="0" role="region" aria-label="Tabel Data">${tableOnly}</div>`;
    }
  );
});

const rawPageTitle = computed(() => {
  const base = article.value?.meta_title || article.value?.title || "Insight Detail";
  const cleaned = base.replace(/(\s*\|\s*AP Consulting)+$/i, "").trim();
  return `${cleaned} | AP Consulting`;
});

const pageDescription = computed(() => {
  if (article.value?.meta_description) {
    return toPlainText(article.value.meta_description, 160);
  }
  return article.value?.excerpt ? toPlainText(article.value.excerpt, 160) : "AP Consulting Article Insight";
});

const pageImage = computed(() =>
  article.value?.cover_image
    ? resolveImageUrl(article.value.cover_image)
    : `${siteUrl}/images/redesign/logo.webp`
);

const canonicalUrl = computed(() => {
  if (article.value?.canonical_url) {
    return article.value.canonical_url.replace("://www.", "://");
  }
  const slug = article.value?.slug || articleId.value;
  return `${siteUrl}/insight/${slug}`;
});

const articleFaqs = computed(() => extractFaqsFromHtml(article.value?.content));

useSeoMeta({
  title: rawPageTitle,
  ogTitle: rawPageTitle,
  description: pageDescription,
  ogDescription: pageDescription,
  ogImage: pageImage,
  ogImageAlt: () => article.value?.cover_image_alt || rawPageTitle.value,
  ogUrl: canonicalUrl,
  ogType: "article",
  articlePublishedTime: () => article.value?.published_at,
  articleModifiedTime: () => article.value?.updated_at || article.value?.published_at,
  twitterCard: "summary_large_image",
  twitterTitle: rawPageTitle,
  twitterDescription: pageDescription,
  twitterImage: pageImage,
  robots: () => (currentLocale.value === "en" ? "noindex, nofollow" : "index, follow"),
});

useHead(() => ({
  link: [
    { rel: "canonical", href: canonicalUrl.value },
    { rel: "alternate", hreflang: "id", href: canonicalUrl.value },
    { rel: "alternate", hreflang: "x-default", href: canonicalUrl.value },
  ],
  script: article.value
    ? [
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
                    item: `${siteUrl}/insight`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: article.value.title,
                    item: canonicalUrl.value,
                  },
                ],
              },
              {
                "@type": ["Organization", "LocalBusiness", "AccountingService"],
                "@id": `${siteUrl}/#organization`,
                name: "AP Consulting",
                url: siteUrl,
                logo: `${siteUrl}/images/redesign/logo.webp`,
                telephone: "+6285754172217",
                email: "contact@apconsulting.id",
                priceRange: "$$",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "SUN Plaza, Jl. Meruya Ilir Raya No. 20, Kec. Kembangan",
                  addressLocality: "Jakarta Barat",
                  addressRegion: "DKI Jakarta",
                  postalCode: "11620",
                  addressCountry: "ID",
                },
              },
              {
                "@type": ["Article", "BlogPosting"],
                headline: article.value.title,
                description: pageDescription.value,
                image: [pageImage.value],
                datePublished: article.value.published_at,
                dateModified: article.value.updated_at || article.value.published_at,
                inLanguage: "id-ID",
                author: {
                  "@type": "Person",
                  name: article.value.author_name || "Andry Phangkawira, S.E., Ak., BKP.",
                },
                publisher: {
                  "@type": "Organization",
                  "@id": `${siteUrl}/#organization`,
                  name: "AP Consulting",
                  logo: {
                    "@type": "ImageObject",
                    url: `${siteUrl}/images/redesign/logo.webp`,
                  },
                },
                mainEntityOfPage: {
                  "@type": "WebPage",
                  "@id": canonicalUrl.value,
                },
              },
              ...(articleFaqs.value.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: articleFaqs.value.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: faq.answer,
                        },
                      })),
                    },
                  ]
                : []),
            ],
          }),
        },
      ]
    : [],
}));
</script>

<style>
.article-content p {
  margin-bottom: 1.25rem;
}
.article-content h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #092F50;
  margin-top: 2rem;
  margin-bottom: 1rem;
}
.article-content h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #092F50;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}
.article-content ul {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}
.article-content ol {
  list-style-type: decimal;
  padding-left: 1.5rem;
  margin-bottom: 1.25rem;
}
.article-content blockquote {
  padding: 1rem 1.5rem;
  background-color: #F4F9FE;
  border-left: 4px solid #0869B2;
  font-style: italic;
  margin-bottom: 1.25rem;
}
.article-content a {
  color: #0869B2;
  text-decoration: underline;
}

/* Table Styles */
.article-content .table-wrapper {
  width: 100%;
  overflow-x: auto;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  -webkit-overflow-scrolling: touch;
}

.article-content table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #DCE8F5;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: left;
}

@media (min-width: 768px) {
  .article-content table {
    font-size: 0.9375rem;
  }
}

.article-content .table-wrapper table {
  margin-top: 0;
  margin-bottom: 0;
}

.article-content thead {
  background-color: #F4F9FE;
}

.article-content th {
  border: 1px solid #DCE8F5;
  padding: 0.75rem 1rem;
  font-weight: 600;
  color: #092F50;
  background-color: #F4F9FE;
  text-align: left;
  vertical-align: top;
}

.article-content td {
  border: 1px solid #DCE8F5;
  padding: 0.75rem 1rem;
  color: #2E465C;
  vertical-align: top;
}

.article-content tr:nth-child(even) td {
  background-color: #FAFCFF;
}

.article-content tr:hover td {
  background-color: #F0F7FF;
}

.article-content th p,
.article-content td p {
  margin-bottom: 0.35rem;
  line-height: 1.5;
}

.article-content th p:last-child,
.article-content td p:last-child {
  margin-bottom: 0;
}

.article-content th strong,
.article-content td strong {
  color: #092F50;
}
</style>
