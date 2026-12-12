<template>
  <section class="bg-[#F4F9FE] py-12 sm:py-16 lg:py-20 border-b border-[#DCE8F5]">
    <div class="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-[680px] mb-8 sm:mb-10">
        <p
          class="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0869B2] mb-2"
        >
          {{ t("insight.articles.eyebrow") }}
        </p>
        <h2
          class="text-2xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.03em] text-[#092F50] mb-3"
        >
          <span class="font-bold">{{ t("insight.articles.titleBold") }}</span>
          {{ " " }}
          <span class="italic text-[#0869B2]">{{
            t("insight.articles.titleItalic")
          }}</span>
        </h2>
        <p class="text-sm sm:text-[15.5px] leading-[1.65] text-[#52687B]">
          {{ t("insight.articles.subtitle") }}
        </p>
      </div>

      <!-- Filter & Search Bar (Full-Width Clean Editorial Bar, No Sidebar) -->
      <div
        class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#DCE8F5]"
      >
        <!-- Category Filter Pills -->
        <div class="flex flex-wrap gap-2 items-center">
          <button
            v-for="cat in categoryList"
            :key="cat.apiKey"
            type="button"
            :class="[
              'px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-[2px] transition-colors cursor-pointer',
              selectedCategoryKey === cat.apiKey
                ? 'bg-[#0869B2] text-white shadow-xs'
                : 'bg-white text-[#092F50] border border-[#DCE8F5] hover:border-[#0869B2] hover:text-[#0869B2]',
            ]"
            @click="selectCategory(cat.apiKey)"
          >
            {{ cat.label }}
          </button>
        </div>

        <!-- Search Input with Debounce -->
        <div class="relative w-full md:w-72 shrink-0">
          <UIcon
            name="i-heroicons-magnifying-glass"
            class="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#56728C] pointer-events-none"
          />
          <input
            v-model="searchInput"
            type="text"
            :placeholder="
              currentLocale === 'en' ? 'Search articles...' : 'Cari artikel...'
            "
            class="w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-white text-[#092F50] placeholder-[#56728C] border border-[#DCE8F5] rounded-[2px] focus:border-[#0869B2] focus:outline-none transition-colors"
          />
          <button
            v-if="searchInput"
            type="button"
            aria-label="Clear search"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#56728C] hover:text-[#092F50]"
            @click="searchInput = ''"
          >
            <UIcon name="i-heroicons-x-mark" class="size-4" />
          </button>
        </div>
      </div>

      <!-- Skeleton Loading State -->
      <div
        v-if="pending"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="n in 6"
          :key="n"
          class="flex flex-col border border-[#DCE8F5] rounded-[2px] bg-white p-6 animate-pulse h-[390px]"
        >
          <div class="h-44 w-full bg-[#EBF3FA]" />
          <div class="mt-5 h-3.5 w-24 bg-[#EBF3FA]" />
          <div class="mt-3 h-6 w-4/5 bg-[#EBF3FA]" />
          <div class="mt-3 h-4 w-full bg-[#EBF3FA]" />
          <div class="mt-2 h-4 w-2/3 bg-[#EBF3FA]" />
          <div class="mt-auto pt-4 border-t border-[#F0F6FC] h-8 w-full bg-[#F4F9FE]" />
        </div>
      </div>

      <!-- Empty State (when search or category filter returns no results) -->
      <div
        v-else-if="displayedArticles.length === 0"
        class="p-12 text-center border border-dashed border-[#B9D3EB] rounded-[2px] bg-white"
      >
        <UIcon
          name="i-heroicons-magnifying-glass"
          class="size-11 text-[#56728C] mx-auto"
        />
        <h3 class="mt-3 text-lg font-bold text-[#092F50]">
          {{
            currentLocale === "en"
              ? "No articles found"
              : "Tidak ada artikel ditemukan"
          }}
        </h3>
        <p class="mt-1 text-sm text-[#52687B] max-w-md mx-auto">
          {{
            currentLocale === "en"
              ? "Try adjusting your search query or reset the filters."
              : "Coba gunakan kata kunci lain atau reset filter kategori Anda."
          }}
        </p>
        <button
          type="button"
          class="mt-5 px-5 py-2.5 bg-[#0869B2] hover:bg-[#075997] text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer"
          @click="resetFilters"
        >
          {{ currentLocale === "en" ? "Reset Filters" : "Reset Filter" }}
        </button>
      </div>

      <!-- 3-Column Architectural Article Grid -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <article
          v-for="(article, aIdx) in displayedArticles"
          :key="article.id"
          class="group hover-lift bg-white rounded-[2px] border border-[#DCE8F5] hover:border-[#0869B2] overflow-hidden flex flex-col justify-between transition-colors duration-200"
          data-reveal="up"
          :data-reveal-delay="(aIdx % 3) * 120"
        >
          <div>
            <!-- Thumbnail + AP Consulting Signature Date Badge -->
            <NuxtLink
              :to="`/article/detail/${article.slug}`"
              class="relative block w-full h-[205px] overflow-hidden bg-[#EBF3FA] border-b border-[#DCE8F5]"
            >
              <img
                :src="article.resolvedImage"
                :alt="article.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <!-- Crisp Blue Date Badge (inspired by AP Consulting Articles) -->
              <div
                class="absolute top-3.5 left-3.5 bg-[#0869B2] text-white px-2.5 py-1.5 rounded-[2px] text-center leading-tight shadow-sm"
              >
                <span class="block text-sm font-bold">{{
                  article.badgeDay
                }}</span>
                <span
                  class="block text-[9px] font-semibold tracking-[0.08em] uppercase opacity-90"
                >
                  {{ article.badgeMonthYear }}
                </span>
              </div>
            </NuxtLink>

            <!-- Content -->
            <div class="p-6">
              <div
                class="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0869B2] mb-2.5"
              >
                <span>{{ article.categoryLabel }}</span>
              </div>

              <h3
                class="text-[18px] font-bold leading-[1.35] tracking-[-0.01em] text-[#092F50] group-hover:text-[#0869B2] transition-colors mb-2.5 line-clamp-2"
              >
                <NuxtLink :to="`/article/detail/${article.slug}`">
                  {{ article.title }}
                </NuxtLink>
              </h3>

              <p class="text-[13.5px] leading-[1.6] text-[#4E6B85] line-clamp-3">
                {{ article.excerpt }}
              </p>
            </div>
          </div>

          <!-- Card Footer -->
          <div
            class="px-6 py-4 border-t border-[#F0F6FC] flex items-center justify-between text-xs"
          >
            <span class="text-[#56728C] flex items-center gap-1.5 font-medium">
              <UIcon name="i-heroicons-clock" class="size-3.5" />
              {{
                article.read_time
                  ? `${article.read_time} ${currentLocale === "en" ? "mins" : "Menit"}`
                  : t("insight.hero.readTime")
              }}
            </span>
            <NuxtLink
              :to="`/article/detail/${article.slug}`"
              class="inline-flex items-center gap-1 font-bold text-[#0869B2] hover:text-[#06477D] transition-colors"
            >
              <span>{{ t("insight.articles.readBtn") }}</span>
              <span class="transition-transform group-hover:translate-x-1">→</span>
            </NuxtLink>
          </div>
        </article>
      </div>

      <!-- Pagination Bar -->
      <div
        v-if="displayedArticles.length > 0 && lastPage > 1"
        class="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#DCE8F5]"
      >
        <p class="text-xs sm:text-sm text-[#52687B]">
          {{ t("insight.articles.showing") }} {{ currentPage }}
          {{ t("insight.articles.of") }} {{ lastPage }} ({{ totalArticles }}
          {{ t("insight.articles.articlesLabel") }})
        </p>

        <nav class="flex items-center gap-1.5" aria-label="Pagination Navigation">
          <NuxtLink
            v-if="currentPage > 1"
            :to="getPageUrl(currentPage - 1)"
            class="size-8 flex items-center justify-center rounded-[2px] border border-[#DCE8F5] bg-white text-[#52687B] hover:border-[#0869B2] hover:text-[#0869B2] text-xs font-semibold transition-colors"
            aria-label="Halaman Sebelumnya"
            rel="prev"
          >
            &lt;
          </NuxtLink>
          <span
            v-else
            class="size-8 flex items-center justify-center rounded-[2px] border border-[#DCE8F5] bg-white text-[#52687B] opacity-40 text-xs font-semibold cursor-not-allowed"
            aria-disabled="true"
          >
            &lt;
          </span>

          <template v-for="page in lastPage" :key="page">
            <NuxtLink
              v-if="page !== currentPage"
              :to="getPageUrl(page)"
              class="size-8 flex items-center justify-center rounded-[2px] text-xs font-bold transition-colors bg-white border border-[#DCE8F5] text-[#092F50] hover:border-[#0869B2] hover:text-[#0869B2]"
              :aria-label="`Menuju ke halaman ${page}`"
            >
              {{ page }}
            </NuxtLink>
            <span
              v-else
              class="size-8 flex items-center justify-center rounded-[2px] text-xs font-bold bg-[#0869B2] text-white"
              aria-current="page"
            >
              {{ page }}
            </span>
          </template>

          <NuxtLink
            v-if="currentPage < lastPage"
            :to="getPageUrl(currentPage + 1)"
            class="size-8 flex items-center justify-center rounded-[2px] border border-[#DCE8F5] bg-white text-[#52687B] hover:border-[#0869B2] hover:text-[#0869B2] text-xs font-semibold transition-colors"
            aria-label="Halaman Selanjutnya"
            rel="next"
          >
            &gt;
          </NuxtLink>
          <span
            v-else
            class="size-8 flex items-center justify-center rounded-[2px] border border-[#DCE8F5] bg-white text-[#52687B] opacity-40 text-xs font-semibold cursor-not-allowed"
            aria-disabled="true"
          >
            &gt;
          </span>
        </nav>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { refDebounced } from "@vueuse/core";
