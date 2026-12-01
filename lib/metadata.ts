import type { Metadata } from "next"
import type { Locale } from "@/lib/i18n"
import { SITE_LAST_MODIFIED, SITE_URL } from "@/lib/seo-schema"
import { localeHref, stripLocale } from "@/lib/locale-path"

/** 1200x630 share card; the square logo lives at /lastaar-logo.png. */
export const DEFAULT_OG_IMAGE = "/og-default.png"

/** Sync copy for early <head> metadata (avoids streaming description after body). */
const SITE_SEO: Record<
  Locale,
  { brand: string; description: string; ogLocale: string }
> = {
  en: {
    brand: "Lastaar",
    description:
      "Lastaar combines branding, UX, and modern engineering to launch high-performing websites and web apps for ambitious brands.",
    ogLocale: "en_US",
  },
  fa: {
    brand: "لستار",
    description:
      "لستار با ترکیب برندینگ، تجربه کاربری و مهندسی مدرن، وب‌سایت‌ و وب‌اپ‌های سریع و نتیجه‌محور برای برندهای بلندپرواز می‌سازد.",
    ogLocale: "fa_IR",
  },
  ar: {
    brand: "لستار",
    description:
      "تجمع لستار بين الهوية البصرية وتجربة المستخدم والهندسة الحديثة لإطلاق مواقع وتطبيقات ويب عالية الأداء للعلامات الطموحة.",
    ogLocale: "ar_SA",
  },
}

/** Keyword-first homepage titles. Brand stays at the end, under a typical SERP width. */
const HOME_TITLES: Record<Locale, string> = {
  en: "Web Design, Development, SEO & Ads | Lastaar",
  fa: "طراحی سایت، توسعه وب، سئو و تبلیغات | لستار",
  ar: "تصميم مواقع، تطوير ويب، SEO وإعلانات | لستار",
}

/** Page topic only. `formatSeoTitle` adds the brand once. */
const PAGE_TOPICS: Record<string, Record<Locale, string>> = {
  about: {
    en: "About Us",
    fa: "درباره ما",
    ar: "من نحن",
  },
  services: {
    en: "Web Design & Development Services",
    fa: "خدمات طراحی سایت و توسعه وب",
    ar: "خدمات تصميم وتطوير المواقع",
  },
  "web-development": {
    en: "Web Development Services",
    fa: "خدمات توسعه وب‌سایت و وب‌اپ",
    ar: "خدمات تطوير الويب",
  },
  design: {
    en: "UI/UX and Brand Design",
    fa: "طراحی UI/UX و هویت بصری",
    ar: "تصميم UI/UX والهوية البصرية",
  },
  "seo-aeo-geo": {
    en: "SEO, AEO and GEO Services",
    fa: "خدمات سئو، AEO و GEO",
    ar: "خدمات SEO و AEO و GEO",
  },
  "ad-campaigns": {
    en: "Google and Meta Ad Campaigns",
    fa: "کمپین تبلیغاتی گوگل و متا",
    ar: "حملات إعلانية في جوجل وميتا",
  },
  portfolio: {
    en: "Web Design Portfolio",
    fa: "نمونه کارهای طراحی سایت",
    ar: "أعمال تصميم المواقع",
  },
  blog: {
    en: "Web Design and SEO Blog",
    fa: "بلاگ طراحی سایت و سئو",
    ar: "مدونة تصميم المواقع",
  },
  contact: {
    en: "Contact Us",
    fa: "تماس با ما",
    ar: "اتصل بنا",
  },
  terms: {
    en: "Terms and Conditions",
    fa: "شرایط و قوانین",
    ar: "الشروط والأحكام",
  },
  dataProtection: {
    en: "Data Protection Policy",
    fa: "سیاست حفاظت از داده‌ها",
    ar: "سياسة حماية البيانات",
  },
  notFound: {
    en: "Page Not Found",
    fa: "صفحه پیدا نشد",
    ar: "الصفحة غير موجودة",
  },
}

