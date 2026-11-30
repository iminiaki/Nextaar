import { getDictionary, type Locale } from "@/lib/i18n"
import { AboutPageContent } from "@/components/about/about-page-content"
import { buildPageMetadata, getPageTopic } from "@/lib/metadata"
import { buildBreadcrumbSchema, buildWebPageSchema, JsonLd } from "@/lib/seo-schema"
import { localeHref } from "@/lib/locale-path"

const HOME_LABEL = { en: "Home", fa: "خانه", ar: "الرئيسية" } as const

export const revalidate = 3600

export async function generateMetadata({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale)
  const c = dict.pages.about

  return buildPageMetadata({
    locale: params.locale,
    title: getPageTopic("about", params.locale),
    description: c.subtitle,
    path: "/about",
  })
}

export default async function AboutPage({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale)

  const path = localeHref(params.locale, "/about")
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            locale: params.locale,
            path,
            title: getPageTopic("about", params.locale),
            description: dict.pages.about.subtitle,
            type: "AboutPage",
            breadcrumb: true,
          }),
          buildBreadcrumbSchema([
            { name: HOME_LABEL[params.locale], path: localeHref(params.locale) },
            { name: getPageTopic("about", params.locale), path },
          ]),
        ]}
      />
      <AboutPageContent locale={params.locale} content={dict.pages.about} />
    </>
  )
}
