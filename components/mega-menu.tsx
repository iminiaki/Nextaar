"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Locale } from "@/lib/i18n"
import type { MegaMenuService } from "@/lib/services"

const COPY: Record<Locale, { label: string; ctaTitle: string; ctaBody: string; cta: string; viewAll: string }> = {
  en: {
    label: "Services",
    ctaTitle: "Not sure where to start?",
    ctaBody: "Get a written proposal with scope, timeline and a fixed price.",
    cta: "Get a free proposal",
    viewAll: "All services",
  },
  fa: {
    label: "خدمات",
    ctaTitle: "نمی‌دانید از کجا شروع کنید؟",
    ctaBody: "پروپوزال مکتوب با محدوده کار، زمان‌بندی و قیمت قطعی دریافت کنید.",
    cta: "دریافت پروپوزال رایگان",
    viewAll: "همه خدمات",
  },
  ar: {
    label: "الخدمات",
    ctaTitle: "لست متأكداً من أين تبدأ؟",
    ctaBody: "احصل على عرض مكتوب بالنطاق والجدول الزمني وسعر ثابت.",
    cta: "احصل على عرض مجاني",
    viewAll: "كل الخدمات",
  },
}

export function MegaMenuPanel({
  id,
  locale,
  rtl,
  base,
  services,
  onNavigate,
}: {
  id: string
  locale: Locale
  rtl: boolean
  base: string
  services: MegaMenuService[]
  onNavigate: () => void
}) {
  const t = COPY[locale] ?? COPY.en

  return (
    <div
      id={id}
      role="region"
      aria-label={t.label}
      dir={rtl ? "rtl" : "ltr"}
      className="overflow-hidden rounded-3xl border bg-background/95 shadow-2xl shadow-black/10 backdrop-blur-xl dark:shadow-black/40"
    >
      <div className="grid lg:grid-cols-12">
        <ul className="grid gap-1 p-3 sm:grid-cols-2 lg:col-span-8">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                onClick={onNavigate}
                className="group flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-accent/60 focus-visible:bg-accent/60"
              >
                <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border bg-[#070718]">
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover object-right transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : null}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{service.title}</span>
                  <span className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{service.summary}</span>
                  <span className="mt-1 block text-[11px] font-medium text-brand-accent">{service.startingPrice}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col justify-center gap-3 border-t bg-muted/40 p-5 lg:col-span-4 lg:border-s lg:border-t-0">
          <p className="text-sm font-semibold text-foreground">{t.ctaTitle}</p>
          <p className="text-xs leading-6 text-muted-foreground">{t.ctaBody}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button asChild size="sm">
              <Link href={`${base}/contact`} onClick={onNavigate}>
                {t.cta}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
            <Link
              href={`${base}/services`}
              onClick={onNavigate}
              className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-brand-accent"
            >
              {t.viewAll}
              <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export const MEGA_MENU_COPY = COPY
