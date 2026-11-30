import { getDictionary, isLocale, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { ContactForm } from "@/components/contact-form"
import { RevealOnScroll } from "@/components/gsap/reveal"
import { Mail, MapPinHouse, MessageCircle, Phone, MailCheck } from "lucide-react"
import Link from "next/link"
import { buildPageMetadata, getPageTopic } from "@/lib/metadata"
import { SOCIAL_LINKS } from "@/lib/social-links"
import { buildBreadcrumbSchema, buildWebPageSchema, JsonLd } from "@/lib/seo-schema"
import { localeHref } from "@/lib/locale-path"

const HOME_LABEL = { en: "Home", fa: "خانه", ar: "الرئيسية" } as const
export const revalidate = 3600

type Params = { params: Promise<{ locale: string }>; searchParams: Promise<{ service?: string }> }

const COPY: Record<
  Locale,
  {
    h1: string
    intro: string
    formTitle: string
    formSubtitle: string
    direct: string
    email: string
    phone: string
    whatsapp: string
    nextTitle: string
    steps: [string, string, string]
  }
> = {
  en: {
    h1: "Let's talk about your project",
    intro: "Tell us what you want to build or grow. We'll come back with clear next steps, not jargon.",
    formTitle: "Send us a message",
    formSubtitle: "A few details are enough to get started.",
    direct: "Prefer to reach us directly?",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    nextTitle: "What happens next",
    steps: [
      "We read your message and set up a free scoping call.",
      "You get a written proposal with scope, timeline and a fixed price.",
      "Once you approve it, we start.",
    ],
  },
  fa: {
    h1: "درباره پروژه‌تان صحبت کنیم",
    intro: "بگویید چه چیزی می‌خواهید بسازید یا رشد دهید. با قدم‌های بعدی روشن پاسخ می‌دهیم، نه اصطلاحات پیچیده.",
    formTitle: "برای ما پیام بفرستید",
    formSubtitle: "چند جزئیات کوتاه برای شروع کافی است.",
    direct: "ترجیح می‌دهید مستقیم تماس بگیرید؟",
    email: "ایمیل",
    phone: "تلفن",
    whatsapp: "واتس‌اپ",
    nextTitle: "قدم‌های بعدی",
    steps: [
      "پیامتان را می‌خوانیم و یک جلسه رایگان بررسی تنظیم می‌کنیم.",
      "پروپوزال مکتوب با محدوده کار، زمان‌بندی و قیمت قطعی دریافت می‌کنید.",
      "بعد از تایید شما، کار را شروع می‌کنیم.",
    ],
  },
  ar: {
    h1: "لنتحدث عن مشروعك",
    intro: "أخبرنا بما تريد بناءه أو تنميته، وسنعود إليك بخطوات واضحة لا بمصطلحات معقدة.",
    formTitle: "أرسل لنا رسالة",
    formSubtitle: "بعض التفاصيل تكفي للبدء.",
    direct: "تفضّل التواصل المباشر؟",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    whatsapp: "واتساب",
    nextTitle: "ماذا يحدث بعد ذلك",
    steps: [
      "نقرأ رسالتك ونحدد مكالمة مجانية لتحديد النطاق.",
      "تحصل على عرض مكتوب بالنطاق والجدول الزمني وسعر ثابت.",
      "بعد موافقتك نبدأ العمل.",
    ],
  },
}

async function resolveLocale(params: Params["params"]): Promise<Locale> {
  const { locale } = await params
  return isLocale(locale) ? locale : "en"
}

export async function generateMetadata({ params }: Params) {
  const locale = await resolveLocale(params)
  const dict = await getDictionary(locale)
  return buildPageMetadata({
    locale,
    title: getPageTopic("contact", locale),
    description: dict.contact.subtitle,
    path: "/contact",
  })
}

export default async function ContactPage({ params, searchParams }: Params) {
  const locale = await resolveLocale(params)
  const { service: requestedService } = await searchParams
  const dict = await getDictionary(locale)
  const enDict = await getDictionary("en")
  const t = COPY[locale]
  const office = dict.footer.office
  const serviceOptions = services.map((s) => ({ value: s.slug, label: s.title[locale] }))
  const defaultService = serviceOptions.some((s) => s.value === requestedService) ? requestedService : undefined
  const tel = (value: string) => value.replace(/[^+0-9]/g, "")

  const direct = [
    { icon: Mail, label: t.email, value: office.email, href: `mailto:${office.email}` },
    { icon: Phone, label: t.phone, value: office.phone, href: `tel:${tel(office.phone)}` },
    { icon: MessageCircle, label: t.whatsapp, value: office.mobile, href: SOCIAL_LINKS.whatsapp, external: true },
  ]

  const path = localeHref(locale, "/contact")

  return (
    <div className="container mx-auto px-4 pb-16 pt-6 md:pb-24">
      <JsonLd
        data={[
          buildWebPageSchema({
            locale,
            path,
            title: getPageTopic("contact", locale),
            description: t.intro,
            type: "ContactPage",
            breadcrumb: true,
          }),
          buildBreadcrumbSchema([
            { name: HOME_LABEL[locale], path: localeHref(locale) },
            { name: getPageTopic("contact", locale), path },
          ]),
        ]}
      />
      <header className="max-w-2xl">
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{t.h1}</h1>
        <p className="mt-4 text-base leading-8 text-muted-foreground">{t.intro}</p>
      </header>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm
            bare
            title={t.formTitle}
            subtitle={t.formSubtitle}
            nameLabel={dict.contact.nameLabel}
            namePlaceholder={dict.contact.namePlaceholder}
            companyLabel={dict.contact.companyLabel}
            companyPlaceholder={dict.contact.companyPlaceholder}
            emailLabel={dict.contact.emailLabel}
            emailPlaceholder={dict.contact.emailPlaceholder}
            phoneLabel={dict.contact.phoneLabel}
            messageLabel={dict.contact.messageLabel}
            messagePlaceholder={dict.contact.messagePlaceholder}
            send={dict.contact.send}
            success={dict.contact.success}
            sending={dict.contact.sending}
            error={dict.contact.error}
            serviceLabel={dict.contact.serviceLabel}
            serviceNotSure={dict.contact.serviceNotSure}
            services={serviceOptions}
            defaultService={defaultService}
          />
        </div>

        <aside className="grid gap-6 lg:col-span-5">
          <div className="rounded-3xl border bg-card/60 p-6">
            <h2 className="text-lg font-semibold">{t.direct}</h2>
            <ul className="mt-4 grid gap-3">
              {direct.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3 rounded-2xl border bg-background/60 p-3 transition-colors hover:border-foreground/20"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted-foreground">{label}</span>
                      <span className="block truncate text-sm font-medium" dir="ltr">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border bg-card/60 p-6">
            <h2 className="text-lg font-semibold">{t.nextTitle}</h2>
            <ol className="mt-4 grid gap-4">
              {t.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                    {(index + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}
                  </span>
                  <p className="text-sm leading-7 text-muted-foreground">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      {/* Offices */}
      <section className="mt-20" aria-labelledby="offices">
        <h2 id="offices" className="mb-6 text-2xl font-semibold">
          {dict.contact.locationsTitle}
        </h2>
        <RevealOnScroll staggerChildren>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(() => {
              const orderPhones = ["+14792792424", "+968 4584 2838", "+98 21 2295 4114"]
              const shorthandByPhone: Record<string, string> = {
                "+14792792424": "SFO",
                "+968 4584 2838": "MCT",
                "+98 21 2295 4114": "THR",
              }
              const ordered = [...dict.contact.locations].sort(
                (a, b) => orderPhones.indexOf(a.phone) - orderPhones.indexOf(b.phone)
              )
              return ordered.map((loc, idx) => {
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`
                const enMatch = enDict.contact.locations.find((l) => l.phone === loc.phone)
                const fileBase = (enMatch?.city || loc.city).split(",")[0].trim()
                const backgroundImageUrl = `/${encodeURI(fileBase)}.jpg`
                const shorthand = shorthandByPhone[loc.phone] || ""
                return (
                  <div
                    key={idx}
                    data-animate
                    className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div aria-hidden className="absolute inset-0 -z-10">
                      <div
                        className="h-full w-full transform-gpu bg-cover bg-center grayscale transition-all duration-1000 ease-out group-hover:scale-110 group-hover:grayscale-0"
                        style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
                      />
                    </div>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-clip-text p-2 text-[150px] font-extrabold leading-none tracking-tight text-transparent drop-shadow-sm transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:grayscale"
                      style={{ backgroundImage: `url('${backgroundImageUrl}')`, backgroundSize: "cover", backgroundPosition: "center" }}
                    >
                      {shorthand}
                    </span>
                    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-black/60 via-black/35 to-black/20 transition-colors group-hover:from-black/50 group-hover:via-black/25 group-hover:to-black/10" />
                    <div className="relative z-10 translate-y-1 text-white transition-transform duration-300 group-hover:translate-y-0">
                      <h3 className="mb-2 font-medium">{loc.city}</h3>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <MapPinHouse className="mt-0.5 h-4 w-4" aria-hidden />
                          <a href={mapsUrl} target="_blank" rel="noreferrer" className="hover:opacity-90">
                            {loc.address}
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <MailCheck className="h-4 w-4" aria-hidden />
                          <a href={`mailto:${office.email}`} className="hover:opacity-90">
                            {office.email}
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <Phone className="h-4 w-4" aria-hidden />
                          <Link href={`tel:${tel(loc.phone)}`} className="hover:opacity-90" dir="ltr">
                            {loc.phone}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                )
              })
            })()}
          </div>
        </RevealOnScroll>
      </section>
    </div>
  )
}
