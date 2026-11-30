// Edge-safe constants shared by middleware.ts and the agent routes (no Node-only imports here).

/** Set on the internal self-fetch from /agent-md so middleware does not rewrite it back to Markdown. */
export const AGENT_MARKDOWN_HEADER = "x-agent-markdown"

/** Page path the Markdown route should render; set by middleware on the rewritten request. */
export const AGENT_MARKDOWN_PATH_HEADER = "x-agent-markdown-path"

/** RFC 8288 Link header for the homepage: points agents at machine-readable resources. */
export const AGENT_LINK_HEADER = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</.well-known/openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</.well-known/agent-skills/lastaar-services/SKILL.md>; rel="service-doc"; type="text/markdown"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
].join(", ")

/** Locale of the requested page, set by middleware and read by the root layout for <html lang dir>. */
export const LOCALE_HEADER = "x-page-locale"
