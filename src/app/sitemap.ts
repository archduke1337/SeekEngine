import type { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/site'

const publicPages = ['', '/about', '/docs', '/developer', '/legal', '/compliance', '/privacy', '/tos', '/robots', '/llm-txt']

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(path => ({ url: `${SITE_URL}${path}` }))
}