/** Cut at a word boundary without an ellipsis (a "…" in a SERP title reads as broken). */
function clipWords(text: string, max: number) {
  if (text.length <= max) return text
  const sliced = text.slice(0, max + 1)
  const lastSpace = sliced.lastIndexOf(" ")
  let out = (lastSpace > max * 0.5 ? sliced.slice(0, lastSpace) : text.slice(0, max)).replace(/[\s,;:–—-]+$/, "")
  // Don't end on a dangling connector ("…getting to know the").
  const dangling = /\s+(the|a|an|to|of|and|or|for|with|in|on|at|by|from|its|your|our|و|از|به|با|در|که|في|من|على|إلى|و)$/i
  while (dangling.test(out)) out = out.replace(dangling, "")
  return out
}

/**
 * `Topic | Brand`, keyword first, brand once at the end. When the topic is too long for
 * the brand to fit, the brand is dropped rather than cutting the topic mid-phrase.
 */
export function formatSeoTitle(label: string, locale: Locale) {
  const site = SITE_SEO[locale] ?? SITE_SEO.en
  const suffix = ` | ${site.brand}`
  const name = label
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\s*\|\s*(Lastaar|لستار)\s*$/i, "")
    .replace(/(\.{3}|…)$/, "")
    .trim()
  const max = locale === "en" ? 60 : 55
  if (name.length + suffix.length <= max) return `${name}${suffix}`
  return clipWords(name, max)
}

/**
 * Meta description: no trailing "…" from auto-excerpts, no repeated title at the start,
 * cut at a sentence or word boundary around 155 characters.
 */
export function cleanDescription(text: string, title?: string, max = 158) {
  let out = text.replace(/\s+/g, " ").trim().replace(/\s*(\.{2,}|…)$/, "")
  if (title) {
    const bareTitle = title.replace(/\s*\|.*$/, "").trim()
    if (bareTitle.length > 12 && out.toLowerCase().startsWith(bareTitle.toLowerCase())) {
      const rest = out.slice(bareTitle.length).replace(/^[\s.:;،؛!?-]+/, "")
      if (rest.length > 50) out = rest
    }
  }
  if (out.length <= max) return out
  const cut = out.slice(0, max)
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("。"), cut.lastIndexOf("؟ "), cut.lastIndexOf("! "))
  if (sentenceEnd > max * 0.55) return cut.slice(0, sentenceEnd + 1)
  return `${clipWords(out, max - 1)}.`
}

export function getPageTopic(page: keyof typeof PAGE_TOPICS, locale: Locale) {
  return PAGE_TOPICS[page][locale]
}

export function getHomeTitle(locale: Locale) {
  return HOME_TITLES[locale] ?? HOME_TITLES.en
}

export function getSiteDescription(locale: Locale) {
  return (SITE_SEO[locale] ?? SITE_SEO.en).description
}

type PageMetadataInput = {
  locale: Locale
  title: string
  description: string
  path?: string
  image?: string
  type?: "website" | "article"
  /** Per-locale paths when slugs differ between languages (blog posts). Missing locales are omitted. */
  alternatePaths?: Partial<Record<Locale, string>>
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  /** Page-specific keywords (e.g. a post's SEO keywords). Falls back to the site defaults. */
  keywords?: string[]
}

/** "a, b،c" -> ["a", "b", "c"]: a comma-separated keywords field (Latin or Arabic comma), deduplicated. */
export function parseKeywords(value: unknown): string[] {
  if (typeof value !== "string") return []
  return [...new Set(value.split(/[,،]/).map((k) => k.trim()).filter(Boolean))]
}

