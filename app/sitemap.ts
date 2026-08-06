import type { MetadataRoute } from 'next'

const BASE_URL = 'https://andrey-esipov.github.io'

/** Canonical, indexable routes. */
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
