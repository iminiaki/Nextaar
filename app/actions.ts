"use server"

import { getPayloadClient } from "@/lib/payload-queries"

/**
 * Form handlers. Both write through Payload's local API with overrideAccess, so the
 * Leads and Subscribers collections stay closed to the public REST/GraphQL API.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SERVICES = new Set(["web-development", "design", "seo-aeo-geo", "ad-campaigns", "not-sure"])
const LOCALES = new Set(["en", "fa", "ar"])

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "").trim().slice(0, max)
}

export type LeadState = { status: "idle" | "ok" | "invalid" | "error" }

export async function submitLead(_: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (field(formData, "website", 200)) return { status: "ok" }

  const name = field(formData, "name", 120)
  const email = field(formData, "email", 200)
  const message = field(formData, "message", 5000)
  if (!name || !EMAIL.test(email) || message.length < 2) return { status: "invalid" }

  const service = field(formData, "service", 40)
  const locale = field(formData, "locale", 5)
  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: "leads" as any,
      overrideAccess: true,
      data: {
        status: "new",
        name,
        email,
        message,
        company: field(formData, "company", 160) || undefined,
        phone: field(formData, "phone", 40) || undefined,
        service: SERVICES.has(service) ? service : undefined,
        locale: LOCALES.has(locale) ? locale : undefined,
        source: field(formData, "source", 300) || undefined,
      } as any,
    })
    return { status: "ok" }
  } catch (error) {
    console.error("[submitLead]", error)
    return { status: "error" }
  }
}

export async function subscribeEmail(_: { ok: boolean; message: string }, formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase().slice(0, 200)
  if (!EMAIL.test(email)) return { ok: false, message: "error" }
  const locale = String(formData.get("locale") || "")
  try {
    const payload = await getPayloadClient()
    const existing = await payload.find({
      collection: "subscribers" as any,
      where: { email: { equals: email } },
      limit: 1,
      overrideAccess: true,
    })
    if (existing.totalDocs === 0) {
      await payload.create({
        collection: "subscribers" as any,
        overrideAccess: true,
        data: { email, locale: LOCALES.has(locale) ? locale : undefined } as any,
      })
    }
    return { ok: true, message: "ok" }
  } catch (error) {
    console.error("[subscribeEmail]", error)
    return { ok: false, message: "error" }
  }
}
