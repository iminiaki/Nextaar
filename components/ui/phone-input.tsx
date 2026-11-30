"use client"

import { lazy, Suspense, useEffect, useState } from "react"
import type { PhoneInputProps } from "./phone-input-impl"
import { cn } from "@/lib/utils"

export type { PhoneInputProps }

// The country picker renders ~220 flag images and ships its own stylesheet. Loading it after
// hydration keeps both out of the server HTML and off the render-blocking CSS path.
const PhoneInputImpl = lazy(() => import("./phone-input-impl"))

/** Plain field with the same box and name, used until the picker loads (and without JS). */
function PhoneFallback({ className, inputProps, value, onChange }: PhoneInputProps) {
  const { className: inputClassName, ...rest } = inputProps ?? {}
  return (
    <div
      dir="ltr"
      className={cn(
        "relative flex w-full min-w-0 rounded-md border border-input bg-transparent shadow-xs dark:bg-input/30",
        className
      )}
    >
      <span aria-hidden className="flex h-9 shrink-0 items-center border-e border-input px-4 text-sm text-muted-foreground">
        +
      </span>
      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        {...rest}
        value={value ?? ""}
        onChange={(event) => onChange?.(event.target.value, {} as never)}
        className={cn(
          "h-9 min-h-9 w-full min-w-0 bg-transparent px-3 text-left text-base text-foreground outline-none placeholder:text-muted-foreground md:text-sm",
          inputClassName
        )}
      />
    </div>
  )
}

function PhoneInput(props: PhoneInputProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <PhoneFallback {...props} />
  return (
    <Suspense fallback={<PhoneFallback {...props} />}>
      <PhoneInputImpl {...props} />
    </Suspense>
  )
}

export { PhoneInput }
