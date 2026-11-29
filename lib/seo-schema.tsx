import type { Locale } from "@/lib/i18n"
import { localePrefix } from "@/lib/locale-path"

export const SITE_URL = "https://lastaar.com"
export const SITE_BRAND = "Lastaar"
/** Used for sitemap / JSON-LD freshness when a page has no CMS updatedAt. */
export const SITE_LAST_MODIFIED = "2026-10-05T12:00:00.000Z"

const ORG_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
} as const

export function buildOrganizationSchema(locale: Locale) {
  const names: Record<Locale, string> = {
    en: "Lastaar",
    fa: "لستار",
    ar: "لستار",
  }
  const descriptions: Record<Locale, string> = {
    en: "Lastaar combines branding, UX, and modern engineering to launch high-performing websites and web apps for ambitious brands.",
    fa: "لستار با ترکیب برندینگ، تجربه کاربری و مهندسی مدرن، وب‌سایت‌ و وب‌اپ‌های سریع و نتیجه‌محور برای برندهای بلندپرواز می‌سازد.",
    ar: "تجمع لستار بين الهوية البصرية وتجربة المستخدم والهندسة الحديثة لإطلاق مواقع وتطبيقات ويب عالية الأداء للعلامات الطموحة.",
  }

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_IDS.organization,
    name: names[locale] ?? names.en,
    alternateName: locale === "en" ? ["لستار", "Lastaar Agency"] : ["Lastaar", "Lastaar Agency"],
    url: SITE_URL,
    logo: `${SITE_URL}/Nextaar.png`,
    image: `${SITE_URL}/Nextaar.png`,
    description: descriptions[locale] ?? descriptions.en,
    email: "info@lastaar.com",
    telephone: ["+98-21-22954114", "+98-919-9274196"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 50, Mousavi, Heravi",
      addressLocality: "Tehran",
      addressCountry: "IR",
    },
    sameAs: [
      "https://www.linkedin.com/company/lastaar",
      "https://www.instagram.com/lastaar",
    ],
    dateModified: SITE_LAST_MODIFIED,
  }
}

export function buildWebSiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ORG_IDS.website,
    url: `${SITE_URL}${localePrefix(locale)}`,
    name: SITE_BRAND,
    inLanguage: locale === "fa" ? "fa-IR" : locale === "ar" ? "ar-SA" : "en-US",
    publisher: { "@id": ORG_IDS.organization },
    dateModified: SITE_LAST_MODIFIED,
  }
}

export function buildWebPageSchema({
  locale,
  path,
  title,
  description,
  dateModified = SITE_LAST_MODIFIED,
}: {
  locale: Locale
  path: string
  title: string
  description: string
  dateModified?: string
}) {
  const url = path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale === "fa" ? "fa-IR" : locale === "ar" ? "ar-SA" : "en-US",
    isPartOf: { "@id": ORG_IDS.website },
    about: { "@id": ORG_IDS.organization },
    dateModified,
  }
}

function absolute(path: string) {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

function inLanguage(locale: Locale) {
  return locale === "fa" ? "fa-IR" : locale === "ar" ? "ar-SA" : "en-US"
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  }
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

export type ServiceSchemaOffer = {
  name: string
  description: string
  /** Omitted for custom-quote plans. */
  price?: number
  /** Set for recurring plans. */
  unitText?: string
}

export function buildServiceSchema({
  locale,
  path,
  name,
  description,
  serviceType,
  offers,
}: {
  locale: Locale
  path: string
  name: string
  description: string
  serviceType: string
  offers: ServiceSchemaOffer[]
}) {
  const url = absolute(path)
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType,
    url,
    inLanguage: inLanguage(locale),
    provider: { "@id": ORG_IDS.organization },
    areaServed: ["Worldwide", "IR", "AE", "SA"],
    availableLanguage: ["en", "fa", "ar"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        description: offer.description,
        url: `${url}#pricing`,
        ...(offer.price != null
          ? {
              priceSpecification: {
                "@type": offer.unitText ? "UnitPriceSpecification" : "PriceSpecification",
                price: offer.price,
                priceCurrency: "USD",
                ...(offer.unitText ? { unitText: offer.unitText } : {}),
              },
            }
          : {}),
      })),
    },
  }
}

export function buildItemListSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absolute(item.path),
    })),
  }
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
