import type { MetadataRoute } from 'next'

const BASE_URL = 'https://andrey-esipov.github.io'

/**
 * Canonical, indexable routes only. The `/v1`, `/v2`, `/v3` layout-comparison
 * routes are intentionally excluded — they are temporary and marked noindex.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const routes = ['', '/work', '/rallo', '/droplet']
  return routes.map((path) => ({
    url: `${BASE_URL}${path || '/'}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.8,
  }))
}
