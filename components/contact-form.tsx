"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { submitLead, type LeadState } from "@/app/actions"
import { trackEvent } from "@/lib/analytics"
import { useLocale } from "@/components/locale-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PhoneInput } from "@/components/ui/phone-input"
import { Textarea } from "@/components/ui/textarea"


/** Declarative WebMCP attributes (https://github.com/webmachinelearning/webmcp). Not in React's DOM types yet. */
function webMcpAttrs(attrs: { toolname?: string; tooldescription?: string; toolparamdescription?: string }) {
  return attrs as Record<string, string>
}

export function ContactForm({
  id = "contact",
  bare = false,
  title,
  subtitle,
  nameLabel,
  namePlaceholder,
  companyLabel,
  companyPlaceholder,
  emailLabel,
  emailPlaceholder,
  phoneLabel,
  messageLabel,
  messagePlaceholder,
  send,
  success,
  onSuccess,
  formName = "contact",
  services,
  defaultService,
  serviceFromQuery,
  serviceLabel,
  serviceNotSure,
  sending,
  error,
}: {
  id?: string
  /** When true, renders only the form (no outer section/card/glows) so it can be embedded, e.g. in a dialog. */
  bare?: boolean
  title: string
  subtitle: string
  nameLabel: string
  namePlaceholder: string
  companyLabel: string
  companyPlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  phoneLabel: string
  messageLabel: string
  messagePlaceholder: string
  send: string
  success: string
  onSuccess?: () => void
  /** Sent to GA4 as form_name on generate_lead. */
  formName?: string
  /** Optional service picker. Leave out `services` to hide it (e.g. in the plan dialog). */
  services?: { value: string; label: string }[]
  defaultService?: string
  /** Preselect the service from ?service=<slug> (read in the browser so the page can be cached). */
  serviceFromQuery?: boolean
  serviceLabel?: string
  serviceNotSure?: string
  sending?: string
  error?: string
}) {
  const { locale } = useLocale()
  const pathname = usePathname()
  const [phone, setPhone] = useState("")
  const formRef = useRef<HTMLFormElement>(null)
  const serviceRef = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    if (!serviceFromQuery || !serviceRef.current) return
    const requested = new URLSearchParams(window.location.search).get("service")
    if (requested && services?.some((s) => s.value === requested)) serviceRef.current.value = requested
  }, [serviceFromQuery, services])
  const [state, formAction, pending] = useActionState<LeadState, FormData>(submitLead, { status: "idle" })

  useEffect(() => {
    if (state.status !== "ok") return
    // Successful submit only; the honeypot also returns "ok", so skip bots that filled it.
    // No field values are sent to GA.
    const honeypot = formRef.current?.elements.namedItem("website")
    if (!(honeypot instanceof HTMLInputElement && honeypot.value)) {
      trackEvent("generate_lead", { form_name: formName, page_location: window.location.href })
    }
    formRef.current?.reset()
    setPhone("")
    onSuccess?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  const phoneCountry = locale === "fa" ? "ir" : locale === "ar" ? "ae" : "us"

  const form = (
    <form
      ref={formRef}
      action={formAction}
      className="relative z-0 space-y-4"
      {...webMcpAttrs({
        toolname: "request_proposal",
        tooldescription:
          "Send Lastaar a project enquiry or proposal request. Only submit when the user asked you to and provided their details.",
      })}
    >
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={pathname ?? ""} />
      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor={`${id}-name`} className="text-sm font-medium">
            {nameLabel}
          </label>
          <Input id={`${id}-name`} name="name" required placeholder={namePlaceholder} {...webMcpAttrs({ toolparamdescription: "Full name of the person making the request" })} />
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-company`} className="text-sm font-medium">
            {companyLabel}
          </label>
          <Input id={`${id}-company`} name="company" required placeholder={companyPlaceholder} {...webMcpAttrs({ toolparamdescription: "Company or brand name" })} />
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor={`${id}-email`} className="text-sm font-medium">
          {emailLabel}
        </label>
        <Input id={`${id}-email`} name="email" type="email" required placeholder={emailPlaceholder} {...webMcpAttrs({ toolparamdescription: "Email address for the reply" })} />
      </div>
      <div className="grid gap-2">
        <label htmlFor={`${id}-phone`} className="text-sm font-medium">
          {phoneLabel}
        </label>
        <PhoneInput
          defaultCountry={phoneCountry}
          value={phone}
          onChange={setPhone}
          forceDialCode
          inputProps={{
            id: `${id}-phone`,
            name: "phone",
            required: true,
            "aria-label": phoneLabel,
            ...webMcpAttrs({ toolparamdescription: "Phone number with country code, e.g. +971501234567" }),
          }}
        />
      </div>
      {services?.length ? (
        <div className="grid gap-2">
          <label htmlFor={`${id}-service`} className="text-sm font-medium">
            {serviceLabel ?? "Service"}
          </label>
          <select
            ref={serviceRef}
            id={`${id}-service`}
            name="service"
            defaultValue={defaultService ?? "not-sure"}
            className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
            {...webMcpAttrs({ toolparamdescription: "Which service the enquiry is about" })}
          >
            {services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
            <option value="not-sure">{serviceNotSure ?? "Not sure yet"}</option>
          </select>
        </div>
      ) : null}
      <div className="grid gap-2">
        <label htmlFor={`${id}-message`} className="text-sm font-medium">
          {messageLabel}
        </label>
        <Textarea id={`${id}-message`} name="message" required rows={5} placeholder={messagePlaceholder} {...webMcpAttrs({ toolparamdescription: "What the user needs: service, goals, timeline and budget if known" })} />
      </div>
      <Button type="submit" className="w-full sm:w-auto" disabled={pending} aria-disabled={pending}>
        {pending ? sending ?? "Sending…" : send}
      </Button>
      <div aria-live="polite">
        {state.status === "ok" ? (
          <p className="flex items-center gap-2 pt-2 text-sm text-green-700 dark:text-green-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
            {success}
          </p>
        ) : null}
        {state.status === "invalid" || state.status === "error" ? (
          <p role="alert" className="pt-2 text-sm text-red-600 dark:text-red-400">
            {error ?? "Your message couldn't be sent. Please try again."}
          </p>
        ) : null}
      </div>
    </form>
  )

  if (bare) {
    return (
      <div className="relative rounded-3xl border bg-card p-6 shadow-sm backdrop-blur md:p-8">
        {/* Use an opaque card in dialogs, with stronger glows so the overlay does not mute them. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
        </div>
        <div className="relative flex flex-col gap-8">
          <div className="relative z-20">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
          </div>
          {form}
        </div>
      </div>
    )
  }

  return (
    <section id={id} className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="relative mx-auto max-w-2xl rounded-3xl border bg-card/60 p-6 shadow-sm backdrop-blur md:p-8">
          {/* Clip glows only so the phone country list can overflow without hiding the heading */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
          >
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          </div>
          <div className="relative flex flex-col gap-8">
            <div className="relative z-20">
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-2 text-muted-foreground">{subtitle}</p>
            </div>
            {form}
          </div>
        </div>
      </div>
    </section>
  )
}
