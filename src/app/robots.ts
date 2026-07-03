import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/constants'
import { isProductionEnvironment } from '@/lib/utils'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = SITE_URL

  // Vercel preview/staging deployments share this same code but must never
  // be crawled or indexed — otherwise every preview URL becomes a duplicate
  // of the production page under a *.vercel.app hostname.
  if (!isProductionEnvironment()) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    }
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
