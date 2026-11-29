// URL shape per locale. English is the default and lives at the root (/services);
// Persian and Arabic keep a prefix (/fa/services, /ar/services). Internally every page still
// renders under app/(app)/[locale]/ — middleware.ts rewrites unprefixed paths to /en/...
// and 301-redirects old /en/... URLs to their unprefixed form.
// Edge-safe: no imports, so middleware can use it.

export const DEFAULT_LOCALE = "en"
type AnyLocale = "en" | "fa" | "ar"

/** "" for English, "/fa" or "/ar" otherwise. Use when appending a path: `${localePrefix(l)}/blog`. */
export function localePrefix(locale: AnyLocale | string) {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`
}

/** Public path for a page in a locale: localeHref("en", "/services") -> "/services", localeHref("fa") -> "/fa". */
export function localeHref(locale: AnyLocale | string, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`
  const prefix = localePrefix(locale)
  if (clean === "/") return prefix || "/"
  return `${prefix}${clean}`
}

/** Removes a leading /en, /fa or /ar segment: "/fa/blog/x" -> "/blog/x", "/en" -> "/". */
export function stripLocale(pathname: string) {
  return pathname.replace(/^\/(en|fa|ar)(?=\/|$)/, "") || "/"
}
