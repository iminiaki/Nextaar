"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "./mode-toggle"
import { LanguageSwitcher } from "./language-switcher"
import { ChevronDown, Menu, XIcon } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { isRTL, type Locale } from "@/lib/i18n"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"
import { localePrefix } from "@/lib/locale-path"
import { MegaMenuPanel, MEGA_MENU_COPY } from "@/components/mega-menu"
import type { MegaMenuService } from "@/lib/services"

export function Navbar({
  locale,
  nav,
  megaMenu,
}: {
  locale: Locale
  nav: { home: string; about: string; services: string; portfolio: string; blog: string; contact: string; nextaar: string; }
  megaMenu: MegaMenuService[]
}) {
  const base = localePrefix(locale)
  const home = base || "/"
  const rtl = locale ? isRTL(locale) : false
  const pathname = usePathname()
  const [isSticky, setIsSticky] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [servicesMenuTop, setServicesMenuTop] = useState(72)
  const navRef = useRef<HTMLDivElement | null>(null)
  const headerRef = useRef<HTMLElement | null>(null)
  const servicesWrapRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [indicator, setIndicator] = useState<{ left: number; top: number; visible: boolean }>(
    { left: 0, top: 0, visible: false }
  )
  const servicesTriggerRef = useRef<HTMLAnchorElement | null>(null)
  // Set when Escape returns focus to the trigger, so that focus does not reopen the menu.
  const skipFocusOpenRef = useRef(false)
  const menuCopy = MEGA_MENU_COPY[locale] ?? MEGA_MENU_COPY.en

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setIsServicesOpen(true)
  }

  const closeServicesMenuSoon = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => {
      setIsServicesOpen(false)
      closeTimerRef.current = null
    }, 140)
  }

  // Close after navigating, and on Escape (returning focus to the trigger).
  useEffect(() => {
    setIsServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isServicesOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsServicesOpen(false)
      skipFocusOpenRef.current = true
      servicesTriggerRef.current?.focus()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isServicesOpen])

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!servicesWrapRef.current) return
      if (!servicesWrapRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false)
      }
    }
    window.addEventListener("mousedown", onPointerDown)
    return () => {
      window.removeEventListener("mousedown", onPointerDown)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const updateMenuTop = () => {
      if (!headerRef.current) return
      const rect = headerRef.current.getBoundingClientRect()
      setServicesMenuTop(rect.bottom + 8)
    }

    updateMenuTop()
    window.addEventListener("resize", updateMenuTop, { passive: true })
    window.addEventListener("scroll", updateMenuTop, { passive: true })
    return () => {
      window.removeEventListener("resize", updateMenuTop)
      window.removeEventListener("scroll", updateMenuTop)
    }
  }, [isSticky])

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 90)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isActiveExact = (href: string) => pathname === href
  const isActiveStartsWith = (href: string) => pathname === href || pathname.startsWith(href + "/")

  useEffect(() => {
    const updateIndicator = () => {
      const headerElement = headerRef.current
      const navElement = navRef.current
      if (!headerElement || !navElement) {
        setIndicator((prev) => ({ ...prev, visible: false }))
        return
      }

      const activeLink: HTMLElement | null = navElement.querySelector(
        '[aria-current="page"]'
      )
      if (!activeLink) {
        setIndicator((prev) => ({ ...prev, visible: false }))
        return
      }

      const linkRect = activeLink.getBoundingClientRect()
      const headerRect = headerElement.getBoundingClientRect()

      const left = linkRect.left + linkRect.width / 2
      // Place near the bottom of the header so it feels "under" the nav item
      const top = headerRect.top + headerRect.height - 8 // 8px padding from bottom

      setIndicator({ left, top, visible: true })
    }

    updateIndicator()
    window.addEventListener("resize", updateIndicator, { passive: true })
    window.addEventListener("scroll", updateIndicator, { passive: true })
    return () => {
      window.removeEventListener("resize", updateIndicator)
      window.removeEventListener("scroll", updateIndicator)
    }
  }, [pathname])
  return (
    <>
    <header
      ref={headerRef}
      className={cn(
        // Matches the content width of the page's `container px-4` sections (xl: 80rem, 2xl: 96rem, minus padding).
        "z-30 max-w-[78rem] 2xl:max-w-[94rem] w-[calc(100%-2rem)] mx-auto",
        !isSticky && "absolute inset-x-0 top-0",
        isSticky && "fixed top-2 inset-x-0 border backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm rounded-2xl",
      )}
      dir="ltr"
      data-sticky={isSticky ? "true" : undefined}
    >
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3 ">
        <div className="flex items-center gap-3 w-12 md:w-16">
          <Link href={home} className="font-semibold">
            <Image src="/lastaar-logo.png" alt="Lastaar" width={64} height={64} />
          </Link>
        </div>
        <nav ref={navRef} className="hidden items-center gap-6 md:flex" dir={rtl ? "rtl" : "ltr"}>
          <Link
            href={`${base}`}
            className={cn(
              "text-sm hover:text-foreground",
              isActiveExact(home) ? "text-foreground" : "text-muted-foreground"
            )}
            aria-current={isActiveExact(home) ? "page" : undefined}
          >
            {nav.home}
          </Link>
          <div
            ref={servicesWrapRef}
            className="relative"
            onPointerEnter={openServicesMenu}
            onPointerLeave={closeServicesMenuSoon}
          >
            <Link
              href={`${base}/services`}
              className={cn(
                "inline-flex items-center gap-1.5 text-sm hover:text-foreground",
                isActiveStartsWith(`${base}/services`) ? "text-foreground" : "text-muted-foreground"
              )}
              aria-current={isActiveStartsWith(`${base}/services`) ? "page" : undefined}
              aria-haspopup="true"
              aria-expanded={isServicesOpen}
              aria-controls="services-mega-menu"
              ref={servicesTriggerRef}
              onFocus={() => {
                if (skipFocusOpenRef.current) {
                  skipFocusOpenRef.current = false
                  return
                }
                openServicesMenu()
              }}
            >
              {nav.services}
              <ChevronDown
                className={cn("h-3.5 w-3.5 transition-transform duration-200", isServicesOpen && "rotate-180")}
              />
            </Link>

            <div
              className={cn(
                "fixed left-1/2 z-40 w-[min(94vw,920px)] -translate-x-1/2 transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none",
                isServicesOpen
                  ? "pointer-events-auto visible translate-y-0 opacity-100"
                  : "pointer-events-none invisible -translate-y-1 opacity-0"
              )}
              style={{ top: servicesMenuTop }}
              onPointerEnter={openServicesMenu}
              onPointerLeave={closeServicesMenuSoon}
            >
              <MegaMenuPanel
                id="services-mega-menu"
                locale={locale}
                rtl={rtl}
                base={base}
                services={megaMenu}
                onNavigate={() => setIsServicesOpen(false)}
              />
            </div>
          </div>
          <Link
            href={`${base}/portfolio`}
            className={cn(
              "text-sm hover:text-foreground",
              isActiveStartsWith(`${base}/portfolio`) ? "text-foreground" : "text-muted-foreground"
            )}
            aria-current={isActiveStartsWith(`${base}/portfolio`) ? "page" : undefined}
          >
            {nav.portfolio}
          </Link>
          <Link
            href={`${base}/blog`}
            className={cn(
              "text-sm hover:text-foreground",
              isActiveStartsWith(`${base}/blog`) ? "text-foreground" : "text-muted-foreground"
            )}
            aria-current={isActiveStartsWith(`${base}/blog`) ? "page" : undefined}
          >
            {nav.blog}
          </Link>
          <Link
            href={`${base}/about`}
            className={cn(
              "text-sm hover:text-foreground",
              isActiveStartsWith(`${base}/about`) ? "text-foreground" : "text-muted-foreground"
            )}
            aria-current={isActiveStartsWith(`${base}/about`) ? "page" : undefined}
          >
            {nav.about}
          </Link>
          <Link
            href={`${base}/contact`}
            className={cn(
              "text-sm hover:text-foreground",
              isActiveStartsWith(`${base}/contact`) ? "text-foreground" : "text-muted-foreground"
            )}
            aria-current={isActiveStartsWith(`${base}/contact`) ? "page" : undefined}
          >
            {nav.contact}
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden order-1"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side={rtl ? "right" : "left" } className="p-0">
              <div className="p-4 border-b flex items-center justify-between">
                <Link href={home} className="flex items-center gap-2">
                  <Image src="/lastaar-logo.png" alt="Lastaar" width={40} height={40} />
                  <span className="font-semibold">{nav.nextaar}</span>
                </Link>
                <SheetClose className="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary  top-4 ltr:right-4 rtl:left-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
          <XIcon className="size-4" />
          <span className="sr-only">Close</span>
        </SheetClose>
              </div>
              <nav className="flex flex-col gap-1 p-2">
                <SheetClose asChild>
                  <Link
                    href={`${base}`}
                    className={cn(
                      "rounded-md px-3 py-2 text-base",
                      isActiveExact(home)
                        ? `bg-accent/80 text-foreground before:absolute ${rtl ? "before:-right-1" : "before:-left-1"} before:bg-[#a30098] before:w-2 before:h-6 before:-z-10 before:rounded`
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                    aria-current={isActiveExact(home) ? "page" : undefined}
                  >
                    {nav.home}
                  </Link>
                </SheetClose>
                <details className="group/services rounded-md" open={isActiveStartsWith(`${base}/services`)}>
                  <summary
                    className={cn(
                      "flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-2 text-base [&::-webkit-details-marker]:hidden",
                      isActiveStartsWith(`${base}/services`)
                        ? "bg-accent/80 text-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {nav.services}
                    <ChevronDown className="h-4 w-4 transition-transform group-open/services:rotate-180" aria-hidden />
                  </summary>
                  <ul className="mt-1 space-y-0.5 ps-3">
                    {megaMenu.map((service) => (
                      <li key={service.slug}>
                        <SheetClose asChild>
                          <Link
                            href={service.href}
                            className="flex items-baseline justify-between gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                            aria-current={pathname === service.href ? "page" : undefined}
                          >
                            <span>{service.title}</span>
                            <span className="shrink-0 text-[11px] font-medium text-brand-accent">{service.startingPrice}</span>
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                    <li>
                      <SheetClose asChild>
                        <Link
                          href={`${base}/services`}
                          className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
                        >
                          {menuCopy.viewAll}
                        </Link>
                      </SheetClose>
                    </li>
                  </ul>
                </details>
                <SheetClose asChild>
                  <Link
                    href={`${base}/portfolio`}
                    className={cn(
                      "rounded-md px-3 py-2 text-base",
                      isActiveStartsWith(`${base}/portfolio`)
                                              ? `bg-accent/80 text-foreground before:absolute ${rtl ? "before:-right-1" : "before:-left-1"} before:bg-[#a30098] before:w-2 before:h-6 before:-z-10 before:rounded`

                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                    aria-current={isActiveStartsWith(`${base}/portfolio`) ? "page" : undefined}
                  >
                    {nav.portfolio}
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href={`${base}/blog`}
                    className={cn(
                      "rounded-md px-3 py-2 text-base",
                      isActiveStartsWith(`${base}/blog`)
                                              ? `bg-accent/80 text-foreground before:absolute ${rtl ? "before:-right-1" : "before:-left-1"} before:bg-[#a30098] before:w-2 before:h-6 before:-z-10 before:rounded`

                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                    aria-current={isActiveStartsWith(`${base}/blog`) ? "page" : undefined}
                  >
                    {nav.blog}
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href={`${base}/about`}
                    className={cn(
                      "rounded-md px-3 py-2 text-base",
                      isActiveStartsWith(`${base}/about`)
                                              ? `bg-accent/80 text-foreground before:absolute ${rtl ? "before:-right-1" : "before:-left-1"} before:bg-[#a30098] before:w-2 before:h-6 before:-z-10 before:rounded`

                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                    aria-current={isActiveStartsWith(`${base}/about`) ? "page" : undefined}
                  >
                    {nav.about}
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href={`${base}/contact`}
                    className={cn(
                      "rounded-md px-3 py-2 text-base",
                      isActiveStartsWith(`${base}/contact`)
                                              ? `bg-accent/80 text-foreground before:absolute ${rtl ? "before:-right-1" : "before:-left-1"} before:bg-[#a30098] before:w-2 before:h-6 before:-z-10 before:rounded`

                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                    aria-current={isActiveStartsWith(`${base}/contact`) ? "page" : undefined}
                  >
                    {nav.contact}
                  </Link>
                </SheetClose>
              </nav>
              <div className="p-4 border-t flex items-center gap-2">
                <LanguageSwitcher locale={locale} />
                <ModeToggle />
                <SheetClose asChild>
                  <Link href={`${base}/contact`} className="ml-auto">
                    <Button className="w-full">{nav.contact}</Button>
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
          <LanguageSwitcher locale={locale} />
          <ModeToggle />
          <Link href={`${base}/contact`} className="hidden md:inline-flex ">
            <Button>{nav.contact}</Button>
          </Link>
        </div>
      </div>
    </header>
    {/* Active item indicator behind the blurred header (desktop only) */}
    {indicator.visible && isSticky ? (
      <div
        aria-hidden
        className="hidden md:block fixed pointer-events-none z-10"
        style={{ left: indicator.left, top: indicator.top }}
      >
        <span className="block h-2 w-6 -translate-x-1/2 translate-y-0.5 rounded-sm bg-primary" />
      </div>
    ) : null}
    </>
  )
}
