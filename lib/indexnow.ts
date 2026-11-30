import type { CollectionAfterChangeHook } from "payload"

/**
 * IndexNow (Bing, Yandex, Seznam, Naver...): tells search engines a URL changed so they
 * recrawl it right away. The key file is public/<key>.txt.
 */
export const INDEXNOW_KEY = "578429db40726f42a383a8f9f71f2152"
const HOST = "lastaar.com"
const SITE = `https://${HOST}`

export async function pingIndexNow(urls: string[]) {
  if (!urls.length || process.env.NODE_ENV !== "production") return
  try {
    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: urls }),
      signal: AbortSignal.timeout(8000),
    })
  } catch (error) {
    // Never block a CMS save on this; the sitemap still covers the change.
    console.warn("[indexnow] ping failed:", (error as Error).message)
  }
}

const url = (loc: string, base: string, slug: string) =>
  encodeURI(`${SITE}${loc === "en" ? "" : `/${loc}`}${base}/${slug}`)

/**
 * afterChange hook: on publish, ping the document's URL(s). Posts belong to one language
 * (`doc.language`); portfolio items are localized, so every translated version is pinged.
 */
export function indexNowAfterChange(collection: "posts" | "portfolio", base: string): CollectionAfterChangeHook {
  return async ({ doc, req }) => {
    if (doc?._status !== "published" || req.context?.skipIndexNow) return doc
    if (typeof doc.language === "string") {
      if (doc.slug) void pingIndexNow([url(doc.language, base, doc.slug)])
      return doc
    }
    void (async () => {
      try {
        const all: any = await req.payload.findByID({ collection: collection as any, id: doc.id, locale: "all" as any, depth: 0 })
        const urls: string[] = []
        for (const loc of ["en", "fa", "ar"] as const) {
          const slug = typeof all?.slug === "string" ? all.slug : all?.slug?.[loc]
          const title = typeof all?.title === "string" ? all.title : all?.title?.[loc]
          if (!slug || !title) continue
          urls.push(url(loc, base, slug))
        }
        await pingIndexNow(urls)
      } catch (error) {
        console.warn("[indexnow] hook failed:", (error as Error).message)
      }
    })()
    return doc
  }
}
