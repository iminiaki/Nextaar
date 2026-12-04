import { isLocale, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { buildPageMetadata } from "@/lib/metadata"
import { localize } from "@/lib/services"
import { buildServicePageSchemas } from "@/lib/services/page-schemas"
import { relatedForLanding } from "@/lib/services/landing"
import { enterprise } from "@/lib/services/landing/enterprise"
import { ServicePageView } from "@/components/services/service-page"
import { localeHref } from "@/lib/locale-path"

export const revalidate = 3600

type Params = { params: Promise<{ locale: string }> }

const homeLabel: Record<Locale, string> = { en: "Home", fa: "صفحه نخست", ar: "الرئيسية" }

async function resolveLocale(params: Params["params"]): Promise<Locale> {
  const { locale } = await params
  return isLocale(locale) ? locale : "en"
}

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params)
  return buildPageMetadata({
    locale,
    title: localize(enterprise.seoTitle, locale),
    description: localize(enterprise.metaDescription, locale),
    path: "/enterprise",
    image: enterprise.heroImage,
    keywords: enterprise.keywords?.[locale],
  })
}

export default async function EnterprisePage({ params }: Params) {
  const locale = await resolveLocale(params)
  const hrefFor = (path: string) => localeHref(locale, path)
  const titleFor = (slug: string) => services.find((s) => s.slug === slug)?.title[locale]
  const path = hrefFor("/enterprise")

  return (
    <ServicePageView
      service={enterprise}
      locale={locale}
      schemas={buildServicePageSchemas({
        service: enterprise,
        locale,
        path,
        crumbs: [
          { name: homeLabel[locale], path: hrefFor("/") },
          { name: localize(enterprise.navTitle, locale), path },
        ],
      })}
      contactHref={hrefFor(`/contact?service=${enterprise.parent}`)}
      related={relatedForLanding(enterprise, locale, hrefFor, titleFor)}
      icon={services.find((s) => s.slug === enterprise.parent)?.image}
    />
  )
}
