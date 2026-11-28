<template>
  <footer
    class="relative bg-[#061F35] text-white px-5 sm:px-6 py-12 sm:py-14 lg:px-8 border-t border-[#123B5E]"
  >
    <div
      class="relative z-10 mx-auto grid max-w-[1240px] gap-10 md:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.6fr]"
    >
      <!-- Column 1: Logo, Tagline, Quote & Socials -->
      <div data-reveal="fade">
        <NuxtLink
          to="/"
          class="group inline-flex items-center gap-3.5 focus:outline-none"
          aria-label="AP Consulting Homepage"
        >
          <div class="bg-white px-3 py-1.5 rounded-[2px] shadow-xs">
            <img
              :src="logoUrl"
              alt="AP Consulting Logo"
              loading="lazy"
              decoding="async"
              class="h-9 w-auto object-contain footer-logo"
            />
          </div>
          <span
            class="text-xs sm:text-sm font-semibold text-white leading-tight"
          >
            Tax &amp; Consulting<br />Services
          </span>
        </NuxtLink>

        <p
          class="mt-4 max-w-sm text-sm leading-relaxed text-[#B8CFE4] font-normal"
        >
          {{ t("footer.tagline") }}
        </p>

        <div v-if="socials && socials.length > 0" class="mt-6 flex gap-3">
          <a
            v-for="social in socials"
            :key="social.name"
            :href="social.href"
            :aria-label="social.name"
            target="_blank"
            rel="noopener noreferrer"
            class="flex size-9 items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-white hover:bg-[#0869B2] hover:border-[#0869B2] transition-colors duration-200"
          >
            <UIcon :name="social.icon" class="size-4" />
          </a>
        </div>
      </div>

      <!-- Column 2: Quick Links -->
      <div>
        <p class="font-semibold text-white text-sm tracking-wide uppercase">
          {{ t("footer.quickLinks") }}
        </p>
        <ul class="mt-4 space-y-2.5 text-sm text-[#B8CFE4] font-normal">
          <li>
            <NuxtLink to="/" class="hover:text-white transition-colors">{{
              t("nav.home")
            }}</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/about" class="hover:text-white transition-colors">{{
              t("nav.about")
            }}</NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/services"
              class="hover:text-white transition-colors"
              >{{ t("nav.services") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/insight"
              class="hover:text-white transition-colors"
              >{{ t("nav.insights") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/contact"
              class="hover:text-white transition-colors"
              >{{ t("nav.contact") }}</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Column 3: Services -->
      <div>
        <p class="font-semibold text-white text-sm tracking-wide uppercase">
          {{ t("footer.services") }}
        </p>
        <ul class="mt-4 space-y-2.5 text-sm text-[#B8CFE4] font-normal">
          <li v-for="cat in footerServices" :key="cat.id">
            <NuxtLink :to="cat.href" class="hover:text-white transition-colors">
              {{ cat.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Column 4: Reach Us (Head Office, Branch Office, Phone, Email) -->
      <div>
        <p class="font-semibold text-white text-sm tracking-wide uppercase">
          {{ t("footer.contactUs") }}
        </p>

        <!-- Head Office -->
        <div class="mt-4 flex gap-2.5 text-sm text-[#B8CFE4] font-normal">
          <UIcon
            name="i-heroicons-map-pin"
            class="mt-0.5 size-5 shrink-0 text-[#66B8FF]"
          />
          <div>
            <p
              class="text-[11px] font-bold tracking-[0.08em] uppercase text-white mb-0.5"
            >
              {{ t("footer.headOffice") }}
            </p>
            <a
              :href="`https://maps.google.com/?q=${encodeURIComponent(headOfficeAddress)}`"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:underline hover:text-white transition-colors leading-relaxed"
            >
              {{ headOfficeAddress }}
            </a>
          </div>
        </div>

        <!-- Branch Office (Optional) -->
        <div
          v-if="branchOfficeAddress"
          class="mt-3.5 flex gap-2.5 text-sm text-[#B8CFE4] font-normal"
        >
          <UIcon
            name="i-heroicons-building-office-2"
            class="mt-0.5 size-5 shrink-0 text-[#66B8FF]"
          />
          <div>
            <p
              class="text-[11px] font-bold tracking-[0.08em] uppercase text-white mb-0.5"
            >
              {{ t("footer.branchOffice") }}
            </p>
            <a
              :href="`https://maps.google.com/?q=${encodeURIComponent(branchOfficeAddress)}`"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:underline hover:text-white transition-colors leading-relaxed"
            >
              {{ branchOfficeAddress }}
            </a>
          </div>
        </div>

        <!-- Email -->
        <p
          class="mt-3.5 flex items-center gap-2.5 text-sm text-[#B8CFE4] font-normal"
        >
          <UIcon
            name="i-heroicons-envelope"
            class="size-5 shrink-0 text-[#66B8FF]"
          />
          <a
            :href="`mailto:${email}`"
            class="hover:underline hover:text-white transition-colors"
            >{{ email }}</a
          >
        </p>

        <!-- Phone / WhatsApp -->
        <p
          v-if="phone"
          class="mt-3 flex items-center gap-2.5 text-sm text-[#B8CFE4] font-normal"
        >
          <UIcon
            name="i-heroicons-phone"
            class="size-5 shrink-0 text-[#66B8FF]"
          />
          <a
            :href="getWhatsappUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:underline hover:text-white transition-colors"
          >
            {{ phone }}
          </a>
        </p>
      </div>
    </div>

    <!-- Wilayah Layanan / Coverage Area SEO Section -->
    <div
      class="relative z-10 mx-auto mt-10 max-w-[1240px] border-t border-white/10 pt-7 text-xs"
    >
      <div class="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-3">
        <p class="font-semibold text-white tracking-wide uppercase text-[11px] shrink-0">
          {{ currentLocale === "en" ? "Service Locations & Solutions" : "Wilayah Layanan & Solusi Pajak" }}
        </p>
        <span class="hidden sm:inline text-white/30 text-xs">|</span>
        <span class="text-[#8FB2D1] text-[11px]">
          {{ currentLocale === "en" ? "Official tax consulting services and solutions across Jakarta & Tangerang" : "Layanan kantor konsultan pajak dan pendampingan resmi area Jakarta & Tangerang" }}
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#B8CFE4]">
        <NuxtLink
          v-for="area in landingAreas"
          :key="area.slug"
          :to="`/${area.slug}`"
          class="hover:text-white hover:underline transition-colors flex items-center gap-1.5"
        >
          <span class="text-[#66B8FF] text-[10px]">📍</span>
          <span>{{ area.label }}</span>
        </NuxtLink>
      </div>
    </div>

    <!-- Licensed Tax Consultants Credential Bar (from Client v3 + Official SIKOP Kemenkeu Data) -->
    <div
      class="relative z-20 mx-auto mt-12 flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-xs sm:text-[13px] text-[#B8CFE4]"
    >
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span class="inline-flex items-center gap-2 font-semibold text-white">
          <svg
            aria-hidden="true"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8EC5F2"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="shrink-0"
          >
            <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          {{ t("footer.licensedConsultants") }}
        </span>
        <span aria-hidden="true" class="hidden sm:inline text-white/30">·</span>
        <span>{{ t("footer.ikpiMember") }}</span>
        <span aria-hidden="true" class="hidden sm:inline text-white/30">·</span>
        <span>
          {{ t("footer.practiceLicensePrefix") }}
          <strong class="font-semibold text-white">KP.C/2026/13625</strong>
          (Andry Phangkawira)
        </span>
      </div>

      <a
        href="https://sikop.kemenkeu.go.id/front/carikonsultan"
        target="_blank"
        rel="noopener noreferrer"
        title="Verify Andry Phangkawira (KP.C/2026/13625) on SIKOP Kemenkeu"
        class="inline-flex items-center gap-1.5 font-semibold text-[#8EC5F2] hover:text-white transition-colors"
        @click="copyConsultantName"
      >
        <span>{{
          copiedLicense ? t("footer.copiedLicense") : t("footer.viewLicenses")
        }}</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>

    <!-- Bottom Copyright & Language Switcher Bar -->
    <div
      class="relative z-20 mx-auto flex max-w-[1240px] flex-col gap-4 border-t border-white/15 pt-6 text-xs text-[#8FB2D1] font-normal sm:flex-row sm:items-center sm:justify-between"
    >
      <p>
        Copyright © {{ new Date().getFullYear() }} AP Consulting.
        {{ t("footer.rights") }}
      </p>

      <div class="flex items-center gap-3">
        <span class="text-xs text-[#8FB2D1]">{{ t("footer.language") }}</span>
        <LanguageSwitcher direction="up" variant="dark" />
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useLanguage } from "~/composables/useLanguage";
import { useCompanySettings } from "~/composables/useCompanySettings";
import { useServiceCategories } from "~/composables/useServiceCategories";
import { getApiBaseUrl, safeUseFetch } from "~/utils/api";

const { t, currentLocale } = useLanguage();
const { categories } = useServiceCategories();
const {
  logoUrl,
  email,
  phone,
  headOfficeAddress,
  branchOfficeAddress,
  socials,
  getWhatsappUrl,
} = useCompanySettings();

const copiedLicense = ref(false);
function copyConsultantName() {
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    navigator.clipboard.writeText("Andry Phangkawira").catch(() => {});
    copiedLicense.value = true;
    setTimeout(() => {
      copiedLicense.value = false;
    }, 3000);
  }
}

const footerServices = computed(() => {
  const isEn = currentLocale.value === "en";
  if (categories.value && categories.value.length > 0) {
    const defaultAnchors = ["tax", "payroll", "accounting"];
    return categories.value
      .filter((cat) => (cat.name_en || "").toLowerCase() !== "general inquiry")
      .map((cat, idx) => ({
        id: `service-${cat.id}`,
        label: isEn ? cat.name_en || cat.name_id : cat.name_id || cat.name_en,
        href: `/services#${defaultAnchors[idx] || "service-" + cat.id}`,
      }));
  }
  return [];
});

const defaultLandingAreas = [
  { slug: "konsultan-pajak-jakarta-barat", label: "Jakarta Barat" },
  { slug: "konsultan-pajak-di-alam-sutera-tangerang", label: "Alam Sutera Tangerang" },
  { slug: "jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan", label: "BSD Serpong Tangsel" },
  { slug: "konsultan-pajak-jakarta-selatan-terpercaya-18", label: "Jakarta Selatan" },
  { slug: "rekomendasi-jasa-tax-consultant-di-jakarta-19", label: "Rekomendasi Tax Consultant" },
  { slug: "jasa-pajak-jakarta-untuk-bisnis-dan-pribadi-14", label: "Pajak Bisnis & Pribadi" },
  { slug: "jasa-pendampingan-pemeriksaan-pajak-terbaik-jakarta-13", label: "Pendampingan Pemeriksaan" },
];

const apiBase = getApiBaseUrl();
const { data: landingApiResponse } = safeUseFetch<{ data: any[] }>(
  () => `${apiBase}/landing-pages`,
  {
    key: "footer-landing-pages",
  }
);

const landingAreas = computed(() => {
  if (
    landingApiResponse?.value?.data &&
    Array.isArray(landingApiResponse.value.data) &&
    landingApiResponse.value.data.length > 0
  ) {
    return landingApiResponse.value.data.map((item: any) => ({
      slug: item.slug,
      label: item.area_name || item.breadcrumb || item.title,
    }));
  }
  return defaultLandingAreas;
});
</script>