function absoluteUrl(path = "") {
  if (!path) return SITE_URL
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

/** Ensure paths are locale-prefixed: `/about` + `fa` → `/fa/about`. */
/**
 * Public path for a page: `/about` + `fa` -> `/fa/about`, `/about` + `en` -> `/about`.
 * English is served at the root (see lib/locale-path.ts); any locale prefix in `path` is replaced.
 */
export function localizedPath(locale: Locale, path = "") {
  const cleaned = path.trim()
  const withSlash = !cleaned ? "/" : cleaned.startsWith("/") ? cleaned : `/${cleaned}`
  const bare = stripLocale(withSlash).replace(/(.)\/$/, "$1")
  return localeHref(locale, bare)
}

function languageAlternates(path: string, overrides?: Partial<Record<Locale, string>>) {
  if (overrides) {
    const languages: Record<string, string> = {}
    for (const loc of ["en", "fa", "ar"] as const) {
      const p = overrides[loc]
      if (p) languages[loc] = absoluteUrl(localizedPath(loc, p))
    }
    // x-default only makes sense when there is more than one language version.
    if (Object.keys(languages).length > 1) {
      const fallback = languages.en ?? Object.values(languages)[0]
      languages["x-default"] = fallback
    }
    return languages
  }
  const bare = stripLocale(path)
  return {
    en: absoluteUrl(localeHref("en", bare)),
    fa: absoluteUrl(localeHref("fa", bare)),
    ar: absoluteUrl(localeHref("ar", bare)),
    "x-default": absoluteUrl(localeHref("en", bare)),
  }
}

/** Site-wide defaults — sync so meta description is in the initial HTML head. */
export function getSiteMetadata(locale: Locale = "en"): Metadata {
  const site = SITE_SEO[locale] ?? SITE_SEO.en
  const title = HOME_TITLES[locale] ?? HOME_TITLES.en
  const imageUrl = absoluteUrl(DEFAULT_OG_IMAGE)
  const homePath = localeHref(locale)
  const homeUrl = absoluteUrl(homePath)

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${site.brand}`,
    },
    description: site.description,
    applicationName: site.brand,
    authors: [{ name: site.brand, url: SITE_URL }],
    creator: site.brand,
    publisher: site.brand,
    keywords: [
      "web design",
      "web development",
      "UX",
      "branding",
      "Lastaar",
      "digital agency",
    ],
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: homeUrl,
      languages: languageAlternates(homePath),
    },
    openGraph: {
      type: "website",
      locale: site.ogLocale,
      url: homeUrl,
      siteName: site.brand,
      title,
      description: site.description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: site.brand,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.description,
      images: [imageUrl],
    },
  }
}

/** Build metadata for a specific page, extending site defaults. */
export function buildPageMetadata({
  locale,
  title,
  description,
  path = "",
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  alternatePaths,
  keywords,
}: PageMetadataInput): Metadata {
  const site = getSiteMetadata(locale)
  const seo = SITE_SEO[locale] ?? SITE_SEO.en
  const titleText = formatSeoTitle(title, locale)
  const localized = localizedPath(locale, path)
  const url = absoluteUrl(localized)
  const imageUrl = absoluteUrl(image || DEFAULT_OG_IMAGE)
  const freshness = modifiedTime || publishedTime || SITE_LAST_MODIFIED

  return {
    ...site,
    title: { absolute: titleText },
    description: cleanDescription(description, titleText),
    ...(authors?.length ? { authors: authors.map((name) => ({ name })) } : null),
    ...(keywords?.length ? { keywords } : null),
    alternates: {
      canonical: url,
      languages: languageAlternates(localized, alternatePaths),
    },
    openGraph: {
      ...site.openGraph,
      type,
      url,
      title: titleText,
      description: cleanDescription(description, titleText),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: freshness,
            authors: authors || [seo.brand],
            tags,
          }
        : null),
    } as Metadata["openGraph"],
    twitter: {
      ...site.twitter,
      title: titleText,
      description: cleanDescription(description, titleText),
      images: [imageUrl],
    },
    other: {
      ...(typeof site.other === "object" && site.other ? site.other : {}),
      "last-modified": freshness,
      "og:updated_time": freshness,
    },
  }
}
