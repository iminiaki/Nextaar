// robots.txt with Content Signals (https://contentsignals.org/).
// Served from a route because Next's MetadataRoute.Robots cannot emit custom directives.
// Rules match the previous app/robots.ts; only the Content-Signal lines are new.
export const dynamic = "force-static"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lastaar.com"

// Lastaar sells visibility in search and AI answers, and already welcomes AI crawlers below,
// so all three uses are allowed. Change a value to "no" to opt out of that use.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes"

const AGENTS = ["*", "GPTBot", "Google-Extended", "anthropic-ai", "ClaudeBot", "PerplexityBot"]

export function GET() {
  const groups = AGENTS.map((agent) =>
    [`User-Agent: ${agent}`, `Content-Signal: ${CONTENT_SIGNAL}`, "Allow: /", "Disallow: /admin/", "Disallow: /api/"].join("\n")
  )
  const body = [
    "# Content signals: https://contentsignals.org/",
    "",
    groups.join("\n\n"),
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n")
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  })
}
