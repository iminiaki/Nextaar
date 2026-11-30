import { notFound } from "next/navigation"
import Link from "next/link"
import Image, { getImageProps } from "next/image"
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react"
import { getDictionary, isLocale, isRTL, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { Button } from "@/components/ui/button"
import { buildPageMetadata } from "@/lib/metadata"
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
  buildWebPageSchema,
  JsonLd,
} from "@/lib/seo-schema"
import {
  getServiceContent,
  getStartingPrice,
  localize,
  localizeList,
  serviceContents,
  serviceUi,
  type ServiceContent,
} from "@/lib/services"
import {
  FaqList,
  PlanGrid,
  ReviewCards,
  SectionHeading,
  ServicePortfolio,
} from "@/components/services/service-sections"
import { localeHref, localePrefix } from "@/lib/locale-path"

export const revalidate = 3600

const TRANSPARENT_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

type Params = { params: Promise<{ locale: string; slug: string }> }

const breadcrumbLabels: Record<Locale, { home: string; services: string }> = {
  en: { home: "Home", services: "Services" },
  fa: { home: "صفحه نخست", services: "خدمات" },
  ar: { home: "الرئيسية", services: "الخدمات" },
}

async function resolve(params: Params["params"]) {
  const { locale: rawLocale, slug } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en"
  return { locale, service: getServiceContent(slug) }
}

export async function generateMetadata({ params }: Params) {
  const { locale, service } = await resolve(params)
  if (!service) return {}
  return buildPageMetadata({
    locale,
    title: localize(service.seoTitle, locale),
    description: localize(service.metaDescription, locale),
    path: `/services/${service.slug}`,
    image: service.heroImage,
  })
}

export async function generateStaticParams() {
  return ["en", "fa", "ar"].flatMap((locale) => serviceContents.map((s) => ({ locale, slug: s.slug })))
}

