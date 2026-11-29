import Link from "next/link"
import { ArrowRight, CheckCircle2, ExternalLink, Quote, Star } from "lucide-react"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { PlanContactDialog } from "@/components/plan-contact-dialog"
import { PortfolioCard } from "@/components/portfolio/portfolio-card"
import { googleMapsUrl, googleReviews } from "@/components/home/google-reviews"
import type { Locale } from "@/lib/i18n"
import { getMediaSrc } from "@/lib/media"
import { findPortfolio } from "@/lib/payload-queries"
import {
  getPlanPrice,
  localize,
  localizeList,
  serviceUi,
  type ServicePlan,
} from "@/lib/services"
import { cn } from "@/lib/utils"
import { localeHref } from "@/lib/locale-path"

type ContactLabels = Parameters<typeof PlanContactDialog>[0]["contact"]

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  id?: string
}) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow ? <p className="mb-2 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">{eyebrow}</p> : null}
      <h2 id={id} className="text-2xl font-semibold tracking-tight md:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-sm leading-7 text-muted-foreground md:text-base">{subtitle}</p> : null}
    </div>
  )
}

export function StatStrip({ stats }: { stats: { value: string; label: string }[] }) {
  if (stats.length === 0) return null
  return (
    <dl className="grid grid-cols-3 gap-3 rounded-2xl border bg-card/60 p-4 backdrop-blur md:p-6">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="text-2xl font-bold tracking-tight md:text-4xl">{stat.value}</dd>
          <dd className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export function PlanCard({
  plan,
  locale,
  rtl,
  index,
  contact,
}: {
  plan: ServicePlan
  locale: Locale
  rtl: boolean
  index: number
  contact: ContactLabels
}) {
  const t = serviceUi[locale]
  const price = getPlanPrice(plan, locale)
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[1.5rem] border p-6 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1",
        plan.featured
          ? "border-primary/40 bg-[radial-gradient(circle_at_20%_0%,hsl(var(--primary)/0.25),transparent_40%),linear-gradient(145deg,hsl(var(--primary)/0.15),hsl(var(--background))_50%)] shadow-lg shadow-primary/15"
          : "bg-card/60",
        plan.addon && "border-dashed"
      )}
      data-animate
    >
      {plan.featured || plan.addon ? (
        <span
          className={cn(
            "absolute top-5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide",
            rtl ? "left-5" : "right-5",
            plan.featured ? "bg-primary text-primary-foreground" : "border bg-background text-muted-foreground"
          )}
        >
          {plan.featured ? t.popular : t.addon}
        </span>
      ) : null}
      <h3 className="max-w-[70%] text-2xl font-semibold tracking-tight">{localize(plan.name, locale)}</h3>
      <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{localize(plan.description, locale)}</p>

      <div className="mt-6">
        {price.label ? (
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">{price.label}</p>
        ) : null}
        <p className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
          {price.amount}
          {price.suffix ? <>{" "}<span className="text-sm font-normal text-muted-foreground">{price.suffix}</span></> : null}
        </p>
        {price.alt ? <p className="mt-2 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">{price.alt}</p> : null}
      </div>

      <ul className="mb-6 mt-6 grid gap-2 text-sm text-muted-foreground">
        {localizeList(plan.features, locale).map((feature) => (
          <li key={feature} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <PlanContactDialog
        id={`plan-contact-${plan.id}-${index}`}
        triggerLabel={t.planDetails}
        featured={plan.featured}
        rtl={rtl}
        contact={contact}
      />
    </div>
  )
}

export function PlanGrid({
  plans,
  locale,
  rtl,
  contact,
}: {
  plans: ServicePlan[]
  locale: Locale
  rtl: boolean
  contact: ContactLabels
}) {
  return (
    <RevealOnScroll staggerChildren>
      <div className={cn("grid gap-5 md:grid-cols-2", plans.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3")}>
        {plans.map((plan, index) => (
          <PlanCard key={plan.id} plan={plan} locale={locale} rtl={rtl} index={index} contact={contact} />
        ))}
      </div>
    </RevealOnScroll>
  )
}

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="grid gap-3">
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          className="group rounded-2xl border border-border/70 bg-background/70 p-4 transition-colors open:border-primary/35 open:bg-background/90"
          open={index === 0}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground md:text-base [&::-webkit-details-marker]:hidden">
            <h3 className="font-semibold">{faq.question}</h3>
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border bg-card text-fuchsia-700 dark:text-fuchsia-300 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function ReviewCards({ locale, names }: { locale: Locale; names: string[] }) {
  const t = serviceUi[locale]
  const reviews = names
    .map((name) => googleReviews.find((review) => review.name.en === name))
    .filter((review): review is (typeof googleReviews)[number] => Boolean(review))
  if (reviews.length === 0) return null

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {reviews.map((review) => (
        <figure key={review.name.en} className="flex h-full flex-col rounded-2xl border bg-card/60 p-6 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="flex gap-0.5 text-amber-500" role="img" aria-label="5/5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <Quote className="h-5 w-5 text-primary/40" aria-hidden />
          </div>
          <blockquote className="mt-4 line-clamp-6 flex-1 text-sm leading-7 text-muted-foreground">
            {review.text[locale]}
          </blockquote>
          <figcaption className="mt-5 border-t pt-4">
            <p className="text-sm font-semibold">{review.name[locale]}</p>
            <p className="text-xs text-muted-foreground">{review.meta[locale]}</p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              {t.googleReview}
              <ExternalLink className="h-3 w-3" />
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function categorySlugs(categories: unknown): string[] {
  if (!Array.isArray(categories)) return []
  return categories
    .map((c) => (c && typeof c === "object" && typeof (c as { slug?: unknown }).slug === "string" ? (c as { slug: string }).slug : null))
    .filter((slug): slug is string => Boolean(slug))
}

function categoryNames(categories: unknown, locale: Locale): string[] {
  if (!Array.isArray(categories)) return []
  return categories
    .map((c) => {
      if (!c || typeof c !== "object") return undefined
      const name = (c as { name?: unknown }).name
      if (typeof name === "string") return name
      if (name && typeof name === "object") return (name as Record<string, string>)[locale]
      return undefined
    })
    .filter((name): name is string => Boolean(name))
}

/** Portfolio items whose CMS categories match the service. Renders nothing when none match or the CMS is unavailable. */
export async function ServicePortfolio({
  locale,
  categories,
  limit = 3,
  heading,
}: {
  locale: Locale
  categories: string[]
  limit?: number
  heading: { title: string; subtitle: string }
}) {
  if (categories.length === 0) return null
  let items: any[] = []
  try {
    const { docs } = await findPortfolio({ locale, limit: 24, depth: 1 })
    items = (docs as any[])
      .filter((item) => categorySlugs(item.categories).some((slug) => categories.includes(slug)))
      .slice(0, limit)
  } catch {
    return null
  }
  if (items.length === 0) return null
  const t = serviceUi[locale]

  return (
    <section className="mt-16" aria-labelledby="selected-work">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading id="selected-work" title={heading.title} subtitle={heading.subtitle} />
        <Link href={localeHref(locale, `/portfolio`)} className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300 hover:underline">
          {t.viewPortfolio}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <PortfolioCard
            key={item.slug}
            href={localeHref(locale, `/portfolio/${item.slug}`)}
            title={item.title}
            categories={categoryNames(item.categories, locale)}
            image={getMediaSrc(item.image, "/placeholder.svg", "banner")}
            imageAlt={item.title}
          />
        ))}
      </div>
    </section>
  )
}
