import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { buildPageMetadata } from "@/lib/metadata"
import { getServiceContent, localize, serviceContents } from "@/lib/services"
import { buildServicePageSchemas } from "@/lib/services/page-schemas"
import { coreCard, getLandingContent, landingCard, relatedForLanding, solutionsFor } from "@/lib/services/landing"
import { ServicePageView } from "@/components/services/service-page"
import { localeHref } from "@/lib/locale-path"

export const revalidate = 3600

type Params = { params: Promise<{ locale: string; slug: string }> }

const breadcrumbLabels: Record<Locale, { home: string; services: string }> = {
  en: { home: "Home", services: "Services" },
  fa: { home: "صفحه نخست", services: "خدمات" },
  ar: { home: "الرئيسية", services: "الخدمات" },
}

/** A core service (web development, design...) or a solution page under it (corporate website, audit...). */
async function resolve(params: Params["params"]) {
  const { locale: rawLocale, slug } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en"
  return { locale, core: getServiceContent(slug), solution: getLandingContent("solution", slug) }
}

export async function generateMetadata({ params }: Params) {
  const { locale, core, solution } = await resolve(params)
  const service = core ?? solution
  if (!service) return {}
  return buildPageMetadata({
    locale,
    title: localize(service.seoTitle, locale),
    description: localize(service.metaDescription, locale),
    path: `/services/${service.slug}`,
    image: service.heroImage,
    keywords: service.keywords?.[locale],
  })
}

// Rendered on first visit and cached (see the locale layout); the build has no database.
export async function generateStaticParams() {
  return []
}

export default async function ServiceDetail({ params }: Params) {
  const { locale, core, solution } = await resolve(params)
  const service = core ?? solution
  if (!service) return notFound()

  const hrefFor = (path: string) => localeHref(locale, path)
  const titleFor = (slug: string) => services.find((s) => s.slug === slug)?.title[locale]
  const crumbs = breadcrumbLabels[locale]
  const path = hrefFor(`/services/${service.slug}`)

  if (core) {
    const related = [
      ...solutionsFor(core.slug).map((page) => landingCard(page, locale, hrefFor)),
      ...serviceContents.filter((s) => s.slug !== core.slug).map((s) => coreCard(s, locale, hrefFor, titleFor)),
    ]
    return (
      <ServicePageView
        service={core}
        locale={locale}
        schemas={buildServicePageSchemas({
          service: core,
          locale,
          path,
          crumbs: [
            { name: crumbs.home, path: hrefFor("/") },
            { name: crumbs.services, path: hrefFor("/services") },
            { name: titleFor(core.slug) ?? localize(core.h1, locale), path },
          ],
        })}
        contactHref={hrefFor(`/contact?service=${core.slug}`)}
        related={related}
        icon={services.find((s) => s.slug === core.slug)?.image}
      />
    )
  }

  const page = solution!
  const parent = getServiceContent(page.parent)
  return (
    <ServicePageView
      service={page}
      locale={locale}
      schemas={buildServicePageSchemas({
        service: page,
        locale,
        path,
        crumbs: [
          { name: crumbs.home, path: hrefFor("/") },
          { name: crumbs.services, path: hrefFor("/services") },
          ...(parent
            ? [{ name: titleFor(parent.slug) ?? localize(parent.h1, locale), path: hrefFor(`/services/${parent.slug}`) }]
            : []),
          { name: localize(page.navTitle, locale), path },
        ],
      })}
      contactHref={hrefFor(`/contact?service=${page.parent}`)}
      related={relatedForLanding(page, locale, hrefFor, titleFor)}
      icon={services.find((s) => s.slug === page.parent)?.image}
    />
  )
}
