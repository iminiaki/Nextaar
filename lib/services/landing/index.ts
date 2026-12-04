import type { Locale } from "@/lib/i18n"
import { getServiceContent, getStartingPrice, localize, serviceContents } from "../index"
import type { L, LandingContent, LandingKind, ServiceContent } from "../types"
import { corporateWebsite } from "./corporate-website"
import { ecommerceWebsite } from "./ecommerce-website"
import { enterprise } from "./enterprise"
import { healthcare, manufacturing, realEstate } from "./industries"
import { multilingualWebsite } from "./multilingual-website"
import { webApplication } from "./web-application"
import { websiteAudit } from "./website-audit"

/** Order matters: it is the order of the hub links and related cards. */
export const landingContents: LandingContent[] = [
  corporateWebsite,
  ecommerceWebsite,
  webApplication,
  multilingualWebsite,
  websiteAudit,
  manufacturing,
  healthcare,
  realEstate,
  enterprise,
]

export function getLandingContent(kind: LandingKind, slug: string) {
  return landingContents.find((page) => page.kind === kind && page.slug === slug)
}

/** Public path without the locale prefix. */
export function landingPath(page: Pick<LandingContent, "kind" | "slug">) {
  if (page.kind === "industry") return `/industries/${page.slug}`
  if (page.kind === "enterprise") return "/enterprise"
  return `/services/${page.slug}`
}

export const landingUi = {
  solutionsTitle: { en: "Specialised services", fa: "خدمات تخصصی", ar: "خدمات متخصصة" } satisfies L,
  industriesTitle: { en: "Industries we serve", fa: "صنعت‌هایی که با آن‌ها کار می‌کنیم", ar: "القطاعات التي نخدمها" } satisfies L,
  industries: { en: "Industries", fa: "صنعت‌ها", ar: "القطاعات" } satisfies L,
}

type RelatedCard = { href: string; title: string; summary: string; price?: string }

/** Nav titles of core services come from lib/content (shared with the header). */
export function coreCard(
  service: ServiceContent,
  locale: Locale,
  hrefFor: (path: string) => string,
  titleFor: (slug: string) => string | undefined
): RelatedCard {
  return {
    href: hrefFor(`/services/${service.slug}`),
    title: titleFor(service.slug) ?? localize(service.h1, locale),
    summary: localize(service.eyebrow, locale),
    price: getStartingPrice(service, locale),
  }
}

export function landingCard(page: LandingContent, locale: Locale, hrefFor: (path: string) => string): RelatedCard {
  return {
    href: hrefFor(landingPath(page)),
    title: localize(page.navTitle, locale),
    summary: localize(page.eyebrow, locale),
    price: getStartingPrice(page, locale),
  }
}

/** Related cards for a landing page: its parent service, then siblings of the same kind, then enterprise. */
export function relatedForLanding(
  page: LandingContent,
  locale: Locale,
  hrefFor: (path: string) => string,
  titleFor: (slug: string) => string | undefined
): RelatedCard[] {
  const parent = getServiceContent(page.parent)
  const siblings = landingContents.filter((p) => p.kind === page.kind && p.slug !== page.slug)
  const extra = page.kind === "enterprise" ? serviceContents.filter((s) => s.slug !== page.parent) : []
  return [
    ...(parent ? [coreCard(parent, locale, hrefFor, titleFor)] : []),
    ...extra.map((s) => coreCard(s, locale, hrefFor, titleFor)),
    ...siblings.slice(0, 5).map((p) => landingCard(p, locale, hrefFor)),
  ].slice(0, 6)
}

/** Solution pages that belong to a core service (shown under its related services). */
export function solutionsFor(parent: string) {
  return landingContents.filter((p) => p.kind === "solution" && p.parent === parent)
}
