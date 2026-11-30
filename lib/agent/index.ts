import { createHash } from "node:crypto"
import { isLocale, type Locale } from "@/lib/i18n"
import { services } from "@/lib/content"
import { SITE_URL } from "@/lib/seo-schema"
import {
  getPlanPrice,
  getServiceContent,
  getStartingPrice,
  localize,
  localizeList,
  serviceContents,
} from "@/lib/services"
import { localePrefix } from "@/lib/locale-path"

/**
 * Agent-facing description of Lastaar, shared by the MCP server (/mcp), its server card,
 * the API catalog, the OpenAPI document, WebMCP tools and the agent skills index,
 * so every discovery surface describes the same capabilities.
 */

export const AGENT_SERVER = {
  name: "lastaar",
  title: "Lastaar",
  version: "1.0.0",
  description:
    "Read-only tools for Lastaar, a web development, design, SEO/AEO/GEO and ad campaign agency working in English, Persian and Arabic: list services, get plans and prices, and get contact details.",
  protocolVersion: "2025-06-18",
} as const

export const CONTACT = {
  email: "info@lastaar.com",
  phone: "+98 21 2295 4114",
  mobile: "+98 919 927 4196",
  contactPage: (locale: Locale) => `${SITE_URL}${localePrefix(locale)}/contact`,
  address: "No. 50, Mousavi, Heravi, Tehran, Iran",
}

function pickLocale(value: unknown): Locale {
  return typeof value === "string" && isLocale(value) ? value : "en"
}

function serviceSummary(slug: string, locale: Locale) {
  const service = getServiceContent(slug)!
  return {
    slug: service.slug,
    name: services.find((s) => s.slug === service.slug)?.title[locale] ?? localize(service.h1, locale),
    summary: localize(service.intro, locale),
    startingPrice: getStartingPrice(service, locale),
    url: `${SITE_URL}${localePrefix(locale)}/services/${service.slug}`,
  }
}

function serviceDetail(slug: string, locale: Locale) {
  const service = getServiceContent(slug)
  if (!service) return null
  return {
    ...serviceSummary(service.slug, locale),
    includes: service.included.map((item) => ({
      name: localize(item.title, locale),
      description: localize(item.body, locale),
    })),
    plans: service.plans.map((plan) => {
      const price = getPlanPrice(plan, locale)
      return {
        name: localize(plan.name, locale),
        description: localize(plan.description, locale),
        price: [price.label, price.amount, price.suffix].filter(Boolean).join(" "),
        alternative: price.alt,
        features: localizeList(plan.features, locale),
        mostPopular: Boolean(plan.featured),
        addOn: Boolean(plan.addon),
      }
    }),
    plansNote: localize(service.plansNote, locale),
    faqs: service.faqs.map((faq) => ({ question: localize(faq.q, locale), answer: localize(faq.a, locale) })),
  }
}

const localeSchema = {
  type: "string",
  enum: ["en", "fa", "ar"],
  description: "Response language: en (English, prices in USD), fa (Persian, prices in Toman) or ar (Arabic, prices in AED). Defaults to en.",
} as const

