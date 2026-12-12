<template>
  <main v-if="pageData" class="min-h-screen bg-white text-[#092F50] antialiased selection:bg-[#0869B2] selection:text-white">
    <!-- Editorial Hero Banner -->
    <section class="bg-[#F4F9FE] border-b border-[#DCE8F5] py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-6 flex items-center gap-2 text-xs text-[#52687B]">
          <NuxtLink to="/" class="hover:text-[#0869B2] transition-colors">Beranda</NuxtLink>
          <span>/</span>
          <NuxtLink to="/service" class="hover:text-[#0869B2] transition-colors">Layanan</NuxtLink>
          <span>/</span>
          <span class="text-[#092F50] font-semibold">{{ pageData.breadcrumb || pageData.title }}</span>
        </nav>

        <div class="max-w-[840px]">
          <span class="inline-block px-3 py-1 rounded-[2px] text-[11px] font-bold uppercase tracking-[0.14em] bg-[#E6F2FC] text-[#0869B2] border border-[#CFE4F7] mb-4">
            {{ pageData.category || 'Layanan Perpajakan & Akuntansi' }}
          </span>

          <!-- Exact H1 for Search Engine Ranking -->
          <h1 class="text-3xl sm:text-5xl lg:text-[46px] font-bold text-[#092F50] leading-[1.18] tracking-[-0.03em] mb-5">
            {{ pageData.h1 || pageData.title }}
          </h1>

          <p class="text-base sm:text-lg leading-[1.65] text-[#52687B] mb-8">
            {{ pageData.excerpt }}
          </p>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0869B2] hover:bg-[#075997] text-white text-sm font-bold rounded-[2px] transition-colors shadow-xs"
            >
              <UIcon name="i-simple-icons-whatsapp" class="size-4" />
              <span>Konsultasi Pajak Sekarang</span>
            </a>
            <NuxtLink
              to="/contact"
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#F4F9FE] text-[#092F50] border border-[#DCE8F5] text-sm font-semibold rounded-[2px] transition-colors"
            >
              <span>Jadwalkan Diskusi Kantor</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Badges -->
    <section class="border-b border-[#DCE8F5] bg-white py-8">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="flex items-center gap-3.5">
            <div class="size-10 rounded-[2px] bg-[#EBF4FA] border border-[#CFE4F7] flex items-center justify-center text-[#0869B2] shrink-0">
              <UIcon name="i-heroicons-shield-check" class="size-5" />
            </div>
            <div>
              <p class="text-xs font-bold text-[#092F50]">Legalitas BKP Resmi</p>
              <p class="text-[11px] text-[#52687B]">Bersertifikat & Terdaftar</p>
            </div>
          </div>

          <div class="flex items-center gap-3.5">
            <div class="size-10 rounded-[2px] bg-[#EBF4FA] border border-[#CFE4F7] flex items-center justify-center text-[#0869B2] shrink-0">
              <UIcon name="i-heroicons-document-chart-bar" class="size-5" />
            </div>
            <div>
              <p class="text-xs font-bold text-[#092F50]">10+ Tahun Pengalaman</p>
              <p class="text-[11px] text-[#52687B]">Ratusan Klien Korporasi & UMKM</p>
            </div>
          </div>

          <div class="flex items-center gap-3.5">
            <div class="size-10 rounded-[2px] bg-[#EBF4FA] border border-[#CFE4F7] flex items-center justify-center text-[#0869B2] shrink-0">
              <UIcon name="i-heroicons-lock-closed" class="size-5" />
            </div>
            <div>
              <p class="text-xs font-bold text-[#092F50]">Kerahasiaan Terjamin</p>
              <p class="text-[11px] text-[#52687B]">Data Finansial Aman (NDA)</p>
            </div>
          </div>

          <div class="flex items-center gap-3.5">
            <div class="size-10 rounded-[2px] bg-[#EBF4FA] border border-[#CFE4F7] flex items-center justify-center text-[#0869B2] shrink-0">
              <UIcon name="i-heroicons-map-pin" class="size-5" />
            </div>
            <div>
              <p class="text-xs font-bold text-[#092F50]">Jakarta & Tangerang</p>
              <p class="text-[11px] text-[#52687B]">2 Kantor Fisik Representatif</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Editorial Content -->
    <section class="py-14 sm:py-20 bg-white">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <!-- Left Column Content -->
          <div class="lg:col-span-8">
            <div
              class="article-content text-[#2E465C] text-[15.5px] sm:text-[17px] leading-[1.8] font-normal space-y-6"
              v-html="pageData.content"
            />

            <!-- General Tax Information Disclaimer (when rendering article fallback) -->
            <div
              v-if="pageData.isArticle"
              class="mt-8 p-4 sm:p-5 bg-[#F4F9FE] border border-[#DCE8F5] rounded-[2px] flex items-start gap-3 text-xs sm:text-[13px] text-[#52687B] leading-relaxed"
              role="note"
            >
              <UIcon name="i-heroicons-information-circle" class="size-5 text-[#0869B2] shrink-0 mt-0.5" />
              <p>
                <strong class="font-semibold text-[#092F50]">Disclaimer:</strong>
                Informasi ini bersifat umum dan bukan nasihat pajak untuk kasus tertentu.
              </p>
            </div>

            <!-- Structured FAQ Section (when landing page content has no inline FAQ section) -->
            <div
              v-if="!pageData.isArticle && extractedFaqs.length === 0 && activeFaqs.length > 0"
              class="mt-12 pt-8 border-t border-[#DCE8F5]"
            >
              <h2 class="text-xl sm:text-2xl font-bold text-[#092F50] mb-5">
                FAQ — Pertanyaan Seputar {{ pageData.breadcrumb || pageData.category }}
              </h2>
              <div class="space-y-4">
                <div
                  v-for="(faq, idx) in activeFaqs"
                  :key="idx"
                  class="p-5 bg-[#FAFCFF] border border-[#DCE8F5] rounded-[2px]"
                >
                  <h3 class="text-sm sm:text-base font-bold text-[#092F50] mb-2">
                    {{ faq.question }}
                  </h3>
                  <p class="text-xs sm:text-sm text-[#4E6B85] leading-relaxed">
                    {{ faq.answer }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Lead Consultant Credibility Box -->
            <div class="mt-12 p-6 sm:p-8 bg-[#F4F9FE] border border-[#DCE8F5] rounded-[2px]">
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div class="size-16 rounded-full bg-[#0869B2] text-white flex items-center justify-center font-bold text-xl shrink-0">
                  AP
                </div>
                <div>
                  <span class="inline-block px-2.5 py-0.5 rounded-[2px] text-[10px] font-bold uppercase tracking-[0.1em] bg-[#E6F2FC] text-[#0869B2] border border-[#CFE4F7] mb-1">
                    Managing Partner & Lead Consultant
                  </span>
                  <h3 class="text-lg font-bold text-[#092F50]">Andry Phangkawira, S.E., Ak., BKP.</h3>
                  <p class="text-xs text-[#52687B] mt-1 leading-relaxed">
                    Praktisi perpajakan dan akuntansi berpengalaman, memegang Izin Praktik Konsultan Pajak resmi dari Kementerian Keuangan RI dan sertifikasi BKP. Berkomitmen menghadirkan transparansi dan kepatuhan hukum tertinggi bagi setiap klien.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Sidebar Column -->
          <aside class="lg:col-span-4 space-y-6">
            <!-- Fast Contact Card -->
            <div class="p-6 bg-[#F4F9FE] border border-[#DCE8F5] rounded-[2px]">
              <h3 class="text-base font-bold text-[#092F50] mb-2">Konsultasi Bebas Risiko</h3>
              <p class="text-xs text-[#52687B] leading-relaxed mb-4">
                Diskusikan kendala pajak, kepatuhan SPT, atau audit perusahaan Anda secara langsung dengan konsultan berizin kami.
              </p>
              <div class="space-y-3 pt-3 border-t border-[#DCE8F5] text-xs">
                <div class="flex items-center gap-2.5 text-[#092F50]">
                  <UIcon name="i-heroicons-phone" class="size-4 text-[#0869B2]" />
                  <span class="font-semibold">+62 857-5417-2217</span>
                </div>
                <div class="flex items-center gap-2.5 text-[#092F50]">
                  <UIcon name="i-heroicons-envelope" class="size-4 text-[#0869B2]" />
                  <span>contact@apconsulting.id</span>
                </div>
                <div class="flex items-center gap-2.5 text-[#52687B]">
                  <UIcon name="i-heroicons-clock" class="size-4 text-[#0869B2]" />
                  <span>Senin – Jumat: 09:00 – 17:00 WIB</span>
                </div>
              </div>
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0869B2] hover:bg-[#075997] text-white text-xs font-bold rounded-[2px] transition-colors"
              >
                <UIcon name="i-simple-icons-whatsapp" class="size-4" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>

            <!-- Office Addresses Card (NAP consistency) -->
            <div class="p-6 bg-white border border-[#DCE8F5] rounded-[2px]">
              <h3 class="text-sm font-bold text-[#092F50] uppercase tracking-wide mb-3">Kantor Resmi Kami</h3>
              
              <div class="space-y-4 text-xs">
                <div>
                  <p class="font-bold text-[#092F50] flex items-center gap-1.5">
                    <span class="size-2 rounded-full bg-[#0869B2]"></span>
                    Kantor Pusat (Jakarta Barat):
                  </p>
                  <p class="text-[#52687B] mt-1 pl-3.5 leading-relaxed">
                    SUN Plaza, Jl. Meruya Ilir Raya No. 20, RT.1/RW.5, Meruya Utara, Kec. Kembangan, Jakarta Barat 11620
                  </p>
                </div>
                <div>
                  <p class="font-bold text-[#092F50] flex items-center gap-1.5">
                    <span class="size-2 rounded-full bg-[#0869B2]"></span>
                    Kantor Cabang (Tangerang):
                  </p>
                  <p class="text-[#52687B] mt-1 pl-3.5 leading-relaxed">
                    Ruko Alexandrite 3 No. 23, Jl. Boulevard Gading Serpong, Pakulonan Barat, Kec. Kelapa Dua, Tangerang 15810
                  </p>
                </div>
              </div>
            </div>

            <!-- Related Services List -->
            <div class="p-6 bg-white border border-[#DCE8F5] rounded-[2px]">
              <h3 class="text-sm font-bold text-[#092F50] uppercase tracking-wide mb-3">Cakupan Layanan Terkait</h3>
              <ul class="space-y-2 text-xs">
                <li>
                  <NuxtLink to="/service" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Tax Compliance & Pelaporan SPT
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/service" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Pendampingan Pemeriksaan Pajak (SP2DK)
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/service" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Penelaahan Pajak (Tax Review)
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/service" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Accounting & Bookkeeping Services
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/article" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Update Regulasi Pajak di Insight
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Bottom Consultation Banner -->
    <HomeCta />
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useLanguage } from "~/composables/useLanguage";
import { useSeoText } from "~/composables/useSeoText";
import { useCompanySettings } from "~/composables/useCompanySettings";
import { getApiBaseUrl, safeUseFetch } from "~/utils/api";
import { extractFaqsFromHtml } from "~/utils/articles";

const route = useRoute();
const config = useRuntimeConfig();
const { currentLocale } = useLanguage();
const { toSafeJsonLd, toPlainText } = useSeoText();
const { licenseNumber } = useCompanySettings();
const siteUrl = (config.public.siteUrl || "https://apconsulting.id")
  .replace(/\/+$/, "")
  .replace("://www.", "://");

const slug = computed(() => {
  return Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug;
});

const apiBase = getApiBaseUrl();

// 1. Fetch Landing Page from Database API
const { data: landingApiResponse } = await safeUseFetch<{ data: any }>(
  () => `${apiBase}/landing-pages/${encodeURIComponent(slug.value || "")}`,
  {
    key: `landing-page-${slug.value}`,
  }
);

// 2. Fetch Article fallback if not a landing page
const { data: articleApiResponse } = await safeUseFetch<{ data: any }>(
  () => `${apiBase}/articles/${encodeURIComponent(slug.value || "")}?lang=${currentLocale.value}`,
  {
    key: `root-slug-article-${slug.value}`,
  }
);

// 2. Predefined fallback content for the 7 primary indexed landing pages
// This ensures that even before the user imports DB articles, the pages render with 200 OK
const fallbackPages: Record<string, any> = {
  "konsultan-pajak-jakarta-barat": {
    title: "Konsultan Pajak Jakarta Barat Berpengalaman | AP Consulting",
    h1: "Konsultan Pajak Jakarta Barat Terpercaya & Berpengalaman",
    breadcrumb: "Jakarta Barat",
    category: "Konsultan Pajak Jakarta Barat",
    excerpt: "Kantor konsultan pajak resmi bersertifikasi BKP di Jakarta Barat. Melayani tax compliance, pelaporan SPT Tahunan, pembukuan akuntansi, dan pendampingan pemeriksaan pajak untuk badan usaha maupun wajib pajak perorangan.",
    content: `
      <h2>Mengapa Memilih Kantor Konsultan Pajak AP Consulting di Jakarta Barat?</h2>
      <p>Kawasan Jakarta Barat merupakan salah satu pusat niaga dan industri terpadat di DKI Jakarta, mencakup sentra perdagangan di Kembangan, Puri Indah, Kebon Jeruk, hingga Glodok dan Cengkareng. Di tengah kompleksitas peraturan perpajakan nasional dan implementasi sistem Coretax DJP terbaru, memiliki mitra konsultan pajak yang berlokasi strategis di Jakarta Barat adalah langkah penting dalam menjaga kepatuhan dan stabilitas arus kas bisnis Anda.</p>
      <p><strong>AP Consulting</strong> memiliki kantor pusat resmi di <em>SUN Plaza, Jl. Meruya Ilir Raya No. 20, Jakarta Barat</em>. Kami dipimpin oleh konsultan pajak berizin resmi Kementerian Keuangan RI dengan sertifikasi Bersertifikat Konsultan Pajak (BKP), siap memberikan solusi praktis dan legal sesuai UU Perpajakan yang berlaku.</p>
      <h2>Layanan Perpajakan Komprehensif di Jakarta Barat</h2>
      <ul>
        <li><strong>Kepatuhan Pajak Bulanan & Tahunan (Tax Compliance):</strong> Penghitungan, pemotongan, dan pelaporan SPT Masa PPh 21, PPh 23, PPh Final 4(2), PPN, serta SPT Tahunan Badan & Orang Pribadi secara akurat dan tepat waktu.</li>
        <li><strong>Penelaahan Pajak (Tax Review / Diagnostic):</strong> Audit kepatuhan internal untuk mengidentifikasi potensi eksposur risiko pajak sebelum dilakukan pemeriksaan oleh otoritas pajak (KPP Jakarta Barat).</li>
        <li><strong>Pendampingan Pemeriksaan Pajak & SP2DK:</strong> Menyiapkan dokumen rekonsiliasi fiskal, mendampingi proses pembahasan dengan Account Representative (AR), hingga penyusunan surat tanggapan resmi.</li>
        <li><strong>Jasa Pembukuan & Laporan Keuangan:</strong> Penyusunan laporan keuangan standar PSAK yang rapi sebagai dasar pengisian SPT yang kredibel.</li>
      </ul>
      <h2>Komitmen Transparansi dan Bebas Kekhawatiran</h2>
      <p>Setiap wajib pajak memiliki profil dan karakteristik transaksi yang unik. Kami menerapkan pendekatan konsultasi terstruktur dengan analisis data yang mendalam, komunikasi terbuka, dan perlindungan kerahasiaan data tingkat tinggi melalui Non-Disclosure Agreement (NDA). Bersama AP Consulting, Anda dapat fokus sepenuhnya pada ekspansi bisnis dengan kepastian urusan perpajakan yang tertata rapi.</p>
    `,
  },
  "konsultan-pajak-di-alam-sutera-tangerang": {
    title: "Konsultan Pajak Alam Sutera Tangerang Resmi BKP | AP Consulting",
    h1: "Konsultan Pajak di Alam Sutera Tangerang Profesional",
    breadcrumb: "Alam Sutera Tangerang",
    category: "Konsultan Pajak Alam Sutera",
    excerpt: "Kantor konsultan pajak resmi untuk pelaku usaha dan warga Alam Sutera, Tangerang. Solusi terpadu kepatuhan pajak korporasi, pelaporan SPT Tahunan, perencanaan pajak legal, dan akuntansi pembukuan.",
    content: `
      <h2>Mendampingi Pertumbuhan Bisnis di Koridor Bisnis Alam Sutera</h2>
      <p>Kawasan Alam Sutera berkembang pesat sebagai salah satu sentra bisnis, komersial, dan hunian modern terkemuka di Kota Tangerang dan Tangerang Selatan. Mulai dari kantor korporasi di gedung perkantoran prestisius, kawasan ruko komersial, ritel, hingga wirausahawan digital membutuhkan pengelolaan pajak yang terstruktur dan adaptif terhadap regulasi terbaru.</p>
      <p><strong>AP Consulting</strong> memiliki kantor cabang strategis di wilayah Tangerang (Ruko Alexandrite Gading Serpong, hanya beberapa menit dari Alam Sutera). Kami siap menjadi mitra andal dalam mengelola seluruh aspek kepatuhan fiskal Anda, mulai dari perhitungan rutin hingga strategi efisiensi pajak yang legal.</p>
      <h2>Layanan Unggulan Kami untuk Klien Alam Sutera</h2>
      <ul>
        <li><strong>Perencanaan Pajak Strategis (Tax Planning):</strong> Mengoptimalkan beban pajak secara efisien dan sepenuhnya mematuhi koridor hukum perpajakan Indonesia.</li>
        <li><strong>Tax Compliance & Pelaporan Rutin:</strong> Pengelolaan SPT Masa PPh & PPN serta SPT Tahunan Badan & Orang Pribadi tanpa keterlambatan.</li>
        <li><strong>Pendampingan SP2DK & Audit Pajak:</strong> Klarifikasi data dan korespondensi resmi dengan KPP Pratama wilayah Tangerang.</li>
        <li><strong>Payroll Outsourcing & PPh 21:</strong> Perhitungan gaji karyawan, BPJS, dan pelaporan PPh 21 secara tertib dan rahasia.</li>
      </ul>
    `,
  },
  "jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan": {
    title: "Jasa Konsultan Pajak BSD Serpong Tangerang Selatan | AP Consulting",
    h1: "Jasa Konsultan Pajak di BSD Serpong Tangerang Selatan",
    breadcrumb: "BSD Serpong Tangsel",
    category: "Jasa Konsultan Pajak BSD Serpong",
    excerpt: "Jasa konsultan pajak terpercaya di BSD City, Serpong, dan Tangerang Selatan. Membantu perusahaan multinasional, startup, UMKM, dan perorangan menjaga kepatuhan pajak akurat dan efisiensi fiskal.",
    content: `
      <h2>Solusi Perpajakan Terdepan di BSD City & Tangerang Selatan</h2>
      <p>BSD City dan kawasan Serpong di Tangerang Selatan telah bertransformasi menjadi pusat inovasi bisnis, teknologi, dan komersial terkemuka di Jabodetabek. Keberadaan kawasan perkantoran modern seperti BSD Green Office Park, kawasan industri tekno, ruko bisnis, hingga ekosistem startup menuntut standar kepatuhan perpajakan yang tinggi dan akuntabel.</p>
      <p><strong>AP Consulting</strong> hadir memberikan layanan konsultasi perpajakan yang dirancang khusus untuk mengakomodasi dinamika bisnis di BSD Serpong. Didukung oleh konsultan berizin BKP resmi dari Kementerian Keuangan, kami membantu manajemen perusahaan mengambil keputusan fiskal yang tepat tanpa melanggar regulasi.</p>
      <h2>Cakupan Jasa Pajak di BSD Serpong Tangerang Selatan</h2>
      <ul>
        <li><strong>Tax Compliance Perusahaan:</strong> Penyusunan laporan SPT Bulanan (PPh 21, 22, 23, 25/29, PPN) dan SPT Tahunan Badan dengan rekonsiliasi fiskal mendalam.</li>
        <li><strong>Pendampingan Pemeriksaan & SP2DK:</strong> Penanganan surat imbauan atau SP2DK dari KPP Pratama Serpong dan Tangerang Selatan secara terukur dan berbasis data.</li>
        <li><strong>Tax Review & Diagnostic:</strong> Uji tuntas perpajakan untuk mengevaluasi kepatuhan pembukuan, faktur pajak, dan pemotongan/pemungutan pajak agar terhindar dari denda bunga.</li>
        <li><strong>Tax Advisory & Restrukturisasi:</strong> Konsultasi perlakuan perpajakan untuk transaksi khusus, merger, akuisisi, atau ekspansi unit bisnis baru.</li>
      </ul>
    `,
  },
  "konsultan-pajak-jakarta-selatan-terpercaya-18": {
    title: "Konsultan Pajak Jakarta Selatan Terpercaya | AP Consulting",
    h1: "Konsultan Pajak Jakarta Selatan Terpercaya & Resmi",
    breadcrumb: "Jakarta Selatan",
    category: "Konsultan Pajak Jakarta Selatan",
    excerpt: "Konsultan pajak resmi untuk korporasi, ekspatriat, dan wajib pajak pribadi di kawasan Jakarta Selatan (SCBD, TB Simatupang, Kuningan, Kebayoran). Layanan tax compliance, tax audit, dan konsultasi akuntansi.",
    content: `
      <h2>Layanan Pajak Profesional untuk Kawasan Bisnis Jakarta Selatan</h2>
      <p>Jakarta Selatan merupakan episentrum korporasi finansial, perbankan, teknologi, dan industri kreatif di Indonesia. Koridor prestisius seperti SCBD, Mega Kuningan, Gatot Subroto, hingga TB Simatupang menaungi entitas usaha dengan volume transaksi tinggi dan struktur modal yang kompleks.</p>
      <p><strong>AP Consulting</strong> memberikan pendampingan perpajakan dengan standar ketelitian tinggi bagi perusahaan di Jakarta Selatan. Kami menjembatani regulasi perpajakan yang dinamis dengan operasional bisnis harian, memastikan kepatuhan pajak optimal tanpa mengorbankan likuiditas perusahaan.</p>
      <h2>Layanan Pajak Terpadu untuk Klien Jakarta Selatan</h2>
      <ul>
        <li><strong>Tax Compliance Badan Usaha:</strong> Pelaporan SPT Masa dan SPT Tahunan PPh Badan dengan dokumentasi bukti potong dan faktur elektronik yang valid.</li>
        <li><strong>Pajak Orang Pribadi (High Net-Worth Individuals):</strong> Pengelolaan SPT Tahunan OP untuk direksi, komisaris, pemegang saham, dan ekspatriat dengan pelaporan aset dalam/luar negeri secara transparan.</li>
        <li><strong>Pemeriksaan Pajak & Konsultasi Sengketa:</strong> Pendampingan menghadapi audit KPP Pratama maupun KPP Madya di lingkungan Kanwil DJP Jakarta Selatan.</li>
      </ul>
    `,
  },
  "rekomendasi-jasa-tax-consultant-di-jakarta-19": {
    title: "Rekomendasi Jasa Tax Consultant di Jakarta | AP Consulting",
    h1: "Rekomendasi Jasa Tax Consultant di Jakarta",
    breadcrumb: "Rekomendasi Tax Consultant",
    category: "Rekomendasi Jasa Tax Consultant",
    excerpt: "Rekomendasi jasa tax consultant terpercaya di Jakarta untuk bisnis dan pribadi. Menangani tax compliance, perencanaan pajak strategis, penelaahan, dan pendampingan pemeriksaan pajak resmi BKP.",
    content: `
      <p>Di Jakarta, pajak bukan lagi sekadar urusan administrasi tahunan. Bagi pemilik bisnis maupun profesional dengan penghasilan yang terus berkembang, pajak sudah menjadi bagian penting dari strategi keuangan. Di tengah aturan yang berubah, sistem pelaporan yang makin digital, dan risiko pemeriksaan pajak, banyak orang mulai mencari jasa tax consultant di Jakarta yang benar-benar paham kebutuhan bisnis dan pribadi mereka.</p>
      <p>Menggunakan jasa tax consultant membantu Anda menghindari kesalahan perhitungan, keterlambatan pelaporan, serta potensi denda yang merugikan. Lebih dari itu, tax consultant yang profesional dapat membantu merencanakan pajak secara strategis, sehingga kewajiban tetap terpenuhi namun tetap efisien secara finansial. Salah satu rekomendasi jasa tax consultant di Jakarta yang siap mendampingi Anda adalah <strong>AP Consulting</strong>, dengan layanan yang mencakup berbagai wilayah di Jakarta.</p>
      <h2>Mengapa Memilih Jasa Tax Consultant di Jakarta?</h2>
      <p>Jasa tax consultant di Jakarta adalah layanan profesional yang membantu wajib pajak, baik orang pribadi maupun badan usaha, dalam mengelola seluruh kewajiban perpajakannya. Ruang lingkupnya mencakup perencanaan pajak, penghitungan, penyetoran, pelaporan SPT, penelaahan pajak, hingga pendampingan dalam pemeriksaan pajak. Tujuannya bukan hanya sekadar patuh, tetapi juga mengoptimalkan kewajiban pajak agar tidak lebih besar dari yang seharusnya.</p>
      <p>Tax consultant yang kompeten akan memahami profil klien, struktur usaha, pola transaksi, serta regulasi yang berlaku. Dengan demikian, solusi yang diberikan bukan template umum, melainkan saran yang relevan dan bisa langsung diterapkan. Di kota sebesar Jakarta, memilih jasa konsultan yang menguasai karakter setiap wilayah usaha menjadi nilai tambah yang penting.</p>
      <h2>Cakupan Layanan Tax Consultant di Seluruh Wilayah Jakarta</h2>
      <h3>1. Jasa Tax Consultant Jakarta Pusat</h3>
      <p>Jakarta Pusat adalah jantung bisnis dan pemerintahan. Banyak perusahaan besar, kantor pusat korporasi, dan lembaga keuangan beroperasi di wilayah ini. Konsultasi pajak di Jakarta Pusat biasanya berkaitan dengan transaksi dalam jumlah besar, laporan keuangan yang kompleks, serta potensi pemeriksaan pajak yang lebih intensif. Tax consultant di area ini membantu perusahaan memastikan setiap laporan pajak sesuai standar, mulai dari PPh Badan, PPN, hingga pajak karyawan. Selain itu, mereka juga berperan dalam penelaahan pajak internal secara berkala, agar perusahaan siap jika sewaktu-waktu ada pemeriksaan dari fiskus.</p>
      <h3>2. Jasa Tax Consultant Jakarta Utara</h3>
      <p>Jakarta Utara identik dengan kawasan industri, pelabuhan, dan aktivitas logistik. Kegiatan ekspor impor dan transaksi lintas negara menjadikan pengelolaan pajak di wilayah ini lebih menantang. Jasa tax consultant di Jakarta Utara membantu bisnis menangani hal-hal seperti PPN atas ekspor, pajak penghasilan terkait transaksi internasional, hingga penyesuaian dokumen pendukung. Dengan pendampingan yang tepat, perusahaan di Jakarta Utara bisa menjalankan operasional tanpa tersandung kendala pajak. Konsultan pajak juga membantu menyiapkan dokumentasi jika diperlukan pemeriksaan, sehingga posisi hukum dan fiskal perusahaan tetap kuat.</p>
      <h3>3. Jasa Tax Consultant Jakarta Barat</h3>
      <p>Jakarta Barat adalah rumah bagi banyak pelaku usaha ritel, manufaktur ringan, digital, hingga perusahaan yang baru merintis. Banyak di antara mereka yang belum memiliki tim pajak internal, sehingga risiko salah lapor cukup tinggi. Jasa tax consultant di Jakarta Barat menjadi solusi untuk menangani kebutuhan perpajakan harian maupun tahunan. Mulai dari pembuatan NPWP, pelaporan SPT Masa, penghitungan PPh 21 karyawan, hingga penyusunan SPT Tahunan Badan, semua bisa dibantu oleh tax consultant yang berpengalaman. Dengan begitu, pelaku usaha bisa fokus mengembangkan bisnis tanpa harus memikirkan teknis aturan pajak yang rumit.</p>
      <h3>4. Jasa Tax Consultant Jakarta Selatan</h3>
      <p>Jakarta Selatan dikenal sebagai pusat perusahaan jasa, startup teknologi, konsultan, hingga profesional independen. Karakter pajaknya sering kali melibatkan banyak komponen penghasilan, biaya jasa, serta transaksi digital. Jasa tax consultant di Jakarta Selatan membantu mengelola pajak bagi perusahaan dan individu yang bergerak di sektor ini. Konsultan pajak akan menyesuaikan strategi berdasarkan model bisnis klien, apakah berbasis jasa profesional, platform digital, atau kombinasi keduanya. Di sisi lain, para profesional seperti dokter, pengacara, dan konsultan juga dapat terbantu untuk menyusun pajak pribadi dan laporan SPT Tahunan dengan rapi dan benar.</p>
      <h3>5. Jasa Tax Consultant Jakarta Timur</h3>
      <p>Jakarta Timur adalah kawasan yang berkembang dengan banyak pelaku industri, distribusi, dan jasa penunjang. Pengelolaan pajak di wilayah ini sering berkaitan dengan pencatatan biaya operasional, persediaan, dan transaksi antar cabang. Tax consultant di Jakarta Timur membantu perusahaan memastikan bahwa setiap komponen biaya dan penghasilan tercatat dengan benar dan sah secara fiskal. Mereka juga dapat melakukan penelaahan pajak untuk mengidentifikasi potensi risiko dan menyarankan perbaikan sistem administrasi. Hasilnya, perusahaan di Jakarta Timur bisa menjalankan usaha dengan fondasi perpajakan yang lebih kuat dan minim risiko sengketa.</p>
      <h2>FAQ — Pertanyaan Seputar Jasa Tax Consultant di Jakarta</h2>
      <div class="faq-section space-y-4 my-6">
        <div>
          <h3 class="font-bold text-gray-900 mb-1">Apakah bisnis kecil juga perlu jasa tax consultant di Jakarta?</h3>
          <p>Ya, bisnis kecil tetap membutuhkan pendampingan pajak, terutama jika pemiliknya belum familiar dengan aturan perpajakan. Jasa tax consultant membantu memastikan pelaporan pajak sederhana seperti SPT Tahunan dan PPN tetap benar dan tepat waktu. Hal ini penting agar usaha kecil tidak terkena denda yang justru memberatkan. Selain itu, konsultasi pajak sejak awal membuat fondasi administrasi bisnis menjadi lebih rapi.</p>
        </div>
        <div>
          <h3 class="font-bold text-gray-900 mb-1">Berapa kali sebaiknya melakukan penelaahan pajak dalam setahun?</h3>
          <p>Idealnya, penelaahan pajak dilakukan minimal satu kali dalam setahun sebelum penyampaian SPT Tahunan. Namun, untuk bisnis dengan volume transaksi tinggi, penelaahan setiap beberapa bulan bisa lebih aman. Tujuannya adalah mendeteksi kesalahan sejak dini dan melakukan koreksi sebelum menjadi masalah besar. Dengan ritme ini, perusahaan juga akan lebih siap jika suatu saat ada pemeriksaan pajak.</p>
        </div>
        <div>
          <h3 class="font-bold text-gray-900 mb-1">Apakah tax consultant hanya membantu urusan pajak tahunan saja?</h3>
          <p>Tidak, tax consultant tidak hanya mengurus SPT Tahunan. Mereka juga membantu urusan pajak bulanan seperti PPN, PPh Pasal 21, PPh Pasal 23, hingga perencanaan pajak jangka panjang. Selain itu, mereka mendampingi klien saat ada pemeriksaan, keberatan, atau sengketa pajak. Jadi, perannya cukup luas dalam manajemen pajak sehari-hari.</p>
        </div>
      </div>
    `,
  },
  "jasa-pajak-jakarta-untuk-bisnis-dan-pribadi-14": {
    title: "Jasa Pajak Jakarta untuk Bisnis dan Pribadi | AP Consulting",
    h1: "Jasa Pajak Jakarta untuk Bisnis dan Pribadi",
    breadcrumb: "Pajak Bisnis & Pribadi",
    category: "Jasa Pajak Bisnis dan Pribadi",
    excerpt: "Layanan jasa pajak profesional di Jakarta untuk badan usaha dan orang pribadi dari AP Consulting. Tax compliance, SPT Tahunan, tax review, pembukuan, payroll, dan konsultasi strategis.",
    content: `
      <p>Mengelola pajak sering kali menjadi salah satu aspek yang paling menantang dalam menjalankan bisnis maupun mengatur keuangan pribadi. Di Jakarta, sebagai pusat ekonomi Indonesia, kebutuhan akan jasa pajak yang profesional dan terpercaya semakin meningkat. Banyak individu maupun perusahaan yang membutuhkan panduan dalam menghadapi sistem perpajakan yang kompleks, agar tetap patuh pada peraturan namun tetap efisien secara finansial.</p>
      <p>Itulah mengapa <strong>Jasa Pajak Jakarta untuk Bisnis dan Pribadi dari AP Consulting</strong> hadir sebagai solusi lengkap. Kami memahami bahwa setiap klien memiliki kebutuhan berbeda, baik untuk skala usaha besar, menengah, maupun pribadi. Dengan pengalaman panjang di bidang perpajakan dan akuntansi, kami membantu klien mencapai kepastian hukum, efisiensi pajak, serta ketenangan dalam pengelolaan kewajiban fiskal mereka.</p>
      <h2>Jasa Pajak Jakarta untuk Sektor Bisnis</h2>
      <p>Bagi pelaku bisnis di Jakarta, pajak bukan sekadar kewajiban, tetapi juga bagian dari strategi keuangan. Banyak perusahaan menghadapi kendala karena tidak memiliki sumber daya internal yang cukup memahami regulasi pajak yang terus berubah. Padahal, kesalahan kecil dalam pelaporan atau perhitungan pajak bisa berujung pada denda besar dan bahkan pemeriksaan pajak.</p>
      <p>Melalui jasa pajak profesional, Anda tidak hanya mendapatkan bantuan administratif, tetapi juga strategi optimalisasi pajak yang sah secara hukum. AP Consulting berperan aktif membantu perusahaan memahami kebijakan perpajakan terbaru, melakukan analisis potensi pajak, serta menyusun laporan dengan akurat dan tepat waktu. Dengan begitu, Anda dapat fokus mengembangkan bisnis tanpa terbebani oleh urusan teknis perpajakan.</p>
      <h2>Jasa Pajak Jakarta untuk Keperluan Pribadi</h2>
      <p>Tidak hanya untuk perusahaan, jasa pajak juga sangat dibutuhkan oleh individu, terutama bagi mereka yang memiliki penghasilan dari berbagai sumber seperti gaji, investasi, usaha, atau sewa properti. Proses pelaporan SPT Tahunan pribadi bisa terasa rumit tanpa panduan yang tepat, terlebih bagi mereka yang belum memahami peraturan yang berlaku.</p>
      <p>Konsultan pajak pribadi dari AP Consulting membantu Anda menyusun, menghitung, dan melaporkan pajak pribadi sesuai ketentuan yang berlaku. Kami juga memberikan edukasi pajak agar Anda memahami hak dan kewajiban perpajakan secara menyeluruh. Dengan dukungan profesional kami, Anda dapat melaporkan pajak dengan tenang dan tanpa risiko kesalahan.</p>
      <h2>9 Layanan Profesional AP Consulting untuk Pajak Bisnis dan Pribadi</h2>
      <ol>
        <li><strong>Jasa Tax Compliance yang Tepat dan Aman:</strong> Memastikan seluruh proses administrasi mulai dari perhitungan pajak, penyetoran, hingga pelaporan SPT Masa dan Tahunan dilakukan secara akurat dan tepat waktu.</li>
        <li><strong>Penelaahan Pajak untuk Identifikasi Risiko Fiskal:</strong> Mengidentifikasi potensi masalah pajak dan memberikan rekomendasi perbaikan sebelum dilakukan audit oleh otoritas pajak.</li>
        <li><strong>Pendampingan dalam Pemeriksaan Pajak:</strong> Menyiapkan data pendukung, menyusun dokumen pembuktian, dan memberikan keterangan kepada fiskus.</li>
        <li><strong>Jasa Konsultasi Pajak Strategis untuk Perencanaan Jangka Panjang:</strong> Merancang strategi yang memaksimalkan efisiensi pajak tanpa melanggar peraturan.</li>
        <li><strong>Layanan Payroll dan PPh 21 untuk Karyawan:</strong> Pengelolaan pemotongan, slip gaji, dan pelaporan pajak penghasilan karyawan secara transparan dan tertib.</li>
        <li><strong>Konsultasi Pajak untuk Investor dan Profesional Independen:</strong> Mengoptimalkan perlakuan pajak atas capital gain, dividen, dan properti.</li>
        <li><strong>Layanan Pajak untuk UMKM dan Startup di Jakarta:</strong> Registrasi NPWP, pelaporan SPT, dan konsultasi insentif pajak bagi UMKM.</li>
        <li><strong>Pengelolaan Pajak dengan Sistem Digital Modern:</strong> Akses data dan laporan pajak secara efisien, aman, dan transparan.</li>
        <li><strong>Edukasi dan Pendampingan Pajak Berkelanjutan:</strong> Pendampingan memahami kebijakan pajak terbaru secara berkesinambungan.</li>
      </ol>
    `,
  },
  "jasa-pendampingan-pemeriksaan-pajak-terbaik-jakarta-13": {
    title: "Jasa Pendampingan Pemeriksaan Pajak Terbaik Jakarta | AP Consulting",
    h1: "Jasa Pendampingan Pemeriksaan Pajak Terbaik Jakarta",
    breadcrumb: "Pendampingan Pemeriksaan Pajak",
    category: "Pendampingan Pemeriksaan Pajak",
    excerpt: "Jasa pendampingan pemeriksaan pajak terbaik di Jakarta resmi BKP. Menangani SP2DK, audit fiskal, rekonsiliasi data, tanggapan SPHP, closing conference, dan keberatan pajak.",
    content: `
      <p>Menghadapi pemeriksaan pajak sering kali menjadi hal yang menegangkan bagi wajib pajak, baik individu maupun perusahaan. Proses ini menuntut ketelitian, keakuratan data, serta pemahaman mendalam terhadap peraturan perpajakan yang berlaku. Pemeriksaan pajak tidak hanya menilai kepatuhan administrasi, tetapi juga menguji kebenaran laporan keuangan dan transaksi bisnis.</p>
      <p>Oleh karena itu, memiliki mitra profesional yang dapat memberikan <strong>jasa pendampingan pemeriksaan pajak terbaik Jakarta</strong> menjadi langkah strategis untuk memastikan proses berjalan lancar, transparan, dan aman secara hukum. <strong>AP Consulting</strong> hadir sebagai konsultan pajak terpercaya di Jakarta yang siap membantu Anda dalam setiap tahap pemeriksaan pajak. Dengan tim ahli yang berpengalaman dan bersertifikat BKP, kami memberikan pendampingan menyeluruh agar Anda dapat melewati proses pemeriksaan dengan percaya diri dan hasil yang optimal.</p>
      <h2>Pentingnya Pendampingan Konsultan Pajak Saat Audit Fiskus</h2>
      <p>Pemeriksaan pajak dilakukan oleh otoritas pajak untuk memastikan bahwa wajib pajak telah melaksanakan kewajibannya sesuai dengan ketentuan. Namun, tidak jarang pemeriksaan ini menimbulkan perbedaan interpretasi antara fiskus dan wajib pajak, terutama jika data tidak disiapkan dengan rapi atau terdapat kesalahan dalam pelaporan.</p>
      <p>Pendampingan oleh konsultan pajak profesional membantu memastikan setiap dokumen, data transaksi, dan laporan keuangan telah sesuai standar. Lebih dari itu, konsultan pajak juga berfungsi sebagai perwakilan resmi yang dapat memberikan keterangan kepada petugas pajak dengan argumentasi hukum yang kuat. Dengan demikian, potensi sanksi dapat diminimalkan dan hasil pemeriksaan menjadi lebih menguntungkan bagi wajib pajak.</p>
      <h2>Cakupan Pendampingan Pemeriksaan Pajak di Wilayah Jakarta</h2>
      <h3>1. Jasa Pendampingan Pemeriksaan Pajak Jakarta Pusat</h3>
      <p>Mendampingi perusahaan besar dan institusi finansial di Jakarta Pusat dalam proses pemeriksaan pajak, analisis data keuangan, rekonsiliasi laporan, hingga tanggapan SP2DK.</p>
      <h3>2. Jasa Pendampingan Pemeriksaan Pajak Jakarta Utara</h3>
      <p>Pendampingan audit sektor perdagangan, industri, logistik, dan transaksi ekspor-impor di lingkungan KPP Pratama Jakarta Utara.</p>
      <h3>3. Jasa Pendampingan Pemeriksaan Pajak Jakarta Barat</h3>
      <p>Mendampingi perusahaan rintisan, retail, dan industri kreatif di Jakarta Barat dalam persiapan data hingga penyusunan sanggahan dan keberatan.</p>
      <h3>4. Jasa Pendampingan Pemeriksaan Pajak Jakarta Selatan</h3>
      <p>Pendampingan pajak untuk perusahaan teknologi, konsultan, jasa profesional, dan perorangan (High Net-Worth Individuals) di Jakarta Selatan.</p>
      <h3>5. Jasa Pendampingan Pemeriksaan Pajak Jakarta Timur</h3>
      <p>Pendampingan ekualisasi omzet, audit persediaan, dan biaya operasional bagi korporasi manufaktur dan distribusi di Jakarta Timur.</p>
      <h2>5 Langkah Strategis dalam Jasa Pendampingan Pemeriksaan Pajak</h2>
      <ol>
        <li><strong>Analisis Awal dan Persiapan Data Pajak:</strong> Memeriksa laporan keuangan, dokumen transaksi, dan kepatuhan pelaporan sebelumnya untuk mengidentifikasi potensi temuan sejak dini.</li>
        <li><strong>Review Ekualisasi dan Cross-Check Dokumen:</strong> Rekonsiliasi menyeluruh antara laporan keuangan, SPT Masa, dan SPT Tahunan untuk meniadakan selisih data.</li>
        <li><strong>Pendampingan Langsung Selama Pemeriksaan:</strong> Mengawal pertemuan dengan fiskus, memberikan penjelasan data, dan menyampaikan argumentasi hukum.</li>
        <li><strong>Penyusunan Keberatan Pajak dan Langkah Hukum:</strong> Menyusun sanggahan tertulis atas SPHP dan surat keberatan jika ketetapan fiskus tidak sesuai.</li>
        <li><strong>Evaluasi dan Pencegahan di Masa Depan:</strong> Membangun sistem preventif internal agar temuan serupa tidak berulang.</li>
      </ol>
    `,
  },
};

const pageData = computed(() => {
  // A. Priority: Landing Page from API
  const landingData = landingApiResponse.value?.data;
  if (landingData) {
    const item = Array.isArray(landingData) ? landingData[0] : landingData;
    return {
      isArticle: false,
      title: item.meta_title || `${item.title} | AP Consulting`,
      h1: item.h1 || item.title,
      breadcrumb: item.breadcrumb || item.area_name || item.title,
      category: item.category || "Layanan Perpajakan & Akuntansi",
      excerpt: item.excerpt,
      content: item.content,
      canonicalUrl: (item.canonical_url || `${siteUrl}/${slug.value}`).replace("://www.", "://"),
      meta_title: item.meta_title,
      meta_description: item.meta_description,
      og_image: item.og_image,
      og_image_alt: item.og_image_alt,
      keywords: item.keywords,
      robots: item.robots || "index, follow",
      published_at: item.published_at || item.created_at,
      updated_at: item.updated_at,
    };
  }

  // B. Fallback: Article from API
  const articleData = articleApiResponse.value?.data;
  if (articleData) {
    const item = Array.isArray(articleData) ? articleData[0] : articleData;
    return {
      isArticle: true,
      title: item.meta_title || `${item.title} | AP Consulting`,
      h1: item.title,
      breadcrumb: item.title,
      category: item.category_label || item.category || "Layanan Perpajakan",
      excerpt: item.meta_description || item.excerpt,
      content: item.content,
      canonicalUrl: (item.canonical_url || `${siteUrl}/${slug.value}`).replace("://www.", "://"),
      meta_title: item.meta_title,
      meta_description: item.meta_description,
      og_image: item.og_image,
      og_image_alt: item.og_image_alt,
      keywords: item.keywords,
      robots: item.robots || "index, follow",
      published_at: item.published_at,
      updated_at: item.updated_at,
      author_name: item.author_name,
    };
  }

  // C. Fallback: Legacy predefined dictionary
  const s = slug.value || "";
  const fb = fallbackPages[s];
  if (fb) {
    return {
      ...fb,
      isArticle: false,
      canonicalUrl: `${siteUrl}/${s}`,
      robots: "index, follow",
    };
  }

  return null;
});

// If neither DB data nor fallback exists, throw real HTTP 404
if (!pageData.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Halaman Tidak Ditemukan",
    fatal: true,
  });
}

