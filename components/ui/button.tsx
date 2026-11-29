"use client"

import * as React from "react"
import { Slot, Slottable } from "@radix-ui/react-slot"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { GlowLayers, useGlow, type GlowTrigger } from "@/components/ui/glow-button"
import { buttonVariants } from "@/components/ui/button-variants"

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /**
     * Rim-light behaviour for the default (glow) variant. "hover" (default) shows a still glow and animates
     * on hover/focus; "always" loops while on screen; keep "always" to one hero CTA per view for performance.
     */
    glow?: GlowTrigger
    /** Override the glow tints as [blue, magenta] hex. Defaults to the Lastaar brand colours. */
    glowColors?: [string, string]
  }

function Button({ className, variant, size, asChild = false, glow = "hover", glowColors, ref, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button"
  const tier = variant ?? "default"
  const isGlow = tier === "default" || tier === "secondary" || tier === "outline"
  const local = React.useRef<HTMLElement | null>(null)

  const setRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      local.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) (ref as React.RefObject<HTMLButtonElement | null>).current = node
    },
    [ref]
  )

  useGlow(local, { trigger: glow, colors: glowColors, disabled: !!props.disabled, enabled: isGlow })

  return (
    <Comp ref={setRef} data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props}>
      {isGlow ? <GlowLayers /> : null}
      {asChild ? <Slottable>{children}</Slottable> : children}
    </Comp>
  )
}

export { Button, buttonVariants }
