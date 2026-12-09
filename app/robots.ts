import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

/** Public crawl policy: content is indexable; APIs and transactional checkout are not. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/pay'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: new URL(SITE_URL).host,
  }
}
