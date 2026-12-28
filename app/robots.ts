import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

/**
 * Crawling stays allowed on purpose: a search engine has to open a page to see its `noindex`,
 * which app/layout.tsx puts on every page while `site.preview` is true.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' } }
}
