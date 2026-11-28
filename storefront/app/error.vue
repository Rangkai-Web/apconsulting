<template>
  <main class="min-h-screen bg-[#F4F9FE] text-[#092F50] flex flex-col justify-between antialiased selection:bg-[#0869B2] selection:text-white">
    <!-- Clean Minimalist Brand Header -->
    <header class="w-full bg-white border-b border-[#DCE8F5] py-4 sm:py-5">
      <div class="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="/" class="flex items-center gap-3" @click.prevent="handleGoHome">
          <img
            src="/images/redesign/logo.webp"
            alt="AP Consulting Logo"
            class="h-9 sm:h-10 w-auto object-contain"
          />
        </a>
        <a
          href="/contact"
          class="text-xs sm:text-sm font-semibold text-[#0869B2] hover:text-[#06477D] transition-colors"
          @click.prevent="handleGoContact"
        >
          Hubungi Kami →
        </a>
      </div>
    </header>

    <!-- Error Card Body -->
    <div class="flex-1 flex items-center justify-center px-5 py-16 sm:py-24">
      <div class="w-full max-w-[640px] text-center bg-white border border-[#DCE8F5] rounded-[2px] p-8 sm:p-12 shadow-sm">
        <!-- Status Code Badge -->
        <span class="inline-block px-3.5 py-1 text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase text-[#0869B2] bg-[#EBF4FA] border border-[#CFE4F7] rounded-[2px] mb-4">
          {{ is404 ? 'Kode Status 404' : `Kode Status ${statusCode}` }}
        </span>

        <h1 class="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#092F50] leading-[1.18] mb-4">
          {{ is404 ? 'Halaman Tidak Ditemukan' : 'Terjadi Kesalahan' }}
        </h1>

        <p class="text-[15px] sm:text-[16px] leading-[1.65] text-[#52687B] max-w-[500px] mx-auto mb-8">
          {{ is404
            ? 'Maaf, halaman yang Anda cari mungkin telah dipindahkan, diubah URL-nya, atau tidak tersedia lagi.'
            : 'Maaf, server kami mengalami kendala sementara saat memproses permintaan Anda. Silakan coba kembali.'
          }}
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0869B2] hover:bg-[#075997] text-white text-[14px] font-bold rounded-[2px] transition-colors shadow-xs cursor-pointer"
            @click="handleGoHome"
          >
            <span>← Kembali ke Beranda</span>
          </button>
          <button
            type="button"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#F4F9FE] text-[#092F50] border border-[#DCE8F5] text-[14px] font-semibold rounded-[2px] transition-colors cursor-pointer"
            @click="handleGoServices"
          >
            <span>Jelajahi Layanan Kami</span>
          </button>
        </div>

        <!-- Help Notice -->
        <p class="mt-8 pt-6 border-t border-[#F0F6FC] text-xs text-[#728FA9]">
          Membutuhkan konsultasi pajak atau akuntansi?
          <a
            href="/contact"
            class="font-semibold text-[#0869B2] hover:underline ml-1"
            @click.prevent="handleGoContact"
          >
            Konsultasikan dengan tim ahli kami
          </a>
        </p>
      </div>
    </div>

    <!-- Minimal Footer -->
    <footer class="w-full bg-white border-t border-[#DCE8F5] py-4 text-center text-xs text-[#728FA9]">
      <p>&copy; {{ new Date().getFullYear() }} AP Consulting. Seluruh hak cipta dilindungi undang-undang.</p>
    </footer>
  </main>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
  error: NuxtError;
}>();

const statusCode = computed(() => Number(props.error?.statusCode) || 404);
const is404 = computed(() => statusCode.value === 404);

const pageTitle = computed(() =>
  is404.value
    ? "404 — Halaman Tidak Ditemukan | AP Consulting"
    : `${statusCode.value} — Terjadi Kesalahan | AP Consulting`
);

useHead({
  title: pageTitle.value,
  meta: [
    { name: "robots", content: "noindex, nofollow" },
    { name: "description", content: "Halaman tidak ditemukan di AP Consulting." },
  ],
});

const handleGoHome = () => clearError({ redirect: "/" });
const handleGoServices = () => clearError({ redirect: "/services" });
const handleGoContact = () => clearError({ redirect: "/contact" });
</script>
