import { AGENT_SKILLS } from "@/lib/agent"

export const dynamic = "force-static"

export function generateStaticParams() {
  return Object.keys(AGENT_SKILLS).map((name) => ({ name }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const skill = AGENT_SKILLS[name]
  if (!skill) return new Response("Not found", { status: 404 })
  return new Response(skill.body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
