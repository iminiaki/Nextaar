import { AGENT_LINKS, AGENT_SERVER, AGENT_TOOLS } from "@/lib/agent"
import { SITE_URL } from "@/lib/seo-schema"

// OpenAPI 3.1 description of Lastaar's machine endpoints: the MCP server and the health check.
export const dynamic = "force-static"

export function GET() {
  const doc = {
    openapi: "3.1.0",
    info: {
      title: "Lastaar agent API",
      version: AGENT_SERVER.version,
      description: `${AGENT_SERVER.description} The MCP endpoint speaks JSON-RPC 2.0 (Model Context Protocol, Streamable HTTP, stateless). Tools: ${AGENT_TOOLS.map((t) => t.name).join(", ")}.`,
      contact: { email: "info@lastaar.com", url: `${SITE_URL}/contact` },
    },
    servers: [{ url: SITE_URL }],
    paths: {
      [AGENT_LINKS.mcp]: {
        post: {
          operationId: "mcp",
          summary: "Model Context Protocol endpoint (JSON-RPC 2.0)",
          description: "Send initialize, tools/list or tools/call. No authentication.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["jsonrpc", "method"],
                  properties: {
                    jsonrpc: { const: "2.0" },
                    id: { type: ["string", "integer"] },
                    method: { type: "string", enum: ["initialize", "ping", "tools/list", "tools/call"] },
                    params: { type: "object" },
                  },
                },
                example: { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_services", arguments: { locale: "en" } } },
              },
            },
          },
          responses: {
            "200": { description: "JSON-RPC response", content: { "application/json": { schema: { type: "object" } } } },
            "202": { description: "Notification accepted (no body)" },
          },
        },
      },
      [AGENT_LINKS.health]: {
        get: {
          operationId: "health",
          summary: "Service health",
          responses: {
            "200": {
              description: "Healthy",
              content: {
                "application/json": {
                  schema: { type: "object", properties: { ok: { type: "boolean" }, sha: { type: "string" } } },
                },
              },
            },
            "503": { description: "Unhealthy" },
          },
        },
      },
    },
  }
  return new Response(JSON.stringify(doc, null, 2), {
    headers: {
      "Content-Type": "application/openapi+json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
