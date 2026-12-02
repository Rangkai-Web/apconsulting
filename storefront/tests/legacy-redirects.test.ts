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

  it("redirects /service to /services with 301", () => {
    const res = middleware({ path: "/service" } as any, {} as any);
    expect(res).toEqual({
      destination: "/services",
      options: { redirectCode: 301, external: false },
    });
  });

  it("redirects /article to /insight with 301", () => {
    const res = middleware({ path: "/article" } as any, {} as any);
    expect(res).toEqual({
      destination: "/insight",
      options: { redirectCode: 301, external: false },
    });
  });

  it("redirects /english and /indonesian to / with 301", () => {
    const resEn = middleware({ path: "/english" } as any, {} as any);
    expect(resEn).toEqual({
      destination: "/",
      options: { redirectCode: 301, external: false },
    });

    const resId = middleware({ path: "/indonesian/" } as any, {} as any);
    expect(resId).toEqual({
      destination: "/",
      options: { redirectCode: 301, external: false },
    });
  });

  it("redirects specific legacy article URLs to appropriate landing or insight with 301", () => {
    // Row 15
    expect(
      middleware(
        { path: "/article/detail/Usaha-Baru-Buka-Harus-Langsung-Bayar-Pajak" } as any,
        {} as any
      )
    ).toEqual({
      destination: "/insight/usaha-baru-buka-harus-langsung-bayar-pajak",
      options: { redirectCode: 301, external: false },
    });

    // Row 18 -> /konsultan-pajak-jakarta-barat
    expect(
      middleware(
        {
          path: "/article/detail/Mengatasi-Pajak-dengan-Mudah-Konsultan-Pajak-SPT-Tahunan-di-Jakarta-Siap-Membantu",
        } as any,
        {} as any
      )
    ).toEqual({
      destination: "/konsultan-pajak-jakarta-barat",
      options: { redirectCode: 301, external: false },
    });

    // Row 19 -> /jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan
    expect(
      middleware(
        {
          path: "/article/detail/SPT-Tahunan-Tanpa-Stres-Dengan-Layanan-Konsultan-Pajak-Profesional-di-Serpong",
        } as any,
        {} as any
      )
    ).toEqual({
      destination: "/jasa-konsultan-pajak-di-bsd-serpong-tangerang-selatan",
      options: { redirectCode: 301, external: false },
    });

    // Row 24 -> /services
    expect(
      middleware(
        { path: "/article/detail/Ragam-Layanan-Pajak-Dari-Konsultan-Pajak" } as any,
        {} as any
      )
    ).toEqual({
      destination: "/services",
      options: { redirectCode: 301, external: false },
    });

    // Row 25
    expect(
      middleware(
        { path: "/article/detail/Syarat-dan-Cara-membuat-NPWP-bagi-Orang-Pribadi" } as any,
        {} as any
      )
    ).toEqual({
      destination: "/insight/syarat-dan-cara-membuat-npwp-bagi-orang-pribadi",
      options: { redirectCode: 301, external: false },
    });
  });

  it("handles case-insensitivity and trailing slashes gracefully", () => {
    const res = middleware({ path: "/SERVICE/" } as any, {} as any);
    expect(res).toEqual({
      destination: "/services",
      options: { redirectCode: 301, external: false },
    });

    // Unknown legacy slugs map to /insight/<slug>; the article page then returns a real 404
    const resArticle = middleware({ path: "/Article/Detail/UNKNOWN-SLUG-123/" } as any, {} as any);
    expect(resArticle).toEqual({
      destination: "/insight/unknown-slug-123",
      options: { redirectCode: 301, external: false },
    });
  });

  it("does not redirect valid new paths like /about, /services, /contact, /", () => {
    expect(middleware({ path: "/" } as any, {} as any)).toBeUndefined();
    expect(middleware({ path: "/about" } as any, {} as any)).toBeUndefined();
    expect(middleware({ path: "/services" } as any, {} as any)).toBeUndefined();
    expect(middleware({ path: "/contact" } as any, {} as any)).toBeUndefined();
    expect(middleware({ path: "/insight" } as any, {} as any)).toBeUndefined();
  });

  it("redirects duplicate insight article slugs to canonical /insight URLs with 301", () => {
    expect(
      middleware({ path: "/insight/padankan-nik-npwp" } as any, {} as any)
    ).toEqual({
      destination: "/insight/padankan-nik-dan-npwp-sebelum-akhir-tahun-2023",
      options: { redirectCode: 301, external: false },
    });

    expect(
      middleware({ path: "/insight/konsultan-pajak-spt-tahunan" } as any, {} as any)
    ).toEqual({
      destination:
        "/insight/konsultan-pajak-spt-tahunan-tangerang-jadi-solusi-pintar-untuk-pajak-anda",
      options: { redirectCode: 301, external: false },
    });

    expect(
      middleware(
        { path: "/insight/new-business-do-you-need-to-pay-tax-right-away" } as any,
        {} as any
      )
    ).toEqual({
      destination: "/insight/usaha-baru-buka-harus-langsung-bayar-pajak",
      options: { redirectCode: 301, external: false },
    });
  });
});
