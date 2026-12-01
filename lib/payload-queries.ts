import { cache } from "react"
import { unstable_cache } from "next/cache"
import { draftMode } from "next/headers"
import { getPayload } from "payload"
import payloadConfig from "@/payload.config"
import type { Locale } from "@/lib/i18n"
import { localeHref } from "@/lib/locale-path"
import { CMS_CACHE_TAG } from "@/lib/revalidate"

export const REVALIDATE_SECONDS = 3600
export const CACHE_VERSION = 'portfolio-images-v8'

export const getPayloadClient = cache(async () => {
  return getPayload({ config: payloadConfig })
})

async function isDraftModeEnabled() {
  const { isEnabled } = await draftMode()
  return isEnabled
}

type FindPostsOptions = {
  locale: Locale
  limit?: number
  page?: number
  depth?: number
  where?: Record<string, unknown>
  sort?: string
}

/** Posts and categories belong to one language each (`language`), not localized fields. */
function inLanguage(locale: Locale, where?: Record<string, unknown>) {
  const language = { language: { equals: locale } }
  return where ? { and: [language, where] } : language
}

async function findPostsUncached({
  locale,
  limit = 10,
  page = 1,
  depth = 1,
  where,
  sort = "-createdAt",
}: FindPostsOptions) {
  const payload = await getPayloadClient()
  const isEnabled = await isDraftModeEnabled()

  return payload.find({
    collection: "posts" as any,
    limit,
    page,
    sort: sort as any,
    where: inLanguage(locale, where) as any,
    locale: locale as any,
    fallbackLocale: false as any,
    draft: isEnabled as any,
    overrideAccess: isEnabled,
    depth,
  })
}

export const findPosts = cache(async (options: FindPostsOptions) => {
  const isEnabled = await isDraftModeEnabled()
  if (isEnabled) return findPostsUncached(options)

  const { locale, limit = 10, page = 1, depth = 1, where, sort = "-createdAt" } = options
  const cacheKey = JSON.stringify({ locale, limit, page, depth, where, sort })

  return unstable_cache(
    () => findPostsUncached(options),
    ["find-posts", cacheKey],
    { revalidate: REVALIDATE_SECONDS, tags: [CMS_CACHE_TAG, `posts-${locale}`] }
  )()
})

type FindPortfolioOptions = {
  locale: Locale
  limit?: number
  page?: number
  depth?: number
  where?: Record<string, unknown>
}

async function findPortfolioUncached({
  locale,
  limit = 10,
  page = 1,
  depth = 1,
  where,
}: FindPortfolioOptions) {
  const payload = await getPayloadClient()
  const isEnabled = await isDraftModeEnabled()

  return payload.find({
    collection: "portfolio" as any,
    limit,
    page,
    sort: "-createdAt" as any,
    where: where as any,
    locale: locale as any,
    fallbackLocale: false as any,
    draft: isEnabled as any,
    overrideAccess: isEnabled,
    depth,
  })
}

export const findPortfolio = cache(async (options: FindPortfolioOptions) => {
  const isEnabled = await isDraftModeEnabled()
  if (isEnabled) return findPortfolioUncached(options)

  const { locale, limit = 10, page = 1, depth = 1, where } = options
  const cacheKey = JSON.stringify({ locale, limit, page, depth, where })

  return unstable_cache(
    () => findPortfolioUncached(options),
    ["find-portfolio", CACHE_VERSION, cacheKey],
    { revalidate: REVALIDATE_SECONDS, tags: [CMS_CACHE_TAG, `portfolio-${locale}`] }
  )()
})

async function findCategoriesUncached(locale: Locale) {
  const payload = await getPayloadClient()
  const isEnabled = await isDraftModeEnabled()

  return payload.find({
    collection: "categories" as any,
    where: inLanguage(locale) as any,
    limit: 100,
    locale: locale as any,
    fallbackLocale: false as any,
    sort: "name" as any,
    depth: 1,
    draft: isEnabled as any,
    overrideAccess: isEnabled,
  })
}

export const findCategories = cache(async (locale: Locale) => {
  const isEnabled = await isDraftModeEnabled()
  if (isEnabled) return findCategoriesUncached(locale)

  return unstable_cache(
    () => findCategoriesUncached(locale),
    ["find-categories", locale],
    { revalidate: REVALIDATE_SECONDS, tags: [CMS_CACHE_TAG, `categories-${locale}`] }
  )()
})

function normalizeSlug(slug: string) {
  try {
    return decodeURIComponent(slug)
  } catch {
    return slug
  }
}

