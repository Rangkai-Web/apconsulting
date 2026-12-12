import { beforeAll, describe, expect, it, vi } from "vitest";

const navigateToMock = vi.fn((destination: string, options?: { redirectCode?: number; external?: boolean }) => ({
  destination,
  options,
}));

(globalThis as any).defineNuxtRouteMiddleware = (fn: any) => fn;
(globalThis as any).navigateTo = navigateToMock;

describe("Legacy 301 Redirects Middleware", () => {
  let middleware: any;

  beforeAll(async () => {
    const mod = await import("../app/middleware/legacy-redirects.global");
    middleware = mod.default;
  });

  const redirect = (path: string) => middleware({ path } as any, {} as any);
  const to = (destination: string) => ({
    destination,
    options: { redirectCode: 301, external: false },
  });

  it("serves the old-site URLs without redirect", () => {
    for (const path of [
      "/",
      "/about",
      "/contact",
      "/service",
      "/article",
      "/article/detail/usaha-baru-buka-harus-langsung-bayar-pajak",
      // old-site articles that still exist must stay on their own URL
      "/article/detail/mengatasi-pajak-dengan-mudah-konsultan-pajak-spt-tahunan-di-jakarta-siap-membantu",
      "/article/detail/spt-tahunan-tanpa-stres-dengan-layanan-konsultan-pajak-profesional-di-serpong",
      "/article/detail/jasa-konsultan-pajak-di-jakarta",
      "/article/detail/ragam-layanan-pajak-dari-konsultan-pajak",
      "/coretax-itu-apa",
    ]) {
      expect(redirect(path)).toBeUndefined();
    }
  });

  it("redirects the interim new-UI URLs back to the old-site URLs", () => {
    expect(redirect("/services")).toEqual(to("/service"));
    expect(redirect("/insight")).toEqual(to("/article"));
    expect(redirect("/insights/")).toEqual(to("/article"));
    expect(redirect("/insight/coretax-itu-apa")).toEqual(to("/article/detail/coretax-itu-apa"));
    expect(redirect("/insigth/coretax-itu-apa")).toEqual(to("/article/detail/coretax-itu-apa"));
  });

  it("redirects /english and /indonesian to /", () => {
    expect(redirect("/english")).toEqual(to("/"));
    expect(redirect("/indonesian/")).toEqual(to("/"));
  });

  it("normalises letter case and doubled dashes in old article URLs", () => {
    expect(redirect("/article/detail/Usaha-Baru-Buka-Harus-Langsung-Bayar-Pajak")).toEqual(
      to("/article/detail/usaha-baru-buka-harus-langsung-bayar-pajak")
    );
    expect(redirect("/article/detail/Syarat-dan-Cara-membuat-NPWP-bagi-Orang-Pribadi")).toEqual(
      to("/article/detail/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi")
    );
    expect(redirect("/article/detail/Investasi-Trading-Saham--Yuk-Pahami-Dulu-Perpajakkannya-Juga")).toEqual(
      to("/article/detail/investasi-trading-saham-yuk-pahami-dulu-perpajakkannya-juga")
    );
    expect(redirect("/SERVICE/")).toEqual(to("/service"));
    // Unknown slugs keep their URL shape; the article page then returns a real 404
    expect(redirect("/Article/Detail/UNKNOWN-SLUG-123/")).toEqual(to("/article/detail/unknown-slug-123"));
  });

  it("redirects old typo article URLs to the real article", () => {
    expect(redirect("/article/detail/Syarat-danCara-membuat-NPWPbagi-Orang-Pribadi")).toEqual(
      to("/article/detail/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi")
    );
  });

  it("redirects duplicate article slugs to the canonical article in one hop", () => {
    expect(redirect("/article/detail/padankan-nik-npwp")).toEqual(
      to("/article/detail/padankan-nik-dan-npwp-sebelum-akhir-tahun-2023")
    );
    expect(redirect("/insight/new-business-do-you-need-to-pay-tax-right-away")).toEqual(
      to("/article/detail/usaha-baru-buka-harus-langsung-bayar-pajak")
    );
    expect(redirect("/padankan-nik-npwp")).toEqual(
      to("/article/detail/padankan-nik-dan-npwp-sebelum-akhir-tahun-2023")
    );
    expect(redirect("/insight/konsultan-pajak-spt-tahunan")).toEqual(
      to("/article/detail/konsultan-pajak-spt-tahunan-tangerang-jadi-solusi-pintar-untuk-pajak-anda")
    );
  });
});
