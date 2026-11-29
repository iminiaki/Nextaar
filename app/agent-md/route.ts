import TurndownService from "turndown"
import { SITE_URL } from "@/lib/seo-schema"
import { AGENT_MARKDOWN_HEADER, AGENT_MARKDOWN_PATH_HEADER } from "@/lib/agent/headers"

/**
 * Markdown for agents. middleware.ts rewrites page requests that send `Accept: text/markdown`
 * here as `/agent-md?path=<page path>`. This route renders the page's HTML through the app
 * itself, keeps the <main> content, and returns it as Markdown. Browsers keep getting HTML.
 */
export const dynamic = "force-dynamic"
export const runtime = "nodejs"

function internalOrigin(request: Request) {
  if (process.env.INTERNAL_ORIGIN) return process.env.INTERNAL_ORIGIN
  const url = new URL(request.url)
  // In the container the app listens on PORT; going through 127.0.0.1 avoids a trip out through Caddy.
  if (process.env.NODE_ENV === "production") return `http://127.0.0.1:${process.env.PORT ?? 3000}`
  return url.origin
}

const turndown = new TurndownService({
  headingStyle: "atx",
  bulletListMarker: "-",
  codeBlockStyle: "fenced",
  emDelimiter: "*",
})
turndown.remove(["script", "style", "noscript", "template", "iframe", "form", "dialog"])
// Keep a button's label (e.g. a <button> inside a link) but not the control itself.
turndown.addRule("button-text", { filter: "button", replacement: (content) => content.trim() })
// Inline placeholders (e.g. the hero's 1px pixel) carry no content for an agent.
turndown.addRule("skip-inline-images", {
  filter: (node) => node.nodeName === "IMG" && (node.getAttribute("src") ?? "").startsWith("data:"),
  replacement: () => "",
})

function extract(html: string, path: string) {
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]?.trim() ?? ""
  const description = /<meta name="description" content="([^"]*)"/i.exec(html)?.[1] ?? ""
  // <html lang> is corrected client-side; the URL's locale segment is the reliable source.
  const lang = /^\/(en|fa|ar)(\/|$)/.exec(path)?.[1] ?? /<html[^>]*\blang="([^"]+)"/i.exec(html)?.[1] ?? ""
  const start = html.search(/<main\b/i)
  const end = html.lastIndexOf("</main>")
  let body = start >= 0 && end > start ? html.slice(start, end + "</main>".length) : html
  // Drop decorative and hidden elements before conversion.
  body = body.replace(/<svg\b[\s\S]*?<\/svg>/gi, "")
  body = body.replace(/<([a-z0-9]+)\b[^>]*\baria-hidden="true"[^>]*>[\s\S]*?<\/\1>/gi, "")
  body = body.replace(/<nav\b[^>]*aria-label="Breadcrumb"[^>]*>[\s\S]*?<\/nav>/i, "")
  return { title, description, lang, body }
}

function decode(text: string) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
}

export async function GET(request: Request) {
  const raw = request.headers.get(AGENT_MARKDOWN_PATH_HEADER) ?? new URL(request.url).searchParams.get("path") ?? "/"
  // Only same-site paths; never let this route fetch another host.
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return new Response("Bad path", { status: 400 })
  }

  let upstream: Response
  try {
    upstream = await fetch(`${internalOrigin(request)}${raw}`, {
      headers: { Accept: "text/html", [AGENT_MARKDOWN_HEADER]: "internal" },
      redirect: "follow",
      cache: "no-store",
    })
  } catch {
    return new Response("Upstream page unavailable", { status: 502 })
  }

  const contentType = upstream.headers.get("content-type") ?? ""
  if (!contentType.includes("text/html")) {
    return new Response("Not an HTML page", { status: 406 })
  }

  const { title, description, lang, body } = extract(await upstream.text(), raw)
  const markdown = turndown
    .turndown(body)
    .replace(/\]\(\/(?!\/)/g, `](${SITE_URL}/`)
    .replace(/\n{3,}/g, "\n\n")
    .trim()

  const frontMatter = [
    "---",
    `title: ${JSON.stringify(decode(title))}`,
    description ? `description: ${JSON.stringify(decode(description))}` : null,
    `url: ${SITE_URL}${raw.split("?")[0]}`,
    lang ? `language: ${lang}` : null,
    "---",
  ]
    .filter(Boolean)
    .join("\n")

  const output = `${frontMatter}\n\n${markdown}\n`
  return new Response(output, {
    status: upstream.status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "x-markdown-tokens": String(Math.ceil(output.length / 4)),
      Vary: "Accept",
      "Cache-Control": "public, max-age=300",
    },
  })
}
