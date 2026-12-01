// GA4 is loaded by components/google-tag.tsx, which also declares window.gtag.
// Never pass form field values or other personal data in params.
export type AnalyticsParams = Record<string, string | number | boolean | undefined>

export function trackEvent(name: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return
  window.gtag?.("event", name, params)
}
