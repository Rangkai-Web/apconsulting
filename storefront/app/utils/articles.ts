export const DUPLICATE_ARTICLE_REDIRECTS: Record<string, string> = {
  "new-business-do-you-need-to-pay-tax-right-away":
    "usaha-baru-buka-harus-langsung-bayar-pajak",
  "padankan-nik-npwp":
    "padankan-nik-dan-npwp-sebelum-akhir-tahun-2023",
  "konsultan-pajak-spt-tahunan":
    "konsultan-pajak-spt-tahunan-tangerang-jadi-solusi-pintar-untuk-pajak-anda",
  "hal--hal-penting-yang-mungkin-belum-anda-ketahui-tentang-konsultan-pajak":
    "hal-hal-penting-yang-mungkin-belum-anda-ketahui-tentang-konsultan-pajak",
  "konsultan-pajak-pribadi-perlukah--apa-manfaatnya-untuk-anda":
    "konsultan-pajak-pribadi-perlukah-apa-manfaatnya-untuk-anda",
  "investasi--trading-saham--yuk-pahami-dulu-perpajakkannya-juga":
    "investasi-trading-saham-yuk-pahami-dulu-perpajakkannya-juga",
  "kelebihan-akan-kelebihan-akan-konsultan-pajak-terdaftar-yang-anda-pilihkonsultan-pajak-terdaftar-yang-anda-pilih":
    "kelebihan-akan-konsultan-pajak-terdaftar-yang-anda-pilih",
};

export const EXCLUDED_ARTICLE_SLUGS = new Set(
  Object.keys(DUPLICATE_ARTICLE_REDIRECTS)
);

export function filterPublicArticles<
  T extends { slug?: string | null; slug_id?: string | null },
>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const slug = (item.slug || item.slug_id || "").trim().toLowerCase();
    if (!slug || EXCLUDED_ARTICLE_SLUGS.has(slug) || seen.has(slug)) {
      return false;
    }
    seen.add(slug);
    return true;
  });
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export interface ExtractedFaq {
  question: string;
  answer: string;
}

export function extractFaqsFromHtml(html?: string | null): ExtractedFaq[] {
  if (!html) return [];

  // Prefer section scoped between an FAQ <h2> heading and the next <h2> (or end)
  const faqBlockMatch =
    html.match(/<h2[^>]*>[\s\S]*?FAQ[\s\S]*?<\/h2>([\s\S]*?)(?=<h2\b|$)/i) ||
    html.match(/<div[^>]*class="[^"]*faq-section[^"]*"[^>]*>([\s\S]*?)(?=<h2\b|$)/i);

  const scope = faqBlockMatch ? faqBlockMatch[1] || faqBlockMatch[0] : "";
  if (!scope) return [];

  const faqs: ExtractedFaq[] = [];
  const pairRegex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match: RegExpExecArray | null;
  while ((match = pairRegex.exec(scope)) !== null) {
    const question = stripTags(match[1] || "");
    const answer = stripTags(match[2] || "");
    if (question && answer) {
      faqs.push({ question, answer });
    }
  }
  return faqs;
}
