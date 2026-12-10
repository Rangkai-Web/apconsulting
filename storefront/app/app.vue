<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { useSeoText } from "~/composables/useSeoText";
import { useLanguage } from "~/composables/useLanguage";
import { useCompanySettings } from "~/composables/useCompanySettings";

const { toSafeJsonLd } = useSeoText();
const { currentLocale } = useLanguage();
const { email, phone, headOfficeAddress, branchOfficeAddress, licenseNumber } = useCompanySettings();
const config = useRuntimeConfig();
const siteUrl = (config.public.siteUrl || "https://apconsulting.id").replace(/\/+$/, "").replace("://www.", "://");

useHead(() => ({
  titleTemplate: (titleChunk?: string) => {
    if (!titleChunk) return "AP Consulting — Kantor Konsultan Pajak Berbasis Hukum";
    const cleaned = titleChunk.replace(/(\s*\|\s*AP Consulting)+$/i, " | AP Consulting").trim();
    if (/\|\s*AP Consulting$/i.test(cleaned) || /^AP Consulting\b/i.test(cleaned)) {
      return cleaned;
    }
    return `${cleaned} | AP Consulting`;
  },
  htmlAttrs: {
    lang: currentLocale.value,
  },
  script: [
    {
      type: "application/ld+json",
      innerHTML: toSafeJsonLd({
        "@context": "https://schema.org",
        "@type": ["Organization", "LocalBusiness", "AccountingService"],
        "@id": `${siteUrl}/#organization`,
        name: "AP Consulting",
        alternateName: "AP Tax Consulting",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/redesign/logo.webp`,
        },
        image: `${siteUrl}/images/redesign/office.webp`,
        description:
          "AP Consulting merupakan kantor konsultan pajak berbasis hukum yang berpengalaman, profesional dan berintegritas dalam membantu klien (badan usaha ataupun perorangan) dalam memenuhi kewajiban perpajakannya secara efektif.",
        email: email.value || "contact@apconsulting.id",
        telephone: phone.value || "+6285754172217",
        founder: {
          "@type": "Person",
          name: "Andry Phangkawira, S.E., Ak., BKP.",
          jobTitle: "Partner & Licensed Tax Consultant",
          identifier: licenseNumber.value,
        },
        areaServed: ["Jakarta", "Tangerang", "Tangerang Selatan", "Indonesia"],
        address: [
          {
            "@type": "PostalAddress",
            name: "Head Office",
            streetAddress: headOfficeAddress.value || "SUN Plaza, Jl. Meruya Ilir Raya No. 20",
            addressLocality: "Jakarta Barat",
            addressRegion: "DKI Jakarta",
            postalCode: "11620",
            addressCountry: "ID",
          },
          ...(branchOfficeAddress.value
            ? [
                {
                  "@type": "PostalAddress",
                  name: "Branch Office",
                  streetAddress: branchOfficeAddress.value,
                  addressLocality: "Tangerang",
                  addressRegion: "Banten",
                  postalCode: "15810",
                  addressCountry: "ID",
                },
              ]
            : []),
        ],
        priceRange: "$$",
      }),
    },
  ],
}));
</script>
