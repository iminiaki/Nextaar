import { AGENT_LINKS, AGENT_SERVER, AGENT_TOOLS } from "@/lib/agent"
import { SITE_URL } from "@/lib/seo-schema"

// MCP Server Card (SEP-1649): lets clients discover the /mcp server without connecting first.
export const dynamic = "force-static"

export function GET() {
  return Response.json(
    {
      serverInfo: { name: AGENT_SERVER.name, title: AGENT_SERVER.title, version: AGENT_SERVER.version },
      description: AGENT_SERVER.description,
      protocolVersion: AGENT_SERVER.protocolVersion,
      transport: { type: "streamable-http", url: `${SITE_URL}${AGENT_LINKS.mcp}` },
      authentication: { required: false },
      capabilities: { tools: { listChanged: false } },
      tools: AGENT_TOOLS.map(({ name, title, description }) => ({ name, title, description })),
      documentation: `${SITE_URL}/.well-known/agent-skills/lastaar-services/SKILL.md`,
    },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } }
  )
}
