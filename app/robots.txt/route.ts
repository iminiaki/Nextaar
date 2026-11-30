// robots.txt with Content Signals (https://contentsignals.org/).
// Served from a route because Next's MetadataRoute.Robots cannot emit custom directives.
// Rules match the previous app/robots.ts; only the Content-Signal lines are new.
export const dynamic = "force-static"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lastaar.com"

// Lastaar sells visibility in search and AI answers, and already welcomes AI crawlers below,
// so all three uses are allowed. Change a value to "no" to opt out of that use.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes"

// Named groups document intent for each crawler; all of them get the same rules as "*".
const AGENTS = [
  "*",
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Google-Extended",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "CCBot",
]

export function GET() {
  const groups = AGENTS.map((agent) =>
    [`User-Agent: ${agent}`, `Content-Signal: ${CONTENT_SIGNAL}`, "Allow: /", "Disallow: /admin/", "Disallow: /api/"].join("\n")
  )
  const body = [
    "# Content signals: https://contentsignals.org/",
    "",
    groups.join("\n\n"),
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n")
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  })
}
