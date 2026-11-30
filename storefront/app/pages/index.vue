<template>
  <div class="w-full bg-white font-sans text-[#092F50] antialiased">
    <HomeHero />
    <HomeServices />
    <HomeSectors />
    <HomeAbout />
    <HomeValues />
    <HomeApproach />
    <HomeInsights />
    <HomeFaq />
    <HomeCta />
  </div>
</template>

<script setup lang="ts">
import { useSeoText } from "~/composables/useSeoText";
import { useCompanySettings } from "~/composables/useCompanySettings";

const config = useRuntimeConfig();
const { toSafeJsonLd } = useSeoText();
const {
  email,
  phone,
  cleanWhatsappNumber,
  headOfficeAddress,
  branchOfficeAddress,
  homepageSeo,
} = useCompanySettings();

// Comprehensive SEO Metadata from Admin Panel / Fallback
const title = computed(() => homepageSeo.value?.homepage_meta_title || "AP Consulting — Tax & Consulting Services");
const description = computed(() => homepageSeo.value?.homepage_meta_description || "Kantor konsultan pajak berbasis hukum, akuntansi, dan payroll outsourcing profesional di Indonesia. Dikelola oleh konsultan berizin resmi Kemenkeu & anggota IKPI.");
const canonicalUrl = computed(() => homepageSeo.value?.homepage_canonical_url || `${config.public.siteUrl}/`);
const ogImage = computed(() => homepageSeo.value?.homepage_og_image || `${config.public.siteUrl}/images/redesign/logo.webp`);
const ogImageAlt = computed(() => homepageSeo.value?.homepage_og_image_alt || "AP Consulting");
const keywords = computed(() => homepageSeo.value?.homepage_keywords || "konsultan pajak, konsultan pajak jakarta barat, jasa pembukuan, spt tahunan");

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage,
  ogImageAlt,
  ogUrl: canonicalUrl,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
});

useHead(() => ({
  meta: [
    { name: "keywords", content: keywords.value },
  ],
  link: [
    { rel: "canonical", href: canonicalUrl.value },
    { rel: "alternate", hreflang: "id", href: `${config.public.siteUrl}/` },
    { rel: "alternate", hreflang: "en", href: `${config.public.siteUrl}/` },
    {
      rel: "alternate",
      hreflang: "x-default",
      href: `${config.public.siteUrl}/`,
    },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: toSafeJsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["AccountingService", "FinancialService"],
            "@id": `${config.public.siteUrl}/#organization`,
            name: "AP Consulting",
            alternateName: [
              "AP Tax Consulting Services",
              "Kantor Konsultan Pajak AP Consulting",
              "Konsultan Pajak Andry Phangkawira",
            ],
            url: config.public.siteUrl,
            logo: `${config.public.siteUrl}/images/redesign/logo.webp`,
            image: `${config.public.siteUrl}/images/redesign/office.webp`,
            description: description.value,
            email: email.value || "contact@apconsulting.id",
            telephone: phone.value || "+6285754172217",
            priceRange: "$$",
            currenciesAccepted: "IDR",
            paymentAccepted: "Bank Transfer",
            address: [
              {
                "@type": "PostalAddress",
                name: "Head Office",
                streetAddress:
                  headOfficeAddress.value ||
                  "SUN Plaza, Jl. Meruya Ilir Raya No. 20",
                addressCountry: "ID",
              },
              ...(branchOfficeAddress.value
                ? [
                    {
                      "@type": "PostalAddress",
                      name: "Branch Office",
                      streetAddress: branchOfficeAddress.value,
                      addressCountry: "ID",
                    },
                  ]
                : []),
            ],
            founder: {
              "@type": "Person",
              name: "Andry Phangkawira, S.E., Ak., BKP.",
              jobTitle: "Partner & Licensed Tax Consultant",
              identifier: "KP.C/2026/13625",
              sameAs: "https://www.linkedin.com/in/andry-phangkawira/",
            },
            memberOf: {
              "@type": "Organization",
              name: "Ikatan Konsultan Pajak Indonesia (IKPI)",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Layanan AP Consulting",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Jasa Perpajakan (Tax Services)",
                    description:
                      "Tax Compliance, Penelaahan Pajak (Tax Review), dan Pendampingan Pemeriksaan Pajak (Tax Audit).",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Jasa Payroll Outsourcing",
                    description:
                      "Administrasi HR, pendaftaran BPJS, penghitungan PPh 21, dan pembuatan e-Payslip.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Jasa Akuntansi (Accounting Services)",
                    description:
                      "Penyusunan Laporan Keuangan PT/CV/UMKM, Accounting Review, Internal Audit, dan Konsultasi Software.",
                  },
                },
              ],
            },
          },
          {
            "@type": "WebSite",
            "@id": `${config.public.siteUrl}/#website`,
            url: config.public.siteUrl,
            name: "AP Consulting",
            publisher: {
              "@id": `${config.public.siteUrl}/#organization`,
            },
            inLanguage: ["id-ID", "en-US"],
          },
          {
            "@type": "FAQPage",
            "@id": `${config.public.siteUrl}/#faq`,
            mainEntity: [
              {
                "@type": "Question",
                name: "Jenis bisnis apa saja yang didampingi oleh AP Consulting?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kami melayani beragam klien di seluruh Indonesia — mulai dari UMKM yang sedang berkembang dan startup hingga perusahaan nasional serta perusahaan penanaman modal asing (PT PMA) yang membutuhkan dukungan perpajakan, payroll, dan akuntansi yang komprehensif.",
                },
              },
              {
                "@type": "Question",
                name: "Layanan apa saja yang disediakan oleh AP Consulting?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kami menyediakan tiga pilar layanan utama: Jasa Perpajakan (kepatuhan SPT Masa/Tahunan, penelaahan pajak, dan pendampingan audit), Jasa Payroll Outsourcing (penggajian, BPJS, PPh 21, dan e-payslip), serta Jasa Akuntansi (laporan keuangan, review akuntansi, dan audit internal).",
                },
              },
              {
                "@type": "Question",
                name: "Bagaimana AP Consulting membantu penanganan sengketa atau pemeriksaan pajak?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kami mendampingi dan mewakili klien sepanjang proses pemeriksaan — mulai dari penyusunan penjelasan atas surat permintaan penjelasan data (SP2DK), penyiapan rekonsiliasi dan pembuktian dokumen, hingga proses keberatan dan banding di Pengadilan Pajak.",
                },
              },
              {
                "@type": "Question",
                name: "Bagaimana cara memulai konsultasi dengan AP Consulting?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: `Cukup hubungi tim kami melalui formulir kontak di website, WhatsApp (+${cleanWhatsappNumber.value || "6285754172217"}), atau email (${email.value || "contact@apconsulting.id"}) untuk menjadwalkan konsultasi awal.`,
                },
              },
            ],
          },
        ],
      }),
    },
  ],
}));
</script>
