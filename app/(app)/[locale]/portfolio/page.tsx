import { PortfolioCard } from "@/components/portfolio/portfolio-card"
import { getDictionary, type Locale } from "@/lib/i18n"
import { getMediaSrc } from "@/lib/media"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { findPortfolio } from "@/lib/payload-queries"
import { buildPageMetadata, getPageTopic } from "@/lib/metadata"
import { localeHref, localePrefix } from "@/lib/locale-path"
import { buildBreadcrumbSchema, buildItemListSchema, buildWebPageSchema, JsonLd } from "@/lib/seo-schema"

const HOME_LABEL = { en: "Home", fa: "خانه", ar: "الرئيسية" } as const


export const revalidate = 3600

export async function generateMetadata({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale)
  const c = dict.pages.portfolio

  return buildPageMetadata({
    locale: params.locale,
    title: getPageTopic("portfolio", params.locale),
    description: c.subtitle,
    path: "/portfolio",
  })
}

export default async function PortfolioPage({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale)
  const c = dict.pages.portfolio
  const base = localePrefix(params.locale)
  const { docs: items } = await findPortfolio({ locale: params.locale, limit: 100, depth: 1 })

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <JsonLd
        data={[
          buildWebPageSchema({
            locale: params.locale,
            path: localeHref(params.locale, "/portfolio"),
            title: getPageTopic("portfolio", params.locale),
            description: c.subtitle,
            type: "CollectionPage",
            breadcrumb: true,
            mainEntity: `https://lastaar.com${localeHref(params.locale, "/portfolio")}#works`,
          }),
          buildBreadcrumbSchema([
            { name: HOME_LABEL[params.locale], path: localeHref(params.locale) },
            { name: getPageTopic("portfolio", params.locale), path: localeHref(params.locale, "/portfolio") },
          ]),
          buildItemListSchema(
            items.map((it: any) => ({ name: it.title, path: encodeURI(`${base}/portfolio/${it.slug}`) })),
            { id: `${localeHref(params.locale, "/portfolio")}#works`, name: c.title, idSuffix: "#work" }
          ),
        ]}
      />
      <RevealOnScroll>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{c.title}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{c.subtitle}</p>
      </RevealOnScroll>
      <RevealOnScroll staggerChildren className="mt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it: any) => (
            <PortfolioCard
              key={it.slug}
              href={`${base}/portfolio/${it.slug}`}
              title={it.title}
              categories={Array.isArray(it.categories)
                ? it.categories
                    .map((c: any) => {
                      if (c && typeof c === "object") {
                        const name = c.name
                        if (name && typeof name === "object" && name[params.locale]) return name[params.locale]
                        if (typeof name === "string") return name
                      }
                      return undefined
                    })
                    .filter(Boolean)
                : undefined}
              image={getMediaSrc(it.image, "/placeholder.svg", "banner")}
              imageAlt={it.title}
            />
          ))}
        </div>
      </RevealOnScroll>
    </div>
  )
}
