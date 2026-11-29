"use client"

import { useEffect } from "react"
import type { Locale } from "@/lib/i18n"

/**
 * WebMCP (https://webmachinelearning.github.io/webmcp/): exposes Lastaar's key actions to AI agents
 * running in the browser. Data tools call the read-only MCP server at /mcp, so answers match it exactly.
 * Schemas are kept small and inline to avoid shipping service content in the client bundle;
 * keep SERVICE_SLUGS in sync with lib/services.
 */

const SERVICE_SLUGS = ["web-development", "design", "seo-aeo-geo", "ad-campaigns"] as const
const LOCALES = ["en", "fa", "ar"] as const

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean }
type WebMcpTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  execute: (input: Record<string, unknown>) => Promise<ToolResult>
}
type ModelContext = { registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => Promise<unknown> | unknown }

const text = (value: unknown, isError = false): ToolResult => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }],
  ...(isError ? { isError: true } : {}),
})

async function callMcp(name: string, args: Record<string, unknown>): Promise<ToolResult> {
  try {
    const res = await fetch("/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method: "tools/call", params: { name, arguments: args } }),
    })
    const data = await res.json()
    if (data.error) return text(data.error.message ?? "Request failed", true)
    return data.result as ToolResult
  } catch {
    return text("Could not reach the Lastaar tools endpoint. Try again.", true)
  }
}

export function WebMcpTools({ locale }: { locale: Locale }) {
  useEffect(() => {
    const ctx =
      (document as Document & { modelContext?: ModelContext }).modelContext ??
      (navigator as Navigator & { modelContext?: ModelContext }).modelContext
    if (!ctx?.registerTool) return

    const controller = new AbortController()
    const localeProp = { type: "string", enum: LOCALES, description: "Language: en, fa or ar. Defaults to the page language." }
    const pick = (input: Record<string, unknown>) =>
      LOCALES.includes(input.locale as (typeof LOCALES)[number]) ? (input.locale as string) : locale

    const tools: WebMcpTool[] = [
      {
        name: "list_services",
        description: "List Lastaar's services with a short summary, starting price and page URL.",
        inputSchema: { type: "object", properties: { locale: localeProp } },
        execute: (input) => callMcp("list_services", { locale: pick(input) }),
      },
      {
        name: "get_service",
        description: "Get one Lastaar service in detail: what it includes, every plan with price and features, and FAQs.",
        inputSchema: {
          type: "object",
          properties: { slug: { type: "string", enum: SERVICE_SLUGS, description: "Service slug." }, locale: localeProp },
          required: ["slug"],
        },
        execute: (input) => callMcp("get_service", { slug: input.slug, locale: pick(input) }),
      },
      {
        name: "get_contact_info",
        description: "Get Lastaar's email, phone numbers, address and contact page.",
        inputSchema: { type: "object", properties: { locale: localeProp } },
        execute: (input) => callMcp("get_contact_info", { locale: pick(input) }),
      },
      {
        name: "open_service_page",
        description: "Navigate the browser to a Lastaar service page, or to the services overview when no slug is given.",
        inputSchema: { type: "object", properties: { slug: { type: "string", enum: SERVICE_SLUGS }, locale: localeProp } },
        execute: async (input) => {
          const slug = SERVICE_SLUGS.includes(input.slug as (typeof SERVICE_SLUGS)[number]) ? `/${input.slug}` : ""
          const path = `/${pick(input)}/services${slug}`
          window.location.assign(path)
          return text(`Opening ${path}`)
        },
      },
      {
        name: "open_contact_form",
        description: "Navigate the browser to the Lastaar contact form, to request a proposal.",
        inputSchema: { type: "object", properties: { locale: localeProp } },
        execute: async (input) => {
          const path = `/${pick(input)}/contact`
          window.location.assign(path)
          return text(`Opening ${path}`)
        },
      },
    ]

    for (const tool of tools) {
      try {
        Promise.resolve(ctx.registerTool(tool, { signal: controller.signal })).catch(() => {})
      } catch {
        // A tool with the same name may already be registered by another instance; skip it.
      }
    }
    return () => controller.abort()
  }, [locale])

  return null
}
