/**
 * Extracts FAQ items from Lexical rich text body (BlocksFeature faq blocks).
 * Returns items for FAQ schema only when present.
 */
function getLocalizedText(
  value: unknown,
  locale?: string
): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value !== "object" || value === null) return "";
  const obj = value as Record<string, string>;
  return (locale && obj[locale]) || obj["en"] || Object.values(obj)[0] || "";
}

function walkLexical(
  node: unknown,
  locale: string,
  faqs: Array<{ question: string; answer: string }>
): void {
  if (!node || typeof node !== "object") return;

  const n = node as Record<string, unknown>;
  const type = n.type;
  const blockType = n.blockType;

  if (type === "block" && blockType === "faq") {
    const fields = n.fields as { items?: Array<{ question?: unknown; answer?: unknown }> } | undefined;
    const items = fields?.items ?? [];
    for (const item of items) {
      const q = getLocalizedText(item.question, locale);
      const a = getLocalizedText(item.answer, locale);
      if (q && a) {
        faqs.push({ question: q, answer: a });
      }
    }
    return;
  }

  const children = n.children;
  if (Array.isArray(children)) {
    for (const child of children) {
      walkLexical(child, locale, faqs);
    }
  }
}

export function extractFAQFromLexical(
  body: unknown,
  locale: string
): Array<{ question: string; answer: string }> {
  const faqs: Array<{ question: string; answer: string }> = [];
  if (!body || typeof body !== "object") return faqs;

  const root = (body as { root?: unknown }).root;
  if (root) {
    walkLexical(root, locale, faqs);
  }
  return faqs;
}

export function buildFAQPageSchema(
  faqs: Array<{ question: string; answer: string }>,
  pageUrl?: string
): object | null {
  if (!faqs.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pageUrl && { url: pageUrl }),
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

/** Section titles that mark a post's FAQ (compared without case, spacing or trailing punctuation). */
const FAQ_HEADINGS = new Set(
  ["سوالات متداول", "Frequently Asked Questions", "FAQ", "FAQs", "الأسئلة الشائعة"].map(normalizeHeading)
);

function normalizeHeading(text: string): string {
  return text
    .replace(/[‌‏‎]/g, " ")
    .replace(/[:：?؟.!]+$/u, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Plain text of a Lexical node: text leaves joined, line breaks as spaces, blocks separated by spaces. */
function lexicalText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as Record<string, unknown>;
  if (typeof n.text === "string") return n.text;
  if (n.type === "linebreak" || n.type === "tab") return " ";
  if (!Array.isArray(n.children)) return "";
  const inline = n.type === "paragraph" || n.type === "heading" || n.type === "link" || n.type === "autolink";
  return n.children.map(lexicalText).join(inline ? "" : " ");
}

function clean(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/**
 * FAQ written as plain headings in a post body: an h2 titled "FAQ" (or its Persian/Arabic
 * equivalent), then each h3 is a question and the blocks under it, up to the next h3 or h2,
 * are its answer. Returns [] when the body has no such section.
 */
export function extractFaqFromHeadings(body: unknown): Array<{ question: string; answer: string }> {
  const root = body && typeof body === "object" ? (body as { root?: { children?: unknown } }).root : undefined;
  const blocks = Array.isArray(root?.children) ? (root.children as Record<string, unknown>[]) : [];
  const faqs: Array<{ question: string; answer: string }> = [];

  let inFaq = false;
  let current: { question: string; answer: string[] } | null = null;
  const flush = () => {
    if (current) {
      const answer = clean(current.answer.join(" "));
      if (current.question && answer) faqs.push({ question: current.question, answer });
    }
    current = null;
  };

  for (const block of blocks) {
    if (!block || typeof block !== "object") continue;
    const isHeading = block.type === "heading";
    const tag = isHeading ? block.tag : undefined;

    if (tag === "h1" || tag === "h2") {
      flush();
      // Only the first FAQ section is read; a later h2 ends it.
      if (inFaq) break;
      inFaq = FAQ_HEADINGS.has(normalizeHeading(lexicalText(block)));
      continue;
    }
    if (!inFaq) continue;

    if (tag === "h3") {
      flush();
      current = { question: clean(lexicalText(block)), answer: [] };
      continue;
    }
    if (current) (current as { answer: string[] }).answer.push(lexicalText(block));
  }
  flush();
  return faqs;
}