/** Tool definitions in MCP `tools/list` shape (also reused for WebMCP). */
export const AGENT_TOOLS = [
  {
    name: "list_services",
    title: "List Lastaar services",
    description: "List the services Lastaar offers, each with a short summary, starting price and page URL.",
    inputSchema: { type: "object", properties: { locale: localeSchema }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_service",
    title: "Get service details and pricing",
    description:
      "Get one Lastaar service in detail: what it includes, every plan with price and features, and FAQs. Use list_services first to get valid slugs.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: serviceContents.map((s) => s.slug),
          description: "Service slug, e.g. web-development, design, seo-aeo-geo or ad-campaigns.",
        },
        locale: localeSchema,
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_contact_info",
    title: "Get Lastaar contact details",
    description: "Get Lastaar's email, phone numbers, address and contact page, to request a proposal or ask a question.",
    inputSchema: { type: "object", properties: { locale: localeSchema }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
] as const

export type AgentToolName = (typeof AGENT_TOOLS)[number]["name"]

/** Runs a tool. Returns structured data, or throws an Error with a user-facing message. */
export function runAgentTool(name: string, args: Record<string, unknown> = {}) {
  const locale = pickLocale(args.locale)
  switch (name) {
    case "list_services":
      return { services: serviceContents.map((s) => serviceSummary(s.slug, locale)) }
    case "get_service": {
      const detail = typeof args.slug === "string" ? serviceDetail(args.slug, locale) : null
      if (!detail) {
        throw new Error(`Unknown service slug. Use one of: ${serviceContents.map((s) => s.slug).join(", ")}.`)
      }
      return detail
    }
    case "get_contact_info":
      return {
        email: CONTACT.email,
        phone: CONTACT.phone,
        mobile: CONTACT.mobile,
        address: CONTACT.address,
        contactPage: CONTACT.contactPage(locale),
        languages: ["English", "Persian", "Arabic"],
      }
    default:
      throw new Error(`Unknown tool: ${name}`)
  }
}

/** SKILL.md documents published under /.well-known/agent-skills/<name>/SKILL.md. */
export const AGENT_SKILLS: Record<string, { description: string; body: string }> = {
  "lastaar-services": {
    description: "Find out what Lastaar offers and what it costs: services, plans, prices and FAQs in English, Persian or Arabic.",
    body: `---
name: lastaar-services
description: Find out what Lastaar offers and what it costs - services, plans, prices and FAQs in English, Persian or Arabic.
---

# Lastaar services and pricing

Lastaar (${SITE_URL}) is a digital agency offering web development, UI/UX and brand design, SEO/AEO/GEO, and Google and Meta ad campaigns. Every service is available in English, Persian and Arabic.

## Fastest: MCP

Connect to the MCP server at \`${SITE_URL}/mcp\` (Streamable HTTP, stateless, no authentication) and call:

- \`list_services\` with optional \`locale\` (\`en\`, \`fa\` or \`ar\`): all services with starting prices.
- \`get_service\` with \`slug\` and optional \`locale\`: inclusions, every plan with price and features, and FAQs.

Server card: ${SITE_URL}/.well-known/mcp/server-card.json

## Without MCP

Request any page with \`Accept: text/markdown\` to get Markdown instead of HTML:

- Services overview: ${SITE_URL}/services
- Service pages: ${SITE_URL}/services/web-development, /services/design, /services/seo-aeo-geo, /services/ad-campaigns
- English pages have no prefix. Add \`/fa\` or \`/ar\` for Persian or Arabic (e.g. ${SITE_URL}/fa/services). English prices are in USD, Persian in Toman, Arabic in AED.

A site summary is at ${SITE_URL}/llms.txt.

## Notes

- Listed prices are starting points. The final price is fixed in a written proposal after a free scoping call.
- Ad spend is never included in ad management fees.
`,
  },
  "contact-lastaar": {
    description: "Contact Lastaar to request a proposal or ask a question, by email, phone or the contact form.",
    body: `---
name: contact-lastaar
description: Contact Lastaar to request a proposal or ask a question, by email, phone or the contact form.
---

# Contact Lastaar

- Email: ${CONTACT.email}
- Phone: ${CONTACT.phone}
- Mobile and WhatsApp: ${CONTACT.mobile}
- Address: ${CONTACT.address}
- Contact form: ${SITE_URL}/contact (also /fa/contact and /ar/contact)

The contact form is exposed to browser agents through WebMCP as the \`request_proposal\` tool. Required fields: name, company, email, phone and message. Only submit it when the user has asked you to and has supplied these details.

The MCP tool \`get_contact_info\` at ${SITE_URL}/mcp returns the same details.

After contact, Lastaar replies with a scoping call and a written proposal with scope, timeline and a fixed price.
`,
  },
}

export function skillDigest(body: string) {
  return `sha256:${createHash("sha256").update(body, "utf8").digest("hex")}`
}

export const AGENT_LINKS = {
  apiCatalog: "/.well-known/api-catalog",
  openapi: "/.well-known/openapi.json",
  serverCard: "/.well-known/mcp/server-card.json",
  skillsIndex: "/.well-known/agent-skills/index.json",
  llms: "/llms.txt",
  aiCatalog: "/.well-known/ai-catalog.json",
  mcp: "/mcp",
  health: "/healthz",
}

/** Key facts shared by llms.txt and llms-full.txt (keep in sync with the Organization schema). */
export const KEY_FACTS = [
  "Name: Lastaar (Persian/Arabic: لستار)",
  "What: digital agency for web development, UI/UX and brand design, SEO/AEO/GEO, and Google and Meta ad campaigns",
  "Founded: 2020",
  "Track record: 60+ websites, stores and web apps delivered",
  "Languages: English, Persian and Arabic (including right-to-left sites)",
  "Headquarters: No. 50, Mousavi St., Heravi, Tehran, Iran",
  "Other listed offices: Muscat, Oman; Menlo Park, California, USA",
  `Contact: ${CONTACT.email}, ${CONTACT.phone}, WhatsApp ${CONTACT.mobile}`,
  "Prices: English pages in USD, Persian in Toman, Arabic in AED; final price fixed in a written proposal",
]

/** Full Markdown context for /llms-full.txt: facts plus every service with plans, prices and FAQs. */
export function buildLlmsFullText() {
  const sections = serviceContents.map((s) => {
    const d = serviceDetail(s.slug, "en")!
    const plans = d.plans
      .map((p) => `- **${p.name}**: ${p.price}${p.alternative ? ` (${p.alternative})` : ""}. ${p.description}${p.features.length ? `\n  - ${p.features.join("\n  - ")}` : ""}`)
      .join("\n")
    const faqs = d.faqs.map((f) => `**${f.question}**\n${f.answer}`).join("\n\n")
    return `## ${d.name}

URL: ${d.url}
Starting price: ${d.startingPrice}

${d.summary}

### What's included

${d.includes.map((i) => `- **${i.name}**: ${i.description}`).join("\n")}

### Plans

${plans}

${d.plansNote}

### FAQ

${faqs}`
  })

  return `# Lastaar: full context for AI systems

> Lastaar is a digital agency that designs and builds websites and web apps and runs SEO, AEO/GEO and Google and Meta ad campaigns, in English, Persian and Arabic.

## Key facts

${KEY_FACTS.map((f) => `- ${f}`).join("\n")}

Persian pages live under ${SITE_URL}/fa and Arabic under ${SITE_URL}/ar. Any page is available as Markdown with \`Accept: text/markdown\`. A read-only MCP server is at ${SITE_URL}/mcp.

${sections.join("\n\n")}
`
}
