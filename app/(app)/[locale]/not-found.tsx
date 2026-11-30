import type { Metadata } from "next"
import { NotFoundPage } from "@/components/not-found-page"

// Missing pages must not inherit the locale homepage's canonical, hreflang or "index" robots.
export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Lastaar" },
  robots: { index: false, follow: true },
  alternates: { canonical: null, languages: {} },
}

export default function LocaleNotFound() {
  return <NotFoundPage />
}
