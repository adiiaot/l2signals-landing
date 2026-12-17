import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

const ROUTES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/signals', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/app', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/quote', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/dispatch', priority: 0.6, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return ROUTES.map((route) => ({
    url: route.path ? `${SITE_URL}${route.path}` : SITE_URL,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
