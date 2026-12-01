import Link from "next/link"
import { ArrowRight, Check, MessagesSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import { localeHref } from "@/lib/locale-path"

type Copy = {
  badge: string
  title: string
  highlight: string
  body: string
  points: [string, string, string]
  primary: string
  secondary: string
}

const COPY: Record<Locale, Copy> = {
  en: {
    badge: "Work with Lastaar",
    title: "Planning a website or app?",
    highlight: "Let's build it right.",
    body: "Tell us what you're building. We'll map the right design and development path for it, with no obligation.",
    points: ["Free first consultation", "60+ projects since 2020", "Design to launch, one team"],
    primary: "Book a Free Consultation",
    secondary: "See our work",
  },
  fa: {
    badge: "همکاری با لستار",
    title: "در فکر ساخت وب‌سایت یا اپلیکیشن هستید؟",
    highlight: "درست از همان ابتدا.",
    body: "از پروژه‌تان بگویید تا مسیر مناسب طراحی و توسعه را با هم مشخص کنیم؛ بدون هیچ تعهدی.",
    points: ["جلسه اول مشاوره رایگان", "بیش از ۶۰ پروژه از ۲۰۲۰", "از طراحی تا راه‌اندازی، یک تیم"],
    primary: "رزرو مشاوره رایگان",
    secondary: "نمونه‌کارها",
  },
  ar: {
    badge: "اعمل مع لستار",
    title: "هل تخطط لموقع إلكتروني أو تطبيق؟",
    highlight: "لنبنِه بالشكل الصحيح.",
    body: "أخبرنا بما تبنيه لنحدد معك مسار التصميم والتطوير المناسب، دون أي التزام.",
    points: ["استشارة أولى مجانية", "أكثر من 60 مشروعًا منذ 2020", "من التصميم إلى الإطلاق، فريق واحد"],
    primary: "احجز استشارة مجانية",
    secondary: "شاهد أعمالنا",
  },
}

/** Call-to-action card shown at the end of a blog post. */
export function PostCta({ locale }: { locale: Locale }) {
  const t = COPY[locale] ?? COPY.en
  return (
    // Gradient hairline border: a 1px padded wrapper behind the card.
    <aside className="not-prose rounded-3xl bg-gradient-to-br from-[#1e1b6b]/70 via-[#a30098]/40 to-border p-px shadow-xl shadow-[#1e1b6b]/10 dark:from-[#6d68ff]/50 dark:via-[#a30098]/50 dark:shadow-black/30">
      <div className="relative isolate overflow-hidden rounded-[calc(1.5rem-1px)] bg-card px-6 py-8 sm:px-10 sm:py-10">
        {/* Brand glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -z-10 h-64 w-64 rounded-full opacity-60 blur-3xl ltr:-right-16 rtl:-left-16 dark:opacity-50"
          style={{ background: "radial-gradient(circle, rgb(163 0 152 / 0.35), transparent 70%)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 -z-10 h-72 w-72 rounded-full opacity-60 blur-3xl ltr:-left-20 rtl:-right-20 dark:opacity-70"
          style={{ background: "radial-gradient(circle, rgb(59 70 200 / 0.3), transparent 70%)" }}
        />
        {/* Dot grid, faded towards the text side */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 text-foreground/[0.09] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_left,black,transparent_70%)] rtl:[mask-image:linear-gradient(to_right,black,transparent_70%)]"
        />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#1e1b6b] to-[#a30098] text-white shadow-md shadow-[#a30098]/25">
                <MessagesSquare className="size-5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground rtl:tracking-normal">
                {t.badge}
              </span>
            </div>

            <h2 className="mt-5 text-balance text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              {t.title}{" "}
              <span className="bg-gradient-to-r from-[#1e1b6b] to-[#a30098] bg-clip-text text-transparent rtl:bg-gradient-to-l dark:from-[#8d88ff] dark:to-[#e04ad6]">
                {t.highlight}
              </span>
            </h2>
            <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground sm:text-base">{t.body}</p>

            <ul className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-5">
              {t.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#a30098]/10 text-[#a30098] dark:bg-[#e04ad6]/15 dark:text-[#e04ad6]">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Button asChild size="lg" className="group px-7">
              <Link href={localeHref(locale, "/contact")}>
                {t.primary}
                <ArrowRight className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="px-7">
              <Link href={localeHref(locale, "/portfolio")}>{t.secondary}</Link>
            </Button>
          </div>
        </div>
      </div>
    </aside>
  )
}
