"use client"

import * as React from "react"
import { Slot, Slottable } from "@radix-ui/react-slot"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button-variants"

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

/** Gloss shapes for pearl buttons (.pearl in globals.css). */
function PearlLayers() {
  return (
    <>
      <span className="pearl-gloss" aria-hidden />
      <span className="pearl-sheen" aria-hidden />
    </>
  )
}

function Button({ className, variant, size, asChild = false, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button"
  const tier = variant ?? "default"
  const isPearl = tier === "default" || tier === "secondary" || tier === "outline"

  return (
    <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props}>
      {isPearl ? <PearlLayers /> : null}
      {asChild ? <Slottable>{children}</Slottable> : children}
    </Comp>
  )
}

export { Button, buttonVariants }
