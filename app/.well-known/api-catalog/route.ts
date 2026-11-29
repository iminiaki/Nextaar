import { AGENT_LINKS } from "@/lib/agent"
import { SITE_URL } from "@/lib/seo-schema"

// API catalog (RFC 9727) as an RFC 9264 linkset.
export const dynamic = "force-static"

const abs = (path: string) => `${SITE_URL}${path}`

export function GET() {
  const body = {
    linkset: [
      {
        anchor: abs(AGENT_LINKS.apiCatalog),
        item: [{ href: abs(AGENT_LINKS.mcp), title: "Lastaar MCP server (read-only services, pricing and contact tools)" }],
      },
      {
        anchor: abs(AGENT_LINKS.mcp),
        "service-desc": [
          { href: abs(AGENT_LINKS.openapi), type: "application/openapi+json" },
          { href: abs(AGENT_LINKS.serverCard), type: "application/json" },
        ],
        "service-doc": [{ href: abs("/.well-known/agent-skills/lastaar-services/SKILL.md"), type: "text/markdown" }],
        status: [{ href: abs(AGENT_LINKS.health), type: "application/json" }],
      },
    ],
  }
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  })
}

export function HEAD() {
  return new Response(null, {
    headers: {
      "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
      Link: `<${abs(AGENT_LINKS.apiCatalog)}>; rel="api-catalog"`,
    },
  })
}
