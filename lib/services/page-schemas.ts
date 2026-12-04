import type { Locale } from "@/lib/i18n"
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema, buildWebPageSchema } from "@/lib/seo-schema"
import { localize } from "./index"
import type { ServiceContent } from "./types"

/** WebPage, BreadcrumbList, Service (with plan offers) and FAQPage for a service-template page. */
export function buildServicePageSchemas({
  service,
  locale,
  path,
  crumbs,
}: {
  service: Omit<ServiceContent, "hubPoints">
  locale: Locale
  /** Public path including the locale prefix. */
  path: string
  /** Breadcrumb trail from the home page to this page (inclusive). */
  crumbs: { name: string; path: string }[]
}) {
  const name = localize(service.h1, locale)
  const description = localize(service.metaDescription, locale)
  return [
    buildWebPageSchema({
      locale,
      path,
      title: localize(service.seoTitle, locale),
      description,
      breadcrumb: true,
      mainEntity: `https://lastaar.com${path}#service`,
      image: service.heroImage,
    }),
    buildBreadcrumbSchema(crumbs),
    buildServiceSchema({
      locale,
      path,
      name,
      description,
      serviceType: service.schemaType,
      offers: service.plans.map((plan) => ({
        name: localize(plan.name, locale),
        description: localize(plan.description, locale),
        price:
          plan.billing === "one-time" || plan.billing === "monthly"
            ? plan.usd
            : plan.billing === "percent"
              ? plan.minUsd
              : undefined,
        unitText: plan.billing === "monthly" || plan.billing === "percent" ? "MONTH" : undefined,
      })),
    }),
    buildFaqSchema(service.faqs.map((faq) => ({ question: localize(faq.q, locale), answer: localize(faq.a, locale) }))),
  ]
}
