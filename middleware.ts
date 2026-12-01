import { NextRequest, NextResponse } from "next/server"
import {
  detectLocale,
  LOCALE_COOKIE,
  readCountryFromHeaders,
} from "@/lib/locale-from-geo"
import { AGENT_LINK_HEADER, AGENT_MARKDOWN_HEADER, AGENT_MARKDOWN_PATH_HEADER } from "@/lib/agent/headers"

/**
 * URL scheme: English lives at the root (/services), Persian and Arabic keep a prefix (/fa/services).
 * Pages still render from app/(app)/[locale]/, so unprefixed paths are rewritten to /en/... here,
 * and old /en/... URLs get a permanent redirect to their unprefixed form.
 */

// Machine endpoints, Payload and metadata routes are never localized or rendered as Markdown.
const NOT_PAGES = /^\/(_next|api|admin|agent-md|mcp|healthz|\.well-known)(\/|$)/
const EN_PREFIXED = /^\/en(\/|$)/

/**
 * Permanent redirects for URLs from the old site that still get traffic. Keys are decoded paths
 * without a trailing slash; the request path is decoded before lookup, so %-encoded and raw
 * Persian forms both match.
 */
const LEGACY_REDIRECTS = new Map<string, string>([
  ["/پروکسی-تلگرام-چیست؟", "/fa/blog/پروکسی-تلگرام-چیست"],
  ["/پروکسی-تلگرام-چیست", "/fa/blog/پروکسی-تلگرام-چیست"],
])

function legacyRedirectTarget(pathname: string) {
  let decoded: string
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return undefined
  }
  const key = decoded.length > 1 ? decoded.replace(/\/+$/, "") : decoded
  return LEGACY_REDIRECTS.get(key)
}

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

  const legacyTarget = legacyRedirectTarget(pathname)
  if (legacyTarget) {
    const url = request.nextUrl.clone()
    url.pathname = legacyTarget
    return NextResponse.redirect(url, 301)
  }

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

  // Unprefixed English paths are mapped to /en/... by the rewrite in next.config.mjs, not
  // here: a middleware rewrite keeps the original path, so Next.js would skip the page cache.
  return decorate(NextResponse.next())
}

export const config = {
  // Every page route; static assets, images and files with an extension skip middleware.
  matcher: ["/((?!_next/static|_next/image|api/|admin|favicon\\.ico|.*\\.[a-zA-Z0-9]+$).*)"],
}