// Old site served articles at the root (/coretax-itu-apa). Keep that URL working
// but give each article one address: 301 to /article/detail/<slug> instead of a duplicate 200.
if (pageData.value.isArticle) {
  const item = articleApiResponse.value?.data;
  const articleSlug = (Array.isArray(item) ? item[0]?.slug : item?.slug) || slug.value;
  await navigateTo(`/article/detail/${articleSlug}`, { redirectCode: 301, replace: true });
}

const canonicalUrl = computed(() =>
  (pageData.value?.canonicalUrl || `${siteUrl}/${slug.value}`).replace("://www.", "://")
);
const pageOgImage = computed(() => pageData.value?.og_image || `${siteUrl}/images/redesign/logo.webp`);

const extractedFaqs = computed(() => extractFaqsFromHtml(pageData.value?.content));

const fallbackLandingFaqs = computed(() => {
  const area = pageData.value?.breadcrumb || pageData.value?.category || "Jakarta & Tangerang";
  return [
    {
      question: `Apa saja layanan utama AP Consulting untuk klien di ${area}?`,
      answer: `AP Consulting melayani kepatuhan pajak bulanan & tahunan (Tax Compliance SPT Masa dan SPT Tahunan), Tax Review, pendampingan pemeriksaan pajak & SP2DK, serta jasa pembukuan akuntansi dan payroll outsourcing.`,
    },
    {
      question: `Apakah AP Consulting memiliki izin resmi sebagai konsultan pajak?`,
      answer: `Ya. AP Consulting dipimpin oleh Andry Phangkawira, S.E., Ak., BKP. yang memiliki Izin Praktik Konsultan Pajak resmi dari Kementerian Keuangan RI (${licenseNumber.value}) dan merupakan anggota Ikatan Konsultan Pajak Indonesia (IKPI).`,
    },
    {
      question: `Bagaimana cara menjadwalkan konsultasi pajak dengan tim AP Consulting?`,
      answer: `Anda dapat menghubungi kami langsung melalui WhatsApp (+62 857-5417-2217), email ke contact@apconsulting.id, atau mengunjungi kantor kami di Jakarta Barat (SUN Plaza Meruya) maupun Gading Serpong, Tangerang.`,
    },
  ];
});

