import { buildLlmsFullText } from "@/lib/agent"

// Long-form companion to /llms.txt: key facts and every service with plans, prices and FAQs.
export const dynamic = "force-static"

export function GET() {
  return new Response(buildLlmsFullText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  })
}