import { useLanguage } from "~/composables/useLanguage";
import { useServiceCategories } from "~/composables/useServiceCategories";
import {
  getApiBaseUrl,
  resolveImageUrl,
  safeUseFetch,
} from "~/utils/api";
import { filterPublicArticles } from "~/utils/articles";

interface ArticleItem {
  id: number | string;
  title: string;
  slug: string;
  category: string;
  category_label?: string;
  excerpt: string;
  cover_image?: string;
  read_time?: number;
  published_at?: string;
}

interface ArticleMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

const { t, currentLocale } = useLanguage();
const route = useRoute();
const router = useRouter();
const apiBase = getApiBaseUrl();
const { categories: serviceCategories } = useServiceCategories();

const getValidPage = (val: unknown): number => {
  const p = Number(val);
  return Number.isInteger(p) && p > 0 ? p : 1;
};

const selectedCategoryKey = ref(typeof route.query.category === "string" ? route.query.category : "");
const searchInput = ref(typeof route.query.search === "string" ? route.query.search : "");
const debouncedSearch = refDebounced(searchInput, 400);
const currentPage = ref(getValidPage(route.query.page));

// Sync from route.query whenever URL changes (e.g. back/forward navigation or pagination NuxtLinks)
watch(
  () => route.query,
  (newQuery) => {
    const p = getValidPage(newQuery.page);
    if (currentPage.value !== p) {
      currentPage.value = p;
    }

    const cat = typeof newQuery.category === "string" ? newQuery.category : "";
    if (selectedCategoryKey.value !== cat) {
      selectedCategoryKey.value = cat;
    }

    const s = typeof newQuery.search === "string" ? newQuery.search : "";
    if (searchInput.value !== s) {
      searchInput.value = s;
    }
  }
);

