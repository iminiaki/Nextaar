import type { Locale } from "@/lib/i18n"

export type L = Record<Locale, string>
export type LList = Record<Locale, string[]>

export type ServiceSlug = "web-development" | "design" | "seo-aeo-geo" | "ad-campaigns"

/**
 * How a plan is billed.
 * - one-time: fixed project price (`usd`), optionally with a monthly alternative (`monthlyUsd`)
 * - monthly: recurring fee (`usd` per month)
 * - percent: share of ad spend (`percent`), with a monthly minimum (`minUsd`)
 * - custom: quoted per project, optionally with a typical starting point (`fromUsd`)
 */
export type PlanBilling = "one-time" | "monthly" | "percent" | "custom"

export type ServicePlan = {
  id: string
  name: L
  description: L
  billing: PlanBilling
  usd?: number
  monthlyUsd?: number
  monthlyTerm?: L
  percent?: number
  minUsd?: number
  fromUsd?: number
  features: LList
  featured?: boolean
  addon?: boolean
}

export type ServiceContent = {
  slug: string
  /** schema.org `serviceType` */
  schemaType: string
  /** Page topic for <title>; the brand is appended by `formatSeoTitle`. */
  seoTitle: L
  /** May contain `{usd:N}` price tokens. */
  metaDescription: L
  h1: L
  eyebrow: L
  intro: L
  /** 16:9 hero banner in /public (text sits on its empty left side). Also used as the share image. */
  heroImage?: string
  heroAlt?: L
  /** Lowest published price, shown on the hub card and hero. */
  startingUsd: number
  /** Three sub-services shown on the hub card. */
  hubPoints: LList
  overviewTitle: L
  overview: LList
  included: { title: L; body: L }[]
  process: { title: L; body: L; duration: L }[]
  plans: ServicePlan[]
  plansNote: L
  tools: string[]
  /** Payload portfolio category slugs that count as proof for this service. */
  portfolioCategories: string[]
  /** Specific portfolio item slugs to show instead of filtering by category (industry pages). */
  portfolioSlugs?: string[]
  /** English names of Google reviews (components/home/google-reviews.tsx) relevant to this service. */
  reviewNames: string[]
  faqs: { q: L; a: L }[]
  cta: { title: L; body: L }
  /** Target search terms, primary first. Rendered as meta keywords and used in titles, H1, intro and H2s. */
  keywords?: LList
  /** H2 of the "what's included" section, carrying the page's keyword. Defaults to the generic label. */
  includedTitle?: L
  /** Related blog guides per locale (internal links to supporting articles). */
  guides?: Partial<Record<Locale, { title: string; href: string }[]>>
}

/**
 * Focused landing pages built on the service template:
 * - solution: a sub-service under /services (corporate website, online store, audit...)
 * - industry: a sector page under /industries
 * - enterprise: the /enterprise page for larger organisations
 */
export type LandingKind = "solution" | "industry" | "enterprise"

export type LandingContent = Omit<ServiceContent, "hubPoints"> & {
  kind: LandingKind
  /** Core service this page belongs to: icon, contact form preselection and related links. */
  parent: ServiceSlug
  /** Short name for breadcrumbs, cards and the hub. */
  navTitle: L
}

/** Same conversion ratios the site used before the services rebuild. */
const TOMAN_PER_USD = 90_000
const AED_PER_USD = 3.67

export function formatPrice(usd: number, locale: Locale) {
  if (locale === "fa") {
    const millions = (usd * TOMAN_PER_USD) / 1_000_000
    const value = millions >= 10 ? Math.round(millions) : Math.round(millions * 10) / 10
    return `${value.toLocaleString("fa-IR")} میلیون تومان`
  }
  if (locale === "ar") {
    const aed = usd * AED_PER_USD
    const rounded = aed >= 1000 ? Math.round(aed / 100) * 100 : Math.round(aed / 10) * 10
    return `${rounded.toLocaleString("en-US")} درهم`
  }
  return `$${usd.toLocaleString("en-US")}`
}

export function formatPercent(value: number, locale: Locale) {
  return locale === "fa" ? `${value.toLocaleString("fa-IR")}٪` : `${value}%`
}

/** Replace `{usd:1500}` tokens with the localized price. */
export function fillPrices(text: string, locale: Locale) {
  return text.replace(/\{usd:(\d+)\}/g, (_, n: string) => formatPrice(Number(n), locale))
}
