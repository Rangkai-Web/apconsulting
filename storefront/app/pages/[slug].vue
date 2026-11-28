<template>
  <main v-if="pageData" class="min-h-screen bg-white text-[#092F50] antialiased selection:bg-[#0869B2] selection:text-white">
    <!-- Editorial Hero Banner -->
    <section class="bg-[#F4F9FE] border-b border-[#DCE8F5] py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-6 flex items-center gap-2 text-xs text-[#52687B]">
          <NuxtLink to="/" class="hover:text-[#0869B2] transition-colors">Beranda</NuxtLink>
          <span>/</span>
          <NuxtLink to="/services" class="hover:text-[#0869B2] transition-colors">Layanan</NuxtLink>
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
                  <NuxtLink to="/services" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Tax Compliance & Pelaporan SPT
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/services" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Pendampingan Pemeriksaan Pajak (SP2DK)
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/services" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Penelaahan Pajak (Tax Review)
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/services" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
                    <span>→</span> Accounting & Bookkeeping Services
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink to="/insight" class="text-[#0869B2] hover:underline flex items-center gap-1.5">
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
import { getApiBaseUrl, safeUseFetch } from "~/utils/api";

const route = useRoute();
const config = useRuntimeConfig();
const { currentLocale } = useLanguage();
const { toSafeJsonLd, toPlainText } = useSeoText();

const slug = computed(() => {
  return Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug;
});

const apiBase = getApiBaseUrl();

// 1. Fetch Landing Page from Database API
const { data: landingApiResponse } = await safeUseFetch<{ data: any }>(
  () => `${apiBase}/landing-pages/${slug.value}`,
  {
    key: `landing-page-${slug.value}`,
  }
);