const activeFaqs = computed(() => {
  if (extractedFaqs.value.length > 0) return extractedFaqs.value;
  if (!pageData.value?.isArticle) return fallbackLandingFaqs.value;
  return [];
});

useSeoMeta({
  title: () => pageData.value?.meta_title || pageData.value?.title || "AP Consulting",
  ogTitle: () => pageData.value?.meta_title || pageData.value?.title || "AP Consulting",
  description: () => pageData.value?.meta_description || (pageData.value?.excerpt ? toPlainText(pageData.value.excerpt, 160) : ""),
  ogDescription: () => pageData.value?.meta_description || (pageData.value?.excerpt ? toPlainText(pageData.value.excerpt, 160) : ""),
  ogImage: pageOgImage,
  ogImageAlt: () => pageData.value?.og_image_alt || pageData.value?.title || "AP Consulting",
  ogUrl: canonicalUrl,
  twitterCard: "summary_large_image",
  twitterTitle: () => pageData.value?.meta_title || pageData.value?.title || "AP Consulting",
  twitterDescription: () => pageData.value?.meta_description || (pageData.value?.excerpt ? toPlainText(pageData.value.excerpt, 160) : ""),
  twitterImage: pageOgImage,
  robots: () => (currentLocale.value === "en" ? "noindex, nofollow" : pageData.value?.robots || "index, follow"),
});

