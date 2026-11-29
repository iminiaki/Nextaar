import { AGENT_SKILLS, skillDigest } from "@/lib/agent"
import { SITE_URL } from "@/lib/seo-schema"

// Agent Skills discovery index (v0.2.0). Digests are computed from the exact bytes served
// by ./[name]/SKILL.md, so they always match.
export const dynamic = "force-static"

export function GET() {
  return Response.json(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: Object.entries(AGENT_SKILLS).map(([name, skill]) => ({
        name,
        type: "skill-md",
        description: skill.description,
        url: `${SITE_URL}/.well-known/agent-skills/${name}/SKILL.md`,
        digest: skillDigest(skill.body),
      })),
    },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } }
  )
}