// 2. Fetch Article fallback if not a landing page
const { data: articleApiResponse } = await safeUseFetch<{ data: any }>(
  () => `${apiBase}/articles/${slug.value}?lang=${currentLocale.value}`,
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
    h1: "Rekomendasi Jasa Tax Consultant Profesional di Jakarta",
    breadcrumb: "Rekomendasi Tax Consultant",
    category: "Rekomendasi Tax Consultant",
    excerpt: "Rekomendasi konsultan pajak terbaik dan berintegritas di Jakarta. Menghadirkan solusi perpajakan strategis, tax planning legal, kepatuhan SPT, dan pendampingan audit oleh praktisi berizin resmi Kementerian Keuangan RI.",
    content: `
      <h2>Kriteria Memilih Jasa Tax Consultant Terbaik di Jakarta</h2>
      <p>Memilih kantor konsultan pajak (*tax consultant*) di Jakarta memerlukan ketelitian tinggi. Kesalahan dalam memilih mitra perpajakan dapat berakibat fatal pada denda administrasi, kerugian finansial, atau risiko sengketa hukum dengan otoritas pajak.</p>
      <p>Beberapa faktor utama yang menjadikan <strong>AP Consulting</strong> sebagai rekomendasi utama di Jakarta:</p>
      <ul>
        <li><strong>Legalitas & Izin Praktik Resmi:</strong> Dipimpin oleh konsultan pajak berizin dari Kementerian Keuangan RI dan pemegang gelar BKP (Bersertifikat Konsultan Pajak).</li>
        <li><strong>Integritas & Kepatuhan Penuh (Strict Compliance):</strong> Kami tidak menganut praktik manipulasi pajak ilegal. Solusi kami bertumpu pada interpretasi UU Perpajakan yang sah, legal, dan aman jangka panjang.</li>
        <li><strong>Analisis Berbasis Data:</strong> Memanfaatkan pembukuan akuntansi yang akurat untuk memastikan rekonsiliasi komersial ke fiskal bebas cacat formil maupun materiil.</li>
      </ul>
    `,
  },
  "jasa-pajak-jakarta-untuk-bisnis-dan-pribadi-14": {
    title: "Jasa Pajak Jakarta untuk Bisnis & Pribadi | AP Consulting",
    h1: "Jasa Pajak Jakarta untuk Bisnis dan Wajib Pajak Pribadi",
    breadcrumb: "Pajak Bisnis & Pribadi",
    category: "Jasa Pajak Bisnis & Pribadi",
    excerpt: "Layanan perpajakan terpadu di DKI Jakarta untuk UMKM, korporasi berkembang, dan wajib pajak orang pribadi. Pengelolaan SPT, pemotongan PPh, administrasi faktur PPN, serta pembukuan akuntansi profesional.",
    content: `
      <h2>Mengapa Bisnis dan Pribadi Memerlukan Pengelolaan Pajak yang Tepat?</h2>
      <p>Di era digitalisasi perpajakan dan integrasi data perbankan dengan DJP, kepatuhan pajak pribadi dan bisnis kini saling terkait erat. Rekening operasional usaha, dividen pemegang saham, serta harta pribadi diawasi secara terpadu melalui sistem perpajakan terintegrasi.</p>
      <p><strong>AP Consulting</strong> menghadirkan pendekatan holistik untuk menyelaraskan kepatuhan pajak entitas bisnis Anda dengan kewajiban perpajakan pribadi para founders, direksi, dan keluarga secara harmonis dan bebas risiko sengketa.</p>
      <h2>Layanan untuk Entitas Bisnis & UMKM di Jakarta</h2>
      <ul>
        <li><strong>PPh Final UMKM (PP 55/2022):</strong> Penghitungan omzet, penyetoran PPh 0,5%, serta transisi ke pembukuan umum setelah batas waktu fasilitas berakhir.</li>
        <li><strong>Faktur Pajak Elektronik & PPN:</strong> Pengelolaan e-Faktur, rekonsiliasi Pajak Masukan dan Keluaran, hingga restitusi PPN Lebih Bayar.</li>
      </ul>
    `,
  },
  "jasa-pendampingan-pemeriksaan-pajak-terbaik-jakarta-13": {
    title: "Pendampingan Pemeriksaan Pajak Terbaik Jakarta | AP Consulting",
    h1: "Jasa Pendampingan Pemeriksaan Pajak Terbaik di Jakarta",
    breadcrumb: "Pendampingan Pemeriksaan Pajak",
    category: "Pendampingan Pemeriksaan Pajak",
    excerpt: "Jasa pendampingan pemeriksaan pajak profesional dan berizin BKP di Jakarta. Menangani SP2DK, audit lapangan, penyusunan sanggahan SPHP, pembahasan akhir (closing conference), hingga permohonan keberatan pajak.",
    content: `
      <h2>Mengapa Anda Membutuhkan Konsultan Berizin Saat Menghadapi Pemeriksaan Pajak?</h2>
      <p>Menerima Surat Perintah Pemeriksaan Pajak (SP2) atau Surat Permintaan Penjelasan atas Data dan/atau Keterangan (SP2DK) dari Kantor Pelayanan Pajak (KPP) sering kali menimbulkan kekhawatiran besar bagi pemilik usaha. Ketidaksiapan dalam menyajikan dokumen pembuktian atau salah memberikan penjelasan formal dapat memicu terbitnya Surat Ketetapan Pajak Kurang Bayar (SKPKB) disertai sanksi kenaikan atau bunga yang signifikan.</p>
      <p><strong>AP Consulting</strong> hadir mendampingi manajemen perusahaan Anda dengan strategi pembuktian yang sistematis, berbasis data akuntansi valid, dan berlandaskan ketentuan peraturan perundang-undangan perpajakan yang sah.</p>
      <h2>Tahapan Pendampingan Pemeriksaan Pajak oleh AP Consulting</h2>
      <ol>
        <li><strong>Analisis Awal & Penelaahan Matriks Data:</strong> Memeriksa dasar pengujian fiskus, menganalisis kertas kerja pemeriksaan, serta melakukan simulasi potensi koreksi pajak.</li>
        <li><strong>Penyiapan Dokumen & Bukti Pendukung:</strong> Menyusun dokumen buku besar, rekening koran, kontrak bisnis, invoice, dan bukti potong yang relevan secara runtut dan sistematis.</li>
        <li><strong>Penyusunan Risalah Sanggahan SPHP & Closing Conference:</strong> Mengawal negosiasi kesepakatan temuan pemeriksaan dan penandatanganan Berita Acara Pembahasan Akhir demi meminimalisir nilai koreksi yang tidak berdasar.</li>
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
      title: item.meta_title || `${item.title} | AP Consulting`,
      h1: item.h1 || item.title,
      breadcrumb: item.breadcrumb || item.area_name || item.title,
      category: item.category || "Layanan Perpajakan & Akuntansi",
      excerpt: item.excerpt,
      content: item.content,
      canonicalUrl: item.canonical_url || `${config.public.siteUrl}/${slug.value}`,
      meta_title: item.meta_title,
      meta_description: item.meta_description,
      og_image: item.og_image,
      og_image_alt: item.og_image_alt,
      keywords: item.keywords,
      robots: item.robots || "index, follow",
    };
  }

  // B. Fallback: Article from API
  const articleData = articleApiResponse.value?.data;
  if (articleData) {
    const item = Array.isArray(articleData) ? articleData[0] : articleData;
    return {
      title: item.meta_title || `${item.title} | AP Consulting`,
      h1: item.title,
      breadcrumb: item.title,
      category: item.category_label || item.category || "Layanan Perpajakan",
      excerpt: item.meta_description || item.excerpt,
      content: item.content,
      canonicalUrl: item.canonical_url || `${config.public.siteUrl}/${slug.value}`,
      meta_title: item.meta_title,
      meta_description: item.meta_description,
      og_image: item.og_image,
      og_image_alt: item.og_image_alt,
      keywords: item.keywords,
      robots: item.robots || "index, follow",
    };
  }

  // C. Fallback: Legacy predefined dictionary
  const s = slug.value || "";
  const fb = fallbackPages[s];
  if (fb) {
    return {
      ...fb,
      canonicalUrl: `${config.public.siteUrl}/${s}`,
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

const canonicalUrl = computed(() => pageData.value?.canonicalUrl || `${config.public.siteUrl}/${slug.value}`);
const pageOgImage = computed(() => pageData.value?.og_image || `${config.public.siteUrl}/images/redesign/logo.webp`);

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
  robots: () => pageData.value?.robots || "index, follow",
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
              { "@type": "ListItem", position: 1, name: "Home", item: `${config.public.siteUrl}/` },
              { "@type": "ListItem", position: 2, name: "Layanan", item: `${config.public.siteUrl}/services` },
              { "@type": "ListItem", position: 3, name: pageData.value?.breadcrumb || slug.value, item: canonicalUrl.value },
            ],
          },
          {
            "@type": "AccountingService",
            name: `AP Consulting — ${pageData.value?.h1 || slug.value}`,
            description: pageData.value?.excerpt,
            url: canonicalUrl.value,
            telephone: "+6285754172217",
            email: "contact@apconsulting.id",
            address: {
              "@type": "PostalAddress",
              streetAddress: "SUN Plaza, Jl. Meruya Ilir Raya No. 20, RT.1/RW.5, Meruya Utara, Kec. Kembangan",
              addressLocality: "Jakarta Barat",
              addressRegion: "DKI Jakarta",
              postalCode: "11620",
              addressCountry: "ID",
            },
            priceRange: "$$",
          },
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
