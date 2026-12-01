"use client"

import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"

/** Sends phone_click / email_click to GA4 for tel: and mailto: links anywhere on the page.
 *  wa.me and t.me links are left out: GA enhanced measurement already records them as outbound clicks. */
export function ContactEventTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const link = target.closest<HTMLAnchorElement>('a[href^="tel:"], a[href^="mailto:"]')
      if (!link) return
      const href = link.getAttribute("href") ?? ""
      trackEvent(href.startsWith("tel:") ? "phone_click" : "email_click", {
        link_url: href,
        page_location: window.location.href,
      })
    }

    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return null
}
