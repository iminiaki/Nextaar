import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getDictionary, isLocale, isRTL, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { buildPageMetadata } from "@/lib/metadata"
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema, JsonLd } from "@/lib/seo-schema"
import { getStartingPrice, localize, serviceContents, serviceUi, servicesHub, type L } from "@/lib/services"
import { landingPath } from "@/lib/services/landing"
import { enterprise } from "@/lib/services/landing/enterprise"
import { websiteAudit } from "@/lib/services/landing/website-audit"
import { FaqList, PlanGrid, SectionHeading } from "@/components/services/service-sections"
import { Button } from "@/components/ui/button"
import { localeHref } from "@/lib/locale-path"

export const revalidate = 3600

type Params = { params: Promise<{ locale: string }> }

const copy = {
  seoTitle: {
    en: "Website Design Pricing: Web, SEO and Ads Plans",
    fa: "تعرفه طراحی سایت، سئو و تبلیغات ۱۴۰۵",
    ar: "أسعار تصميم المواقع وSEO والإعلانات",
  } satisfies L,
  metaDescription: {
    en: "Website design pricing at Lastaar: websites from {usd:1500}, SEO from {usd:700}, design from {usd:900} and ads from {usd:600}. Fixed price in every proposal.",
    fa: "تعرفه طراحی سایت ۱۴۰۵ لستار: سایت از {usd:1500}، سئو از {usd:700}، طراحی از {usd:900} و تبلیغات از {usd:600}. قیمت قطعی و مکتوب.",
    ar: "أسعار تصميم المواقع لدى لستار: المواقع من {usd:1500}، وSEO من {usd:700}، والتصميم من {usd:900}، والإعلانات من {usd:600}. سعر ثابت في كل عرض.",
  } satisfies L,
  keywords: {
    en: ["website design pricing", "website design cost", "SEO pricing", "web development packages", "digital agency pricing"],
    fa: ["تعرفه طراحی سایت", "قیمت طراحی سایت شرکتی", "تعرفه سئو سایت", "هزینه طراحی سایت", "پکیج طراحی سایت"],
    ar: ["أسعار تصميم المواقع", "تكلفة تصميم موقع", "أسعار SEO", "باقات تطوير المواقع", "أسعار وكالة رقمية"],
  },
  h1: { en: "Website Design Pricing and Plans", fa: "تعرفه طراحی سایت و پلن‌های لستار", ar: "أسعار تصميم المواقع والباقات" } satisfies L,
  intro: {
    en: "Our website design pricing is public so you can plan a budget before the first call. Every project gets a written proposal with a fixed price, and ongoing services such as SEO and ads are billed monthly with no long lock-in.",
    fa: "تعرفه طراحی سایت، سئو، طراحی و تبلیغات لستار را منتشر می‌کنیم تا قبل از اولین تماس بتوانید بودجه را برنامه‌ریزی کنید. هر پروژه پروپوزال مکتوب با قیمت قطعی دارد و خدمات مستمر به‌صورت ماهانه و بدون تعهد طولانی محاسبه می‌شوند.",
    ar: "ننشر أسعار تصميم المواقع وSEO والإعلانات لتخطط لميزانيتك قبل المكالمة الأولى. يحصل كل مشروع على عرض مكتوب بسعر ثابت، وتُحتسب الخدمات المستمرة شهريا دون التزام طويل.",
  } satisfies L,
  breadcrumb: { en: "Pricing", fa: "قیمت‌ها", ar: "الأسعار" } satisfies L,
  viewService: { en: "Service details", fa: "جزئیات خدمت", ar: "تفاصيل الخدمة" } satisfies L,
  extrasTitle: { en: "Audits and enterprise", fa: "ممیزی و سازمان‌ها", ar: "التدقيق والمؤسسات" } satisfies L,
  currencyNote: {
    en: "Prices in US dollars. Persian pages show Toman and Arabic pages show UAE dirhams at a fixed reference rate; the proposal states the final amount and currency.",
    fa: "قیمت‌ها در صفحات فارسی به تومان و بر اساس نرخ مرجع ثابت نمایش داده می‌شوند. مبلغ و واحد پول نهایی در پروپوزال مشخص می‌شود.",
    ar: "الأسعار في الصفحات العربية بالدرهم الإماراتي وفق سعر مرجعي ثابت، ويحدد العرض المبلغ والعملة النهائيين.",
  } satisfies L,
}

