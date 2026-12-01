import { cn } from "@/lib/utils"

/**
 * Five filled stars drawn by one CSS-masked element (`.star-rating` in globals.css), so a
 * rating costs one tag instead of five inline SVGs. Colour comes from `text-*` on className.
 * Pass `label` when the rating should be announced; otherwise it is decorative.
 */
export function StarRating({ className, label }: { className?: string; label?: string }) {
  return label ? (
    <span role="img" aria-label={label} className={cn("star-rating shrink-0", className)} />
  ) : (
    <span aria-hidden className={cn("star-rating shrink-0", className)} />
  )
}
