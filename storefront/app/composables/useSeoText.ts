function decodeHtmlEntities(text: string): string {
  if (typeof document !== "undefined") {
    const el = document.createElement("textarea");
    el.innerHTML = text;
    return el.value;
  }
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'");
}

// JSON.stringify output can contain "</script>", or the line/paragraph
// separator code points (0x2028/0x2029) that break JS string literals in
// some engines - unsafe to drop straight into a <script> tag's innerHTML.
const LINE_SEPARATOR = String.fromCharCode(0x2028);
const PARAGRAPH_SEPARATOR = String.fromCharCode(0x2029);

function unwrapRefs(val: unknown): unknown {
  if (val && typeof val === "object") {
    // If it's a Vue ref / computed ref
    if ("value" in val && (val as any).__v_isRef) {
      return unwrapRefs((val as any).value);
    }
    if (Array.isArray(val)) {
      return val.map(unwrapRefs);
    }
  }
  return val;
}

function toSafeJsonLd(value: unknown): string {
  try {
    const serialized = JSON.stringify(unwrapRefs(value), (_key, val) => {
      if (val && typeof val === "object" && "value" in val && (val.__v_isRef || val._isRef)) {
        return val.value;
      }
      return val;
    });

    return serialized
      .split("<").join("\\u003c")
      .split(">").join("\\u003e")
      .split("&").join("\\u0026")
      .split(LINE_SEPARATOR).join("\\u2028")
      .split(PARAGRAPH_SEPARATOR).join("\\u2029");
  } catch (error) {
    console.error("[toSafeJsonLd] Failed to serialize JSON-LD:", error);
    return "{}";
  }
}

export function useSeoText() {
  function toPlainText(html: string, maxLength = 155): string {
    const stripped = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const text = decodeHtmlEntities(stripped);

    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength - 1).trimEnd()}…`;
  }

  return { toPlainText, toSafeJsonLd };
}
