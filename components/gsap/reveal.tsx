"use client"

import type React from "react"

import { useLayoutEffect, useRef } from "react"
import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  y?: number
  duration?: number
  /** When true, animates each `[data-animate]` descendant with stagger (same trigger = container). */
  staggerChildren?: boolean
  stagger?: number
  className?: string
  /**
   * Viewport line (as "top N%") the container must cross before it animates in.
   * Kept compatible with the old ScrollTrigger-based API; only the percentage is used.
   */
  start?: string
  /** @deprecated Ignored. Kept so existing call sites compile. */
  end?: string
  /** @deprecated Ignored. Reveals are always one-shot. */
  toggleActions?: string
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

function startRatio(start: string) {
  const match = /(\d+(?:\.\d+)?)%/.exec(start)
  const pct = match ? Number(match[1]) : 78
  return Math.min(1, Math.max(0, pct / 100))
}

/**
 * Fade-and-rise reveal on scroll, without GSAP.
 *
 * Content is fully visible in the server HTML. Only containers that start below
 * the fold are hidden (just before first paint, in a layout effect), so above-the-fold
 * content such as a hero never waits for JavaScript. That keeps LCP fast and the page
 * readable with JavaScript disabled or for crawlers.
 */
export function RevealOnScroll({
  children,
  y = 18,
  duration = 0.45,
  staggerChildren = false,
  stagger = 0.08,
  className,
  start = "top 78%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (typeof IntersectionObserver === "undefined") return

    const targets: HTMLElement[] = staggerChildren
      ? Array.from(el.querySelectorAll<HTMLElement>("[data-animate]"))
      : [el]
    if (targets.length === 0) return

    const line = startRatio(start)
    // Already on screen at load: leave it alone so it paints immediately.
    if (el.getBoundingClientRect().top < window.innerHeight * line) return

    for (const target of targets) {
      target.style.opacity = "0"
      target.style.transform = `translate3d(0, ${y}px, 0)`
    }

    let frame = 0
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        frame = requestAnimationFrame(() => {
          targets.forEach((target, index) => {
            const delay = staggerChildren ? index * stagger : 0
            target.style.transition = `opacity ${duration}s ${EASE} ${delay}s, transform ${duration}s ${EASE} ${delay}s`
            target.style.opacity = "1"
            target.style.transform = "none"
          })
        })
      },
      { rootMargin: `0px 0px -${Math.round((1 - line) * 100)}% 0px` },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      for (const target of targets) {
        target.style.opacity = ""
        target.style.transform = ""
        target.style.transition = ""
      }
    }
  }, [y, duration, staggerChildren, stagger, start])

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}
