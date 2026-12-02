import { describe, expect, it } from "vitest";
import {
  DUPLICATE_ARTICLE_REDIRECTS,
  extractFaqsFromHtml,
  filterPublicArticles,
} from "../app/utils/articles";

describe("articles SEO helpers", () => {
  it("filters out duplicate and excluded article slugs and deduplicates remaining slugs", () => {
    const input = [
      { slug: "usaha-baru-buka-harus-langsung-bayar-pajak", title: "Usaha Baru" },
      { slug: "new-business-do-you-need-to-pay-tax-right-away", title: "Duplicate EN" },
      { slug: "padankan-nik-npwp", title: "Duplicate NIK" },
      { slug: "konsultan-pajak-spt-tahunan", title: "Duplicate SPT" },
      { slug: "padankan-nik-dan-npwp-sebelum-akhir-tahun-2023", title: "Padankan NIK" },
      { slug: "padankan-nik-dan-npwp-sebelum-akhir-tahun-2023", title: "Duplicate Same Slug" },
    ];

    const filtered = filterPublicArticles(input);
    expect(filtered.map((item) => item.slug)).toEqual([
      "usaha-baru-buka-harus-langsung-bayar-pajak",
      "padankan-nik-dan-npwp-sebelum-akhir-tahun-2023",
    ]);
  });

  it("maps duplicate article slugs to canonical targets", () => {
    expect(DUPLICATE_ARTICLE_REDIRECTS["padankan-nik-npwp"]).toBe(
      "padankan-nik-dan-npwp-sebelum-akhir-tahun-2023"
    );
    expect(DUPLICATE_ARTICLE_REDIRECTS["konsultan-pajak-spt-tahunan"]).toBe(
      "konsultan-pajak-spt-tahunan-tangerang-jadi-solusi-pintar-untuk-pajak-anda"
    );
    expect(DUPLICATE_ARTICLE_REDIRECTS["new-business-do-you-need-to-pay-tax-right-away"]).toBe(
      "usaha-baru-buka-harus-langsung-bayar-pajak"
    );
  });

  it("extracts FAQ items from HTML faq-section block", () => {
    const html = `
      <h2>Pengenalan</h2>
      <p>Intro</p>
      <h2>FAQ — Pertanyaan Seputar Jasa Tax Consultant</h2>
      <div class="faq-section space-y-4 my-6">
        <div>
          <h3 class="font-bold">Pertanyaan 1?</h3>
          <p>Jawaban 1.</p>
        </div>
        <div>
          <h3 class="font-bold">Pertanyaan 2?</h3>
          <p>Jawaban 2.</p>
        </div>
      </div>
      <h2>Penutup</h2>
    `;

    expect(extractFaqsFromHtml(html)).toEqual([
      { question: "Pertanyaan 1?", answer: "Jawaban 1." },
      { question: "Pertanyaan 2?", answer: "Jawaban 2." },
    ]);
  });
});