async function findPostBySlugUncached(locale: Locale, slug: string) {
  const payload = await getPayloadClient()
  const isEnabled = await isDraftModeEnabled()
  const normalizedSlug = normalizeSlug(slug)

  const result = await payload.find({
    collection: "posts" as any,
    where: inLanguage(locale, { slug: { equals: normalizedSlug } }) as any,
    limit: 1,
    locale: locale as any,
    fallbackLocale: false as any,
    draft: isEnabled as any,
    depth: 2 as any,
    overrideAccess: isEnabled,
  })

  return result.docs?.[0]
}

export const findPostBySlug = cache(async (locale: Locale, slug: string) => {
  const normalizedSlug = normalizeSlug(slug)
  const isEnabled = await isDraftModeEnabled()
  if (isEnabled) return findPostBySlugUncached(locale, normalizedSlug)

  return unstable_cache(
    () => findPostBySlugUncached(locale, normalizedSlug),
    ["find-post-by-slug", locale, normalizedSlug],
    { revalidate: REVALIDATE_SECONDS, tags: [CMS_CACHE_TAG, `posts-${locale}`, `post-${normalizedSlug}`] }
  )()
})

export async function findRelatedPosts({
  locale,
  postId,
  categoryIds,
  categorySlugs,
  limit = 4,
}: {
  locale: Locale
  postId: string | number
  categoryIds?: Array<string | number>
  categorySlugs?: string[]
  limit?: number
}) {
  const slugFilters = (categorySlugs ?? []).filter(Boolean)
  const idFilters = (categoryIds ?? []).filter((id) => id != null && id !== "")

  if (!slugFilters.length && !idFilters.length) return []

  const categoryClause = slugFilters.length
    ? {
        or: slugFilters.map((slug) => ({
          "categories.slug": { equals: slug },
        })),
      }
    : {
        or: idFilters.map((id) => ({
          categories: { contains: id },
        })),
      }

  const { docs } = await findPosts({
    locale,
    limit,
    depth: 1,
    sort: "-createdAt",
    where: {
      and: [{ id: { not_equals: postId } }, categoryClause],
    },
  })

  return docs
}

export async function getLatestPostLinks(locale: Locale, limit = 4) {
  try {
    const { docs } = await findPosts({ locale, limit, depth: 0 })

    return docs
      .filter((post) => typeof post.slug === "string" && typeof post.title === "string")
      .map((post) => ({
        label: post.title as string,
        href: localeHref(locale, `/blog/${post.slug}`),
      }))
  } catch {
    // The Docker build has no Postgres to reach.
    return []
  }
}

export async function getPostCategoryCounts(locale: Locale) {
  const { docs } = await findPosts({ locale, limit: 500, depth: 1 })

  return docs.reduce<Record<string, number>>((acc, post: any) => {
    if (!Array.isArray(post.categories)) return acc
    for (const category of post.categories) {
      const slug = typeof category?.slug === "string" ? category.slug : undefined
      if (slug) acc[slug] = (acc[slug] ?? 0) + 1
    }
    return acc
  }, {})
}

async function findPortfolioBySlugUncached(locale: Locale, slug: string) {
  const payload = await getPayloadClient()
  const isEnabled = await isDraftModeEnabled()

  const result = await payload.find({
    collection: "portfolio" as any,
    where: { slug: { equals: slug } },
    limit: 1,
    locale: locale as any,
    fallbackLocale: false as any,
    draft: isEnabled as any,
    depth: 2 as any,
    overrideAccess: isEnabled,
  })

  return result.docs?.[0]
}

export const findPortfolioBySlug = cache(async (locale: Locale, slug: string) => {
  const isEnabled = await isDraftModeEnabled()
  if (isEnabled) return findPortfolioBySlugUncached(locale, slug)

  return unstable_cache(
    () => findPortfolioBySlugUncached(locale, slug),
    ["find-portfolio-by-slug", CACHE_VERSION, locale, slug],
    { revalidate: REVALIDATE_SECONDS, tags: [CMS_CACHE_TAG, `portfolio-${locale}`, `portfolio-item-${slug}`] }
  )()
})

/**
 * Per-locale paths of a localized document (portfolio items use different slugs per language).
 * `doc` must be fetched with `locale: "all"`; a locale counts only when it has its own
 * title and slug, so untranslated languages are left out of hreflang and the sitemap.
 */
export function localizedDocPaths(doc: any, base: string): Partial<Record<Locale, string>> {
  const paths: Partial<Record<Locale, string>> = {}
  for (const loc of ["en", "fa", "ar"] as const) {
    const slug = typeof doc?.slug === "string" ? doc.slug : doc?.slug?.[loc]
    const title = typeof doc?.title === "string" ? doc.title : doc?.title?.[loc]
    if (typeof slug === "string" && slug.trim() && typeof title === "string" && title.trim()) {
      paths[loc] = `${base}/${slug.trim()}`
    }
  }
  return paths
}
