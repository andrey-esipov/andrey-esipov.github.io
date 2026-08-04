import type { MetadataRoute } from 'next'

const BASE_URL = 'https://andrey-esipov.github.io'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Keep the temporary layout-comparison routes out of search results.
        disallow: ['/v1', '/v2', '/v3'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
