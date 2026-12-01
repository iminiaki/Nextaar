import type React from "react"
import { Suspense } from "react"
import { GeistSans } from "geist/font/sans"
import localFont from "next/font/local"
import "../../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { GoogleTag } from "@/components/google-tag"
import { ContactEventTracker } from "@/components/analytics/contact-event-tracker"
import { notFound, redirect } from "next/navigation"
import { AccentProvider } from "@/components/accent-provider"
import { LocaleProvider } from "@/components/locale-provider"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { CookieConsent } from "@/components/cookie-consent"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { DeferredChrome } from "@/components/deferred-chrome"
// import { SupportChatbot } from "@/components/support-chatbot"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { WebMcpTools } from "@/components/webmcp-tools"
import { getDictionary, isLocale, isRTL, type Locale } from "@/lib/i18n"
import { getLatestPostLinks } from "@/lib/latest-posts"
import { services } from "@/lib/content"
import { getMegaMenuServices } from "@/lib/services"
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  JsonLd,
} from "@/lib/seo-schema"
import { getSiteMetadata } from "@/lib/metadata"
import { localeHref } from "@/lib/locale-path"

// Arabic/Persian font (Peyda)
const Peyda = localFont({
  src: [
    { path: "../../../public/fonts/Peyda-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../../public/fonts/Peyda-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../../public/fonts/Peyda-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../../../public/fonts/Peyda-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../../public/fonts/Peyda-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "../../../public/fonts/Peyda-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-peyda",
  preload: false,
  display: "swap",
})

/**
 * Pages are cached (ISR) instead of rendered per request: each page is rendered on its
 * first visit, served from cache after that, refreshed hourly (`revalidate` on the pages)
 * and right away when content is published in Payload (lib/revalidate.ts).
 * Nothing is prerendered at build time because the Docker build has no database.
 */
export function generateStaticParams() {
  return []
}

/** Sync metadata so <meta name="description"> is present in the initial HTML head. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en"
  return getSiteMetadata(locale)
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: urlLocale } = await params
  if (!isLocale(urlLocale)) {
    // File-like paths (/.well-known/*, /llms-full.txt, /foo.xml) are not locales. Redirecting
    // them home makes crawlers treat the homepage HTML as the resource, so they 404.
    if (urlLocale.includes(".")) notFound()
    redirect("/")
  }
  const locale: Locale = urlLocale
  const [dict, latestPostLinks] = await Promise.all([
    getDictionary(locale),
    getLatestPostLinks(locale),
  ])

  return (
    <html
      lang={locale}
      dir={isRTL(locale) ? "rtl" : "ltr"}
      className={`${GeistSans.variable} ${Peyda.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="ard" href="/.well-known/ard.json" type="application/json" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" type="application/json" />
        {/* Umami (self-hosted, stats.radya.ir). Plain tag rather than next/script so it is
            present in the server-rendered HTML. Cookieless — no consent banner needed. */}
        <script defer src="https://stats.radya.ir/script.js" data-website-id="72c536e9-0679-49ec-910f-c2d94aed7c8f" />
      </head>
      <body className="font-sans">
        <GoogleTag />
        <ContactEventTracker />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    <AccentProvider>
      <JsonLd data={[buildOrganizationSchema(locale), buildWebSiteSchema(locale)]} />
      <LocaleProvider locale={locale}>
        <DeferredChrome />
        <div className="relative">
          <Navbar
            locale={locale}
            nav={dict.nav}
            megaMenu={getMegaMenuServices(
              locale,
              Object.fromEntries(services.map((s) => [s.slug, s.title[locale]])),
              (path) => localeHref(locale, path)
            )}
          />
          <main className="relative overflow-x-clip">
            <Suspense fallback={null}>
              <Breadcrumbs locale={locale} />
            </Suspense>
            {children}
          </main>
        </div>
        <SiteFooter
          locale={locale}
          office={dict.footer.office}
          quickLinks={dict.footer.quickLinks}
          servicesLinks={{
            title: dict.nav.services,
            links: [
              ...services.map((s) => ({ label: s.title[locale], href: localeHref(locale, `/services/${s.slug}`) })),
              { label: { en: "All services", fa: "همه خدمات", ar: "كل الخدمات" }[locale], href: localeHref(locale, `/services`) },
            ],
          }}
          latestPosts={{
            title: dict.footer.latest.title,
            posts: latestPostLinks,
          }}
          newsletter={{
            title: dict.footer.newsletter.title,
            placeholder: dict.footer.newsletter.placeholder,
            button: dict.footer.newsletter.button,
            success: dict.footer.newsletter.success,
          }}
          rights={dict.footer.rights}
        />
        <CookieConsent locale={locale} />
        {/* <SupportChatbot locale={locale} services={dict.home.servicesFeatures.items} office={dict.footer.office} /> */}
        <WhatsAppButton locale={locale} />
        <WebMcpTools locale={locale} />
      </LocaleProvider>
    </AccentProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