useHead(() => ({
  meta: [
    ...(pageData.value?.keywords ? [{ name: "keywords", content: pageData.value.keywords }] : []),
  ],
  link: [
    { rel: "canonical", href: canonicalUrl.value },
    { rel: "alternate", hreflang: "id", href: canonicalUrl.value },
    { rel: "alternate", hreflang: "x-default", href: canonicalUrl.value },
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
              { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
              {
                "@type": "ListItem",
                position: 2,
                name: pageData.value?.isArticle ? "Insight Pajak" : "Layanan",
                item: pageData.value?.isArticle ? `${siteUrl}/article` : `${siteUrl}/service`,
              },
              { "@type": "ListItem", position: 3, name: pageData.value?.breadcrumb || slug.value, item: canonicalUrl.value },
            ],
          },
          {
            "@type": ["Organization", "LocalBusiness", "AccountingService"],
            "@id": `${siteUrl}/#organization`,
            // Same @id as the global node in app.vue → keep name/url identical to avoid conflicting entities
            name: "AP Consulting",
            description: pageData.value?.excerpt,
            url: siteUrl,
            logo: `${siteUrl}/images/redesign/logo.webp`,
            image: pageOgImage.value,
            telephone: "+6285754172217",
            email: "contact@apconsulting.id",
            founder: {
              "@type": "Person",
              name: "Andry Phangkawira, S.E., Ak., BKP.",
              identifier: licenseNumber.value,
            },
            address: [
              {
                "@type": "PostalAddress",
                name: "Head Office",
                streetAddress: "SUN Plaza, Jl. Meruya Ilir Raya No. 20, RT.1/RW.5, Meruya Utara, Kec. Kembangan",
                addressLocality: "Jakarta Barat",
                addressRegion: "DKI Jakarta",
                postalCode: "11620",
                addressCountry: "ID",
              },
              {
                "@type": "PostalAddress",
                name: "Branch Office",
                streetAddress: "Ruko Alexandrite 3 No. 23, Jl. Boulevard Gading Serpong, Pakulonan Barat, Kec. Kelapa Dua",
                addressLocality: "Tangerang",
                addressRegion: "Banten",
                postalCode: "15810",
                addressCountry: "ID",
              },
            ],
            priceRange: "$$",
          },
          ...(pageData.value?.isArticle
            ? [
                {
                  "@type": ["Article", "BlogPosting"],
                  headline: pageData.value.h1,
                  description: pageData.value.excerpt,
                  image: [pageOgImage.value],
                  datePublished: pageData.value.published_at,
                  dateModified: pageData.value.updated_at || pageData.value.published_at,
                  inLanguage: "id-ID",
                  author: {
                    "@type": "Person",
                    name: pageData.value.author_name || "Andry Phangkawira, S.E., Ak., BKP.",
                  },
                  publisher: {
                    "@type": "Organization",
                    "@id": `${siteUrl}/#organization`,
                    name: "AP Consulting",
                  },
                  mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": canonicalUrl.value,
                  },
                },
              ]
            : []),
          ...(activeFaqs.value.length > 0
            ? [
                {
                  "@type": "FAQPage",
                  mainEntity: activeFaqs.value.map((faq) => ({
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
  ],
}));

const whatsappUrl = computed(() => {
  const phone = "6285754172217";
  const msg = `Halo AP Consulting, saya ingin konsultasi mengenai ${pageData.value?.h1 || 'layanan perpajakan'}.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
});
</script>