async function resolveLocale(params: Params["params"]): Promise<Locale> {
  const { locale } = await params
  return isLocale(locale) ? locale : "en"
}

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params)
  return buildPageMetadata({
    locale,
    title: localize(copy.seoTitle, locale),
    description: localize(copy.metaDescription, locale),
    path: "/pricing",
    keywords: copy.keywords[locale],
  })
}

export default async function PricingPage({ params }: Params) {
  const locale = await resolveLocale(params)
  const rtl = isRTL(locale)
  const t = serviceUi[locale]
  const dict = await getDictionary(locale)
  const hrefFor = (path: string) => localeHref(locale, path)
  const titleFor = (slug: string) => services.find((s) => s.slug === slug)?.title[locale]
  const path = hrefFor("/pricing")
  const faqs = servicesHub.faqs.map((faq) => ({ question: localize(faq.q, locale), answer: localize(faq.a, locale) }))
  const extras = [websiteAudit, enterprise]

  const schemas = [
    buildWebPageSchema({
      locale,
      path,
      title: localize(copy.seoTitle, locale),
      description: localize(copy.metaDescription, locale),
      breadcrumb: true,
    }),
    buildBreadcrumbSchema([
      { name: locale === "fa" ? "صفحه نخست" : locale === "ar" ? "الرئيسية" : "Home", path: hrefFor("/") },
      { name: localize(copy.breadcrumb, locale), path },
    ]),
    buildFaqSchema(faqs),
  ]

  return (
    <div className="container mx-auto px-4 pb-16 pt-6 md:pb-24" dir={rtl ? "rtl" : "ltr"}>
      <JsonLd data={schemas} />

      <section className="relative overflow-hidden rounded-3xl border bg-card/60 p-6 shadow-sm md:p-10">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative max-w-3xl">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{localize(copy.h1, locale)}</h1>
          <p className="mt-5 text-base leading-8 text-muted-foreground">{localize(copy.intro, locale)}</p>
          <nav className="mt-6 flex flex-wrap gap-2" aria-label={localize(copy.h1, locale)}>
            {serviceContents.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border bg-background/60 px-4 py-2 text-sm hover:border-primary/40"
              >
                {titleFor(service.slug) ?? localize(service.h1, locale)} · {getStartingPrice(service, locale)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {serviceContents.map((service) => (
        <section key={service.slug} id={service.slug} className="mt-16 scroll-mt-24" aria-labelledby={`${service.slug}-title`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              id={`${service.slug}-title`}
              title={titleFor(service.slug) ?? localize(service.h1, locale)}
              subtitle={localize(service.eyebrow, locale)}
            />
            <Link
              href={hrefFor(`/services/${service.slug}`)}
              className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-fuchsia-700 hover:underline dark:text-fuchsia-300"
            >
              {localize(copy.viewService, locale)}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <PlanGrid plans={service.plans} locale={locale} rtl={rtl} contact={dict.contact} />
          <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">{localize(service.plansNote, locale)}</p>
        </section>
      ))}

      <section className="mt-16" aria-labelledby="extras-title">
        <SectionHeading id="extras-title" title={localize(copy.extrasTitle, locale)} />
        <div className="grid gap-4 md:grid-cols-2">
          {extras.map((page) => (
            <Link
              key={page.slug}
              href={hrefFor(landingPath(page))}
              className="group flex flex-col rounded-2xl border bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/40"
            >
              <h3 className="text-lg font-semibold">{localize(page.navTitle, locale)}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{localize(page.intro, locale)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">
                {getStartingPrice(page, locale)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">{localize(copy.currencyNote, locale)}</p>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-12" aria-labelledby="faq">
        <div className="lg:col-span-4">
          <SectionHeading id="faq" title={t.faq} subtitle={t.faqSubtitle} />
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="mt-16 rounded-3xl border bg-primary p-6 text-primary-foreground shadow-lg md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">{localize(servicesHub.cta.title, locale)}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-primary-foreground/80">{localize(servicesHub.cta.body, locale)}</p>
          </div>
          <Button asChild variant="secondary" className="shrink-0">
            <Link href={hrefFor("/contact")}>{t.getProposal}</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
