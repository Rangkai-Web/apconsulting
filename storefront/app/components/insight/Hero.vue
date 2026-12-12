<template>
  <section
    id="insight-hero"
    class="relative overflow-hidden bg-[#072642] text-white"
  >
    <!-- Background Image & Crisp Blue-Navy Gradient Overlay -->
    <img
      src="/images/redesign/hero-insight.webp"
      srcset="/images/redesign/hero-insight-sm.webp 768w, /images/redesign/hero-insight.webp 1600w"
      sizes="100vw"
      alt=""
      aria-hidden="true"
      class="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      loading="eager"
      fetchpriority="high"
    />
    <div
      class="absolute inset-0 bg-gradient-to-r from-[#06233D]/96 via-[#083A63]/92 to-[#0869B2]/80 pointer-events-none"
    />

    <div
      class="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16"
    >
      <!-- Page Header (Dedicated H1 for /article) -->
      <div
        class="mb-8 sm:mb-10 pb-6 border-b border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <p
            class="animate-hero-badge text-[11px] font-bold tracking-[0.14em] uppercase text-[#B9DBF4] mb-2"
          >
            {{ t("insight.hero.eyebrow") }}
          </p>
          <h1
            class="animate-hero-title text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-[-0.03em] text-white"
          >
            {{ currentLocale === "en" ? "Tax Insights" : "Insight Pajak" }}
          </h1>
        </div>
        <p class="text-sm sm:text-[15px] text-[#E1EFFA] max-w-[440px] leading-relaxed">
          {{
            currentLocale === "en"
              ? "Tax regulatory updates, compliance guidance, and practical articles from AP Consulting."
              : "Pembaruan regulasi perpajakan, panduan kepatuhan, dan artikel praktis dari AP Consulting."
          }}
        </p>
      </div>

      <div
        class="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center"
      >
        <!-- Left Column: Featured Article Editorial -->
        <div class="lg:col-span-7 flex flex-col items-start gap-4 sm:gap-5">
          <div class="animate-hero-badge flex flex-wrap items-center gap-3">
            <span
              class="px-2.5 py-0.5 rounded-[2px] bg-[#0869B2] text-white text-[10px] font-bold tracking-[0.12em] uppercase"
            >
              {{ t("insight.hero.tag") }}
            </span>
          </div>

          <NuxtLink
            :to="featuredHref"
            class="animate-hero-title group block focus:outline-none"
          >
            <h2
              class="text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.2] tracking-[-0.025em] text-white group-hover:text-[#B9E2FF] transition-colors line-clamp-3"
            >
              {{ featuredArticle?.title || t("insight.hero.title") }}
            </h2>
          </NuxtLink>

          <p
            class="animate-hero-desc text-[15px] sm:text-[16.5px] text-[#E1EFFA] leading-[1.65] max-w-[560px] line-clamp-3"
          >
            {{ featuredArticle?.excerpt || t("insight.hero.description") }}
          </p>

          <!-- Metadata Row -->
          <div
            class="animate-hero-desc flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#B9DBF4]"
          >
            <span class="font-semibold text-white">
              {{ featuredArticle?.author_name || t("insight.hero.author") }}
            </span>
            <span class="flex items-center gap-1.5">
              <UIcon name="i-heroicons-calendar" class="size-4 text-[#8EC5F2]" />
              {{
                formatDate(featuredArticle?.published_at, currentLocale) ||
                t("insight.hero.date")
              }}
            </span>
            <span class="flex items-center gap-1.5">
              <UIcon name="i-heroicons-clock" class="size-4 text-[#8EC5F2]" />
              {{
                featuredArticle?.read_time
                  ? `${featuredArticle.read_time} ${currentLocale === "en" ? "mins" : "Menit"}`
                  : t("insight.hero.readTime")
              }}
            </span>
          </div>

          <div class="animate-hero-cta pt-1 w-full sm:w-auto">
            <NuxtLink
              :to="featuredHref"
              class="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 bg-white text-[#083A63] text-sm font-bold rounded-[2px] shadow-sm hover:bg-[#F0F7FF] transition-colors"
            >
              <span>{{ t("insight.hero.readFeatured") }}</span>
              <span class="text-base leading-none text-[#0869B2]">→</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Right Column: Featured Visual Frame -->
        <div class="animate-hero-image lg:col-span-5">
          <NuxtLink
            :to="featuredHref"
            class="group block relative overflow-hidden rounded-tr-[40px] sm:rounded-tr-[52px] rounded-tl-[4px] rounded-b-[4px] border border-white/15 shadow-2xl bg-[#061F35]"
          >
            <img
              :src="
                resolveImageUrl(
                  featuredArticle?.cover_image,
                  '/images/redesign/article-featured.webp'
                )
              "
              :alt="featuredArticle?.title || t('insight.hero.title')"
              fetchpriority="high"
              decoding="async"
              class="w-full h-[220px] sm:h-[300px] lg:h-[340px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useLanguage } from "~/composables/useLanguage";
import {
  getApiBaseUrl,
  resolveImageUrl,
  formatDate,
  safeUseFetch,
} from "~/utils/api";
import { filterPublicArticles } from "~/utils/articles";

interface ArticleItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image?: string;
  author_name?: string;
  read_time?: number;
  published_at?: string;
}

const { t, currentLocale } = useLanguage();
const apiBase = getApiBaseUrl();

const { data: apiResponse } = safeUseFetch<{ data: ArticleItem[] }>(
  () => `${apiBase}/articles?lang=${currentLocale.value}&per_page=5`,
  {
    key: "insight-featured-hero",
    watch: [currentLocale],
  }
);

const featuredArticle = computed(
  () => filterPublicArticles(apiResponse.value?.data || [])[0] || null
);
const featuredHref = computed(() =>
  featuredArticle.value
    ? `/article/detail/${featuredArticle.value.slug}`
    : "/article/detail/usaha-baru-buka-harus-langsung-bayar-pajak"
);
</script>

