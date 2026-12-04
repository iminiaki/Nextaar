"use client"

import { Quote } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { StarRating } from "@/components/ui/star-rating"
import { cn } from "@/lib/utils"

/** Generic person placeholder: head-and-shoulders silhouette in a brand-tinted circle. */
function PersonAvatar({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-gradient-to-b from-primary/15 to-primary/5 ring-1 ring-primary/20",
        className
      )}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full text-primary/45 dark:text-brand-purple-light/55" fill="currentColor">
        <circle cx="24" cy="19" r="8.5" />
        <path d="M7 48c0-10 7.6-17 17-17s17 7 17 17z" />
      </svg>
    </div>
  )
}

/**
 * One Google review: a card that opens the full text in a dialog. A client component that
 * takes plain strings, so the page ships the review text once instead of the card and the
 * (closed) dialog as two full server-rendered trees.
 */
export function ReviewCard({
  name,
  meta,
  text,
  time,
  readFull,
  fullReview,
  rtl,
}: {
  name: string
  meta: string
  text: string
  time: string
  readFull: string
  fullReview: string
  rtl: boolean
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group relative flex h-full min-h-[260px] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-background/70 p-5 text-start shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <div aria-hidden className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />
          <div className="relative flex items-start gap-3">
            <PersonAvatar className="h-11 w-11" />
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold">{name}</h3>
              <p className="truncate text-xs text-muted-foreground">{meta}</p>
            </div>
            <Quote className={cn("ms-auto h-5 w-5 shrink-0 text-primary/50", rtl && "scale-x-[-1]")} />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <StarRating className="text-yellow-500" />
            <span className="text-xs text-muted-foreground">{time}</span>
          </div>
          <p className="mt-4 line-clamp-4 text-sm leading-7 text-muted-foreground">{text}</p>
          <span className="mt-auto pt-4 text-sm font-medium text-primary">{readFull}</span>
        </button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[min(760px,calc(100vh-2rem))] overflow-y-auto border-0 bg-transparent p-0 shadow-none sm:max-w-2xl"
        dir={rtl ? "rtl" : "ltr"}
      >
        <div className="relative rounded-3xl border bg-card p-6 shadow-sm backdrop-blur md:p-8">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
          </div>
          <div className="relative flex flex-col gap-6">
            <DialogHeader className={cn("text-start", rtl && "sm:text-right")}>
              <DialogTitle>{name}</DialogTitle>
              <DialogDescription>{fullReview}</DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-3">
              <PersonAvatar className="h-12 w-12" />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{meta}</p>
                <div className={cn("mt-1 flex items-center gap-2", rtl && "flex-row-reverse justify-end")}>
                  <StarRating className="text-yellow-500" />
                  <span className="text-xs text-muted-foreground">{time}</span>
                </div>
              </div>
            </div>
            <p className={cn("text-sm leading-8 text-muted-foreground", rtl && "text-right")}>{text}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
