// RFC 9116 security contact. Renew "Expires" before it passes.
export const dynamic = "force-static"

export function GET() {
  const body = [
    "Contact: mailto:info@lastaar.com",
    "Expires: 2027-11-30T00:00:00.000Z",
    "Preferred-Languages: en, fa, ar",
    "Canonical: https://lastaar.com/.well-known/security.txt",
    "",
  ].join("\n")
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