function serviceSchemas(service: ServiceContent, locale: Locale) {
  const path = localeHref(locale, `/services/${service.slug}`)
  const name = localize(service.h1, locale)
  const description = localize(service.metaDescription, locale)
  const crumbs = breadcrumbLabels[locale]
  const navTitle = services.find((s) => s.slug === service.slug)?.title[locale] ?? name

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
    buildBreadcrumbSchema([
      { name: crumbs.home, path: localeHref(locale) },
      { name: crumbs.services, path: localeHref(locale, `/services`) },
      { name: navTitle, path },
    ]),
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

export default async function ServiceDetail({ params }: Params) {
  const { locale, service } = await resolve(params)
  if (!service) return notFound()
  const rtl = isRTL(locale)
  const t = serviceUi[locale]
  const dict = await getDictionary(locale)
  const base = localePrefix(locale)
  const related = serviceContents.filter((s) => s.slug !== service.slug)
  const icon = services.find((s) => s.slug === service.slug)?.image
  const heroArt = service.heroImage
    ? getImageProps({ src: service.heroImage, alt: "", fill: true, sizes: "880px", quality: 75 }).props
    : null

  return (
    <div className="container mx-auto px-4 pb-16 pt-6 md:pb-24" dir={rtl ? "rtl" : "ltr"}>
      <JsonLd data={serviceSchemas(service, locale)} />

      {/* Hero: not wrapped in a reveal animation, so the H1 and image paint immediately (LCP). */}
      {service.heroImage ? (
        <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#070718] text-white shadow-sm">
          {/* The banner's artwork sits in its right half. On large screens the image lives in a panel on the
              inline-end side (right in LTR, left in RTL) cropped to that artwork, so text never covers it and
              nothing has to be mirrored (logos and glyphs stay readable). */}
          <div className="absolute inset-y-0 end-0 -z-20 w-full bg-[radial-gradient(circle_at_85%_20%,rgba(217,70,239,0.28),transparent_55%),radial-gradient(circle_at_10%_100%,rgba(59,130,246,0.25),transparent_50%)] lg:w-[62%] lg:bg-none">
            {/* Art direction: the banner is only downloaded at >=1024px. On phones the hero is text on a gradient,
                so the H1 is the LCP element and mobile Lighthouse doesn't wait on an image. */}
            <picture>
              <source media="(min-width: 1024px)" srcSet={heroArt?.srcSet} sizes={heroArt?.sizes} />
              <img
                src={TRANSPARENT_PIXEL}
                alt={service.heroAlt ? localize(service.heroAlt, locale) : ""}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-right"
              />
            </picture>
          </div>
          {/* Readability: solid tint on small screens; on large ones a fade from the text side hides the panel seam. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[#070718]/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#070718] lg:from-40% lg:via-[#070718]/60 lg:via-55% lg:to-transparent lg:to-75% lg:rtl:bg-gradient-to-l"
          />
          <div className="max-w-2xl p-6 md:p-10 lg:max-w-xl lg:py-16">
            <p className="mb-3 text-sm font-medium text-fuchsia-300">{localize(service.eyebrow, locale)}</p>
            <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{localize(service.h1, locale)}</h1>
            <p className="mt-5 text-base leading-8 text-white/80">{localize(service.intro, locale)}</p>
            <p className="mt-4 text-sm font-semibold">{getStartingPrice(service, locale)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild glow="always">
                <Link href={`${base}/contact?service=${service.slug}`}>
                  {t.getProposal}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href="#pricing">{t.seePlans}</a>
              </Button>
            </div>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden rounded-3xl border bg-card/60 p-6 shadow-sm md:p-10">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="mb-3 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">{localize(service.eyebrow, locale)}</p>
              <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
                {localize(service.h1, locale)}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{localize(service.intro, locale)}</p>
              <p className="mt-4 text-sm font-semibold">{getStartingPrice(service, locale)}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild glow="always">
                  <Link href={`${base}/contact?service=${service.slug}`}>
                    {t.getProposal}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href="#pricing">{t.seePlans}</a>
                </Button>
              </div>
            </div>
            {icon ? (
              <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
                <Image src={icon} alt="" aria-hidden width={192} height={192} priority className="h-48 w-48 object-contain" />
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* Overview */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12" aria-labelledby="overview">
        <h2 id="overview" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl lg:col-span-5">
          {localize(service.overviewTitle, locale)}
        </h2>
        <div className="grid gap-4 text-base leading-8 text-muted-foreground lg:col-span-7">
          {localizeList(service.overview, locale).map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* What's included */}
      <section className="mt-16" aria-labelledby="included">
        <SectionHeading id="included" title={t.included} />
        <RevealOnScroll staggerChildren>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.included.map((item) => (
              <div key={item.title.en} className="rounded-2xl border bg-card/60 p-6 backdrop-blur" data-animate>
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{localize(item.title, locale)}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{localize(item.body, locale)}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mt-16 scroll-mt-24" aria-labelledby="pricing-title">
        <SectionHeading id="pricing-title" title={t.pricing} subtitle={t.pricingSubtitle} />
        <PlanGrid plans={service.plans} locale={locale} rtl={rtl} contact={dict.contact} />
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">{localize(service.plansNote, locale)}</p>
      </section>

      {/* Process */}
      <section className="mt-16" aria-labelledby="process">
        <SectionHeading id="process" title={t.process} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {service.process.map((step, index) => (
            <li key={step.title.en} className="flex flex-col rounded-2xl border bg-card/60 p-5 backdrop-blur">
              <span className="flex h-9 w-8 items-center justify-center bg-primary/10 [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] text-sm font-semibold text-fuchsia-700 dark:text-fuchsia-300">
                {(index + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}
              </span>
              <h3 className="mt-4 font-semibold">{localize(step.title, locale)}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{localize(step.body, locale)}</p>
              <p className="mt-4 text-xs font-medium text-fuchsia-700 dark:text-fuchsia-300">{localize(step.duration, locale)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof */}
      <ServicePortfolio
        locale={locale}
        categories={service.portfolioCategories}
        heading={{ title: t.selectedWork, subtitle: t.selectedWorkSubtitle }}
      />

      <section className="mt-16" aria-labelledby="reviews">
        <SectionHeading id="reviews" title={t.reviews} subtitle={t.reviewsSubtitle} />
        <ReviewCards locale={locale} names={service.reviewNames} />
      </section>

      {/* Tools */}
      <section className="mt-16" aria-labelledby="tools">
        <SectionHeading id="tools" title={t.tools} />
        <ul className="flex flex-wrap gap-2" dir="ltr">
          {service.tools.map((tool) => (
            <li key={tool} className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-2 text-sm">
              <Wrench className="h-3.5 w-3.5 text-primary" aria-hidden />
              {tool}
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="mt-16 grid gap-8 lg:grid-cols-12" aria-labelledby="faq">
        <div className="lg:col-span-4">
          <SectionHeading id="faq" title={t.faq} subtitle={t.faqSubtitle} />
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={service.faqs.map((faq) => ({ question: localize(faq.q, locale), answer: localize(faq.a, locale) }))} />
        </div>
      </section>

      {/* Related services */}
      <section className="mt-16" aria-labelledby="related">
        <SectionHeading id="related" title={t.related} />
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`${base}/services/${item.slug}`}
              className="group flex flex-col rounded-2xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/40"
            >
              <h3 className="text-lg font-semibold">
                {services.find((s) => s.slug === item.slug)?.title[locale] ?? localize(item.h1, locale)}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{localize(item.eyebrow, locale)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">
                {getStartingPrice(item, locale)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <RevealOnScroll className="mt-16">
        <section className="relative overflow-hidden rounded-3xl border bg-primary p-6 text-primary-foreground shadow-lg md:p-8">
          <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">{localize(service.cta.title, locale)}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-primary-foreground/80">{localize(service.cta.body, locale)}</p>
            </div>
            <Button asChild variant="secondary" className="shrink-0">
              <Link href={`${base}/contact?service=${service.slug}`}>{t.getProposal}</Link>
            </Button>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  )
}
