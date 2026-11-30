import type { Locale } from "@/lib/i18n"
import { localePrefix } from "@/lib/locale-path"
import { SOCIAL_LINKS } from "@/lib/social-links"

export const SITE_URL = "https://lastaar.com"
export const SITE_BRAND = "Lastaar"
/** Used for sitemap / JSON-LD freshness when a page has no CMS updatedAt. */
export const FOUNDING_YEAR = 2020
export const SITE_LAST_MODIFIED = "2026-11-30T12:00:00.000Z"

const ORG_IDS = {
  organization: `${SITE_URL}/#organization`,
  logo: `${SITE_URL}/#logo`,
} as const

/** One WebSite node per language edition, so /fa and /ar never contradict the English node. */
export function websiteId(locale: Locale) {
  return `${SITE_URL}${localePrefix(locale)}/#website`
}

/** Google Business Profile (Tehran HQ), from the CID in the reviews widget link (0x652d02d8db699746). */
const GOOGLE_MAPS_CID_URL = "https://maps.google.com/?cid=7290486502200022854"

export function buildOrganizationSchema(_locale: Locale) {
  // The entity is identical on every locale; translations go in alternateName.
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_IDS.organization,
    name: SITE_BRAND,
    alternateName: ["لستار", "Lastaar Agency", "Lestar"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": ORG_IDS.logo,
      url: `${SITE_URL}/lastaar-logo.png`,
      contentUrl: `${SITE_URL}/lastaar-logo.png`,
      width: 512,
      height: 512,
      caption: SITE_BRAND,
    },
    image: { "@id": ORG_IDS.logo },
    description:
      "Lastaar is a digital agency that designs and builds websites and web apps and runs SEO, AEO/GEO and Google and Meta ad campaigns, in English, Persian and Arabic.",
    foundingDate: String(FOUNDING_YEAR),
    email: "info@lastaar.com",
    telephone: "+982122954114",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 50, Mousavi St., Heravi",
      addressLocality: "Tehran",
      addressRegion: "Tehran Province",
      addressCountry: "IR",
    },
    location: {
      "@type": "Place",
      name: "Lastaar HQ, Tehran",
      geo: { "@type": "GeoCoordinates", latitude: 35.76592, longitude: 51.47948 },
      hasMap: GOOGLE_MAPS_CID_URL,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "info@lastaar.com",
        telephone: "+989199274196",
        availableLanguage: ["en", "fa", "ar"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+982122954114",
        availableLanguage: ["en", "fa"],
      },
    ],
    knowsLanguage: ["en", "fa", "ar"],
    knowsAbout: [
      "Web development",
      "Website design",
      "UI/UX design",
      "Brand identity",
      "Search engine optimization",
      "Answer engine optimization",
      "Generative engine optimization",
      "Google Ads",
      "Meta Ads",
    ],
    areaServed: [
      { "@type": "Country", name: "Iran" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Oman" },
      { "@type": "Country", name: "Saudi Arabia" },
    ],
    sameAs: [
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.facebook,
      SOCIAL_LINKS.telegram,
      GOOGLE_MAPS_CID_URL,
    ],
  }
}

const SITE_NAMES: Record<Locale, string> = { en: "Lastaar", fa: "لستار", ar: "لستار" }

export function buildWebSiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(locale),
    url: `${SITE_URL}${localePrefix(locale)}`,
    name: SITE_NAMES[locale] ?? SITE_BRAND,
    alternateName: locale === "en" ? "لستار" : SITE_BRAND,
    inLanguage: inLanguage(locale),
    publisher: { "@id": ORG_IDS.organization },
  }
}

export function buildWebPageSchema({
  locale,
  path,
  title,
  description,
  dateModified = SITE_LAST_MODIFIED,
  type = "WebPage",
  breadcrumb,
  mainEntity,
  image,
}: {
  locale: Locale
  path: string
  title: string
  description: string
  dateModified?: string
  /** WebPage subtype, e.g. "AboutPage", "ContactPage", "CollectionPage". */
  type?: string
  /** Pass true when a BreadcrumbList with `${url}#breadcrumb` is emitted on the page. */
  breadcrumb?: boolean
  /** @id of the page's main entity (Service, BlogPosting, CreativeWork...). */
  mainEntity?: string
  image?: string
}) {
  const url = absolute(path)
  return {
    "@context": "https://schema.org",
    "@type": type === "WebPage" ? "WebPage" : ["WebPage", type],
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: inLanguage(locale),
    isPartOf: { "@id": websiteId(locale) },
    about: { "@id": ORG_IDS.organization },
    ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : {}),
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: absolute(image) } } : {}),
    dateModified,
  }
}

function absolute(path: string) {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}

function inLanguage(locale: Locale) {
  return locale === "fa" ? "fa-IR" : locale === "ar" ? "ar-SA" : "en-US"
}

/** BreadcrumbList; its @id is `${last item URL}#breadcrumb` so the WebPage can reference it. */
export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  const last = items[items.length - 1]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(last ? { "@id": `${absolute(last.path)}#breadcrumb` } : {}),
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
    mainEntityOfPage: { "@id": `${url}#webpage` },
    areaServed: [
      { "@type": "Country", name: "Iran" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Oman" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Place", name: "Worldwide" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        description: offer.description,
        url: `${url}#pricing`,
        itemOffered: { "@id": `${url}#service` },
        ...(offer.price != null
          ? {
              price: offer.price,
              priceCurrency: "USD",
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

/**
 * ItemList. With `idSuffix` (e.g. "#service") each item references the node of that @id on
 * its own page instead of a bare URL.
 */
export function buildItemListSchema(
  items: { name: string; path: string }[],
  options: { id?: string; name?: string; idSuffix?: string } = {}
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...(options.id ? { "@id": absolute(options.id) } : {}),
    ...(options.name ? { name: options.name } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absolute(item.path),
      ...(options.idSuffix ? { item: { "@id": `${absolute(item.path)}${options.idSuffix}` } } : {}),
    })),
  }
}

export function buildBlogPostingSchema({
  locale,
  path,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  keywords,
}: {
  locale: Locale
  path: string
  headline: string
  description?: string
  image?: string
  datePublished?: string
  dateModified?: string
  authorName?: string
  keywords?: string[]
}) {
  const url = absolute(path)
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    headline: headline.slice(0, 110),
    ...(description ? { description } : {}),
    ...(image ? { image: [absolute(image)] } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified || datePublished ? { dateModified: dateModified || datePublished } : {}),
    inLanguage: inLanguage(locale),
    author: authorName
      ? { "@type": "Person", name: authorName, worksFor: { "@id": ORG_IDS.organization } }
      : { "@id": ORG_IDS.organization },
    publisher: { "@id": ORG_IDS.organization },
    isPartOf: { "@id": websiteId(locale) },
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
  }
}

export function buildCreativeWorkSchema({
  locale,
  path,
  name,
  description,
  image,
  dateModified,
  genre,
}: {
  locale: Locale
  path: string
  name: string
  description?: string
  image?: string
  dateModified?: string
  genre?: string[]
}) {
  const url = absolute(path)
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    name,
    ...(description ? { description } : {}),
    ...(image ? { image: absolute(image) } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(genre?.length ? { genre } : {}),
    inLanguage: inLanguage(locale),
    creator: { "@id": ORG_IDS.organization },
    publisher: { "@id": ORG_IDS.organization },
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