const getPageUrl = (page: number) => {
  const query: Record<string, string | number> = {};
  if (selectedCategoryKey.value) query.category = selectedCategoryKey.value;
  if (debouncedSearch.value) query.search = debouncedSearch.value;
  if (page > 1) query.page = page;
  return { path: "/article", query };
};

const categoryList = computed(() => {
  const allObj = {
    apiKey: "",
    label: currentLocale.value === "en" ? "All Categories" : "Semua Kategori",
  };
  const list = serviceCategories.value
    .filter((cat) => {
      const nameEn = (cat.name_en || "").toLowerCase();
      return nameEn !== "general inquiry";
    })
    .map((cat) => ({
      apiKey: currentLocale.value === "en" ? cat.name_en : cat.name_id,
      label: currentLocale.value === "en" ? cat.name_en : cat.name_id,
    }));
  return [allObj, ...list];
});

const selectCategory = (apiKey: string) => {
  if (selectedCategoryKey.value === apiKey && currentPage.value === 1) return;
  selectedCategoryKey.value = apiKey;
  currentPage.value = 1;

  const query: Record<string, string | number> = {};
  if (apiKey) query.category = apiKey;
  if (debouncedSearch.value) query.search = debouncedSearch.value;
  router.push({ path: "/article", query });
};

