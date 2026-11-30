import { cva } from "class-variance-authority"

/** Kept outside button.tsx (a client module) so server components can call it for link styling. */
export const buttonVariants = cva(
  "relative isolate overflow-hidden inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        // Glow pills (components/ui/glow-button.tsx): purple + navy rim lights. Primary and secondary differ by their
        // gray body, which flips with the theme (see --btn-primary-* / --btn-secondary-* in globals.css).
        default:
          "glow-btn rounded-full overflow-visible hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-0",
        destructive:
          "bg-destructive text-white shadow-sm shadow-destructive/25 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-destructive/35 active:translate-y-0 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-gradient-to-b before:from-white/20 before:to-transparent before:opacity-60 before:animate-[btn-breathe_4s_ease-in-out_infinite] before:pointer-events-none after:content-[''] after:absolute after:inset-y-0 after:-left-[60%] after:-z-10 after:w-1/2 after:skew-x-12 after:bg-white/30 after:blur-md after:animate-[btn-shine_4.5s_ease-in-out_infinite] hover:after:animate-[btn-shine_1.5s_ease-in-out_infinite] after:pointer-events-none",
        outline:
          "glow-btn glow-secondary rounded-full overflow-visible hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-0",
        secondary:
          "glow-btn glow-secondary rounded-full overflow-visible hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-0",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        // Touch screens get 44px targets (WCAG 2.5.8 / Apple HIG); desktop keeps the compact sizes.
        default: "h-11 px-4 py-2 has-[>svg]:px-3 md:h-9",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-12 px-6 has-[>svg]:px-4 md:h-10",
        icon: "size-11 md:size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
