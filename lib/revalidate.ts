import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload"
import { revalidatePath, revalidateTag } from "next/cache"

/** Every cached Payload query carries this tag (lib/payload-queries.ts). No Payload imports
 *  here: the collections import this file, and payload-queries imports the Payload config. */
export const CMS_CACHE_TAG = "cms"

/**
 * Pages are cached (ISR). When content changes in Payload, drop the cached queries and every
 * cached page so the change shows up on the next visit instead of after the hourly refresh.
 * Publishing is rare, so clearing everything is simpler and safer than tracking which pages
 * show which document (home, blog lists, footer "latest posts", related posts...).
 */
function clearSiteCache() {
  try {
    revalidateTag(CMS_CACHE_TAG)
    revalidatePath("/", "layout")
  } catch (error) {
    // Outside a Next.js request (e.g. the Payload CLI running migrations) there is no cache.
    console.warn("[revalidate] skipped:", (error as Error).message)
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (req.context?.skipRevalidate) return doc
  const status = doc?._status
  if (status === undefined || status === "published") {
    clearSiteCache() // no drafts on this collection, or a publish
  } else if (previousDoc?._status === "published" && String(req.query?.autosave) !== "true") {
    clearSiteCache() // unpublished; autosaved drafts don't change what visitors see
  }
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context?.skipRevalidate) clearSiteCache()
  return doc
}
