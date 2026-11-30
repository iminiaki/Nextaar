import type React from "react"
import { Suspense } from "react"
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

// The Docker build has no Postgres to reach during `next build`.
// Render on demand so Payload queries run only at request time.
export const dynamic = "force-dynamic"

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
    <AccentProvider>
      <JsonLd data={[buildOrganizationSchema(locale), buildWebSiteSchema(locale)]} />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang='${locale}';document.documentElement.dir='${isRTL(locale) ? "rtl" : "ltr"}';`,
        }}
      />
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
  )
}
