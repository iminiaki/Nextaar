import { NextRequest, NextResponse } from "next/server"
import {
  detectLocale,
  LOCALE_COOKIE,
  readCountryFromHeaders,
} from "@/lib/locale-from-geo"
import { AGENT_LINK_HEADER, AGENT_MARKDOWN_HEADER, AGENT_MARKDOWN_PATH_HEADER, LOCALE_HEADER } from "@/lib/agent/headers"

/**
 * URL scheme: English lives at the root (/services), Persian and Arabic keep a prefix (/fa/services).
 * Pages still render from app/(app)/[locale]/, so unprefixed paths are rewritten to /en/... here,
 * and old /en/... URLs get a permanent redirect to their unprefixed form.
 */

// Machine endpoints, Payload and metadata routes are never localized or rendered as Markdown.
const NOT_PAGES = /^\/(_next|api|admin|agent-md|mcp|healthz|\.well-known)(\/|$)/
const PREFIXED = /^\/(fa|ar)(?:\/|$)/
const EN_PREFIXED = /^\/en(\/|$)/

/** Quality value a media type gets in an Accept header (0 when absent). */
function acceptQuality(accept: string, type: string) {
  let best = 0
  for (const part of accept.split(",")) {
    const [media, ...params] = part.trim().toLowerCase().split(";")
    if (media.trim() !== type) continue
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="))
    const value = q ? Number.parseFloat(q.slice(2)) : 1
    if (Number.isFinite(value)) best = Math.max(best, value)
  }
  return best
}

/** Markdown only when the client ranks it above HTML (honours q-values). */
function wantsMarkdown(request: NextRequest) {
  if (request.headers.get(AGENT_MARKDOWN_HEADER) === "internal") return false
  const accept = request.headers.get("accept") ?? ""
  const markdown = acceptQuality(accept, "text/markdown")
  return markdown > 0 && markdown > acceptQuality(accept, "text/html")
}

/** Locale of a page path, passed to the root layout so <html lang/dir> is right in the server HTML. */
function localeOf(pathname: string) {
  return PREFIXED.exec(pathname)?.[1] ?? "en"
}

function withLocale(request: NextRequest) {
  const headers = new Headers(request.headers)
  headers.set(LOCALE_HEADER, localeOf(request.nextUrl.pathname))
  return headers
}

/** Every HTML page advertises the agent resources and varies on Accept (Markdown negotiation). */
function decorate(response: NextResponse) {
  response.headers.set("Link", AGENT_LINK_HEADER)
  response.headers.append("Vary", "Accept")
  return response
}

function preferredLocale(request: NextRequest) {
  return detectLocale({
    preferred: request.cookies.get(LOCALE_COOKIE)?.value,
    country: (request as NextRequest & { geo?: { country?: string } }).geo?.country ?? readCountryFromHeaders(request.headers),
    acceptLanguage: request.headers.get("accept-language"),
  })
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // One host: www.lastaar.com -> lastaar.com (permanent).
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").toLowerCase()
  if (host.startsWith("www.")) {
    const url = request.nextUrl.clone()
    url.host = host.slice(4)
    url.port = ""
    url.protocol = "https:"
    return NextResponse.redirect(url, 301)
  }

  if (NOT_PAGES.test(pathname)) return NextResponse.next()

  // Old English URLs: /en/services -> /services (permanent, keeps rankings and links).
  if (EN_PREFIXED.test(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/^\/en/, "") || "/"
    return NextResponse.redirect(url, 301)
  }

  // Markdown for agents: same URL, `Accept: text/markdown` -> Markdown body (see app/agent-md/route.ts).
  if (wantsMarkdown(request)) {
    const url = request.nextUrl.clone()
    url.pathname = "/agent-md"
    url.search = `?path=${encodeURIComponent(pathname + search)}`
    // The route handler sees the original URL after a rewrite, so the target path travels in a header.
    const headers = new Headers(request.headers)
    headers.set(AGENT_MARKDOWN_PATH_HEADER, pathname + search)
    const rewrite = NextResponse.rewrite(url, { request: { headers } })
    rewrite.headers.set("Vary", "Accept")
    return rewrite
  }

  // Homepage: Persian/Arabic visitors (saved choice, country or browser language) go to their version;
  // everyone else, including crawlers, gets English at the root without a redirect.
  if (pathname === "/" && request.headers.get(AGENT_MARKDOWN_HEADER) !== "internal") {
    const locale = preferredLocale(request)
    if (locale !== "en") {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}`
      const redirect = NextResponse.redirect(url)
      redirect.headers.set("Link", AGENT_LINK_HEADER)
      redirect.headers.set("Vary", "Accept-Language, Cookie")
      return redirect
    }
  }

  if (PREFIXED.test(pathname)) {
    return decorate(NextResponse.next({ request: { headers: withLocale(request) } }))
  }

  // Unprefixed page -> English route.
  const url = request.nextUrl.clone()
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`
  return decorate(NextResponse.rewrite(url, { request: { headers: withLocale(request) } }))
}

export const config = {
  // Every page route; static assets, images and files with an extension skip middleware.
  matcher: ["/((?!_next/static|_next/image|api/|admin|favicon\\.ico|.*\\.[a-zA-Z0-9]+$).*)"],
}
