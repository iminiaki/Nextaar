import { notFound } from "next/navigation"
import { isLocale, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { buildPageMetadata } from "@/lib/metadata"
import { localize } from "@/lib/services"
import { buildServicePageSchemas } from "@/lib/services/page-schemas"
import { getLandingContent, relatedForLanding } from "@/lib/services/landing"
import { ServicePageView } from "@/components/services/service-page"
import { localeHref } from "@/lib/locale-path"

export const revalidate = 3600

type Params = { params: Promise<{ locale: string; slug: string }> }

const homeLabel: Record<Locale, string> = { en: "Home", fa: "صفحه نخست", ar: "الرئيسية" }

async function resolve(params: Params["params"]) {
  const { locale: rawLocale, slug } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en"
  return { locale, page: getLandingContent("industry", slug) }
}

export async function generateMetadata({ params }: Params) {
  const { locale, page } = await resolve(params)
  if (!page) return {}
  return buildPageMetadata({
    locale,
    title: localize(page.seoTitle, locale),
    description: localize(page.metaDescription, locale),
    path: `/industries/${page.slug}`,
    image: page.heroImage,
    keywords: page.keywords?.[locale],
  })
}

export async function generateStaticParams() {
  return []
}

export default async function IndustryPage({ params }: Params) {
  const { locale, page } = await resolve(params)
  if (!page) return notFound()
  const hrefFor = (path: string) => localeHref(locale, path)
  const titleFor = (slug: string) => services.find((s) => s.slug === slug)?.title[locale]
  const path = hrefFor(`/industries/${page.slug}`)

  return (
    <ServicePageView
      service={page}
      locale={locale}
      schemas={buildServicePageSchemas({
        service: page,
        locale,
        path,
        crumbs: [
          { name: homeLabel[locale], path: hrefFor("/") },
          { name: localize(page.navTitle, locale), path },
        ],
      })}
      contactHref={hrefFor(`/contact?service=${page.parent}`)}
      related={relatedForLanding(page, locale, hrefFor, titleFor)}
      icon={services.find((s) => s.slug === page.parent)?.image}
    />
  )
}