const resetFilters = () => {
  selectedCategoryKey.value = "";
  searchInput.value = "";
  currentPage.value = 1;
  router.push({ path: "/article" });
};

watch(debouncedSearch, (newSearch) => {
  const currentSearchInQuery = typeof route.query.search === "string" ? route.query.search : "";
  if (newSearch !== currentSearchInQuery) {
    currentPage.value = 1;
    const query: Record<string, string | number> = {};
    if (selectedCategoryKey.value) query.category = selectedCategoryKey.value;
    if (newSearch) query.search = newSearch;
    router.push({ path: "/article", query });
  }
});

const PER_PAGE = 6;

const { data: apiResponse, pending } = safeUseFetch<{
  data: ArticleItem[];
  meta: ArticleMeta;
}>(
  () => {
    const categoryParam = selectedCategoryKey.value
      ? `&category=${encodeURIComponent(selectedCategoryKey.value)}`
      : "";
    const searchParam = debouncedSearch.value
      ? `&search=${encodeURIComponent(debouncedSearch.value)}`
      : "";
    return `${apiBase}/articles?lang=${currentLocale.value}&page=1&per_page=100${categoryParam}${searchParam}`;
  },
  {
    key: "articles-list",
    // Reuse the SSR payload while hydrating (refetching here caused a hydration
    // mismatch); still bypass cache on filter/search/locale changes.
    getCachedData: (key, nuxtApp) => (nuxtApp.isHydrating ? nuxtApp.payload.data[key] : undefined),
    watch: [currentLocale, selectedCategoryKey, debouncedSearch],
  }
);

function formatBadgeDate(dateStr?: string) {
  const d = dateStr ? new Date(dateStr) : new Date();
  const valid = !Number.isNaN(d.getTime()) ? d : new Date();
  const day = String(valid.getDate()).padStart(2, "0");
  const month = valid.toLocaleDateString(
    currentLocale.value === "id" ? "id-ID" : "en-US",
    { month: "short" }
  );
  const year = valid.getFullYear();
  return {
    day,
    monthYear: `${month} ${year}`,
  };
}

const filteredArticles = computed(() => {
  return filterPublicArticles(apiResponse.value?.data || []);
});

const totalArticles = computed(() => filteredArticles.value.length);
const lastPage = computed(() =>
  Math.max(1, Math.ceil(filteredArticles.value.length / PER_PAGE))
);

const rawArticles = computed(() => {
  const safePage = Math.min(currentPage.value, lastPage.value);
  const start = (safePage - 1) * PER_PAGE;
  return filteredArticles.value.slice(start, start + PER_PAGE);
});

const displayedArticles = computed(() =>
  rawArticles.value.map((article, idx) => {
    const badge = formatBadgeDate(article.published_at);
    const fallbackImages = [
      "/images/redesign/article-featured.webp",
      "/images/redesign/article-thumb-1.webp",
      "/images/redesign/article-thumb-2.webp",
    ];
    return {
      ...article,
      resolvedImage: article.cover_image?.startsWith("/images/redesign/")
        ? article.cover_image
        : resolveImageUrl(article.cover_image, fallbackImages[idx % 3]),
      badgeDay: badge.day,
      badgeMonthYear: badge.monthYear,
      categoryLabel:
        article.category_label ||
        article.category ||
        t("home.v3.insights.defaultCat"),
    };
  })
);
</script>
