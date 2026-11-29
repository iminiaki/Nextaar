import { AGENT_SERVER, AGENT_TOOLS, runAgentTool } from "@/lib/agent"

/**
 * Minimal MCP server over Streamable HTTP (stateless, JSON responses, no SSE).
 * Read-only: tools return public service, pricing and contact information.
 * Spec: https://modelcontextprotocol.io/specification/2025-06-18/basic/transports
 */

export const dynamic = "force-dynamic"

const SUPPORTED_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"]

type JsonRpcRequest = {
  jsonrpc?: string
  id?: string | number | null
  method?: string
  params?: Record<string, unknown>
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
}

function reply(body: unknown, status = 200) {
  return new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: { ...(body === null ? {} : { "Content-Type": "application/json" }), "Cache-Control": "no-store", ...CORS },
  })
}

function error(id: JsonRpcRequest["id"], code: number, message: string) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } }
}

function handle(message: JsonRpcRequest) {
  const { id, method, params = {} } = message
  const isNotification = id === undefined || id === null
  if (message.jsonrpc !== "2.0" || typeof method !== "string") {
    return isNotification ? null : error(id, -32600, "Invalid Request")
  }

  switch (method) {
    case "initialize": {
      const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : ""
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : AGENT_SERVER.protocolVersion,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: AGENT_SERVER.name, title: AGENT_SERVER.title, version: AGENT_SERVER.version },
          instructions: AGENT_SERVER.description,
        },
      }
    }
    case "ping":
      return { jsonrpc: "2.0", id, result: {} }
    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: AGENT_TOOLS } }
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : ""
      const args = (params.arguments && typeof params.arguments === "object" ? params.arguments : {}) as Record<string, unknown>
      if (!AGENT_TOOLS.some((tool) => tool.name === name)) return error(id, -32602, `Unknown tool: ${name}`)
      try {
        const data = runAgentTool(name, args)
        return {
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data, isError: false },
        }
      } catch (e) {
        return {
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: e instanceof Error ? e.message : "Tool failed" }], isError: true },
        }
      }
    }
    default:
      // Notifications (e.g. notifications/initialized) need no response.
      return isNotification ? null : error(id, -32601, `Method not found: ${method}`)
  }
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return reply(error(null, -32700, "Parse error"), 400)
  }

  if (Array.isArray(payload)) {
    const responses = payload.map((m) => handle(m as JsonRpcRequest)).filter(Boolean)
    return responses.length ? reply(responses) : reply(null, 202)
  }
  const response = handle(payload as JsonRpcRequest)
  return response ? reply(response) : reply(null, 202)
}

/** No server-initiated stream: this server is stateless and never pushes messages. */
export function GET() {
  return new Response("This MCP endpoint accepts JSON-RPC over HTTP POST. See /.well-known/mcp/server-card.json", {
    status: 405,
    headers: { Allow: "POST, OPTIONS", "Content-Type": "text/plain; charset=utf-8", ...CORS },
  })
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS })
}
