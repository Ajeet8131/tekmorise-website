import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/data/blog/posts'
import { BLOG_CATEGORIES } from '@/data/blog/categories'
import { SITE_URL as siteUrl } from '@/constants'

type SitemapEntry = MetadataRoute.Sitemap[number]

function url(
  path: string,
  priority: number = 0.7,
  changeFrequency: SitemapEntry['changeFrequency'] = 'weekly',
  lastModified: Date = new Date()
): SitemapEntry {
  return {
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── Core ────────────────────────────────────────────────────────────
    url('/', 1.0, 'weekly'),

    // ── Products ─────────────────────────────────────────────────────────
    url('/products',                     0.9, 'weekly'),
    url('/workflow-automation',          0.9, 'monthly'),
    url('/website-development',          0.9, 'monthly'),
    url('/ai-solutions',                 0.9, 'monthly'),
    url('/whatsapp-business-api',        0.9, 'monthly'),
    url('/cloud-telephony',              0.9, 'monthly'),
    url('/crm',                          0.9, 'monthly'),
    url('/ai-communication-solutions',   0.9, 'monthly'),
    url('/messaging-solutions',          0.9, 'monthly'),

    // ── Solutions: Industries ─────────────────────────────────────────────
    url('/solutions/retail',              0.85, 'monthly'),
    url('/solutions/ecommerce',           0.85, 'monthly'),
    url('/solutions/healthcare',          0.85, 'monthly'),
    url('/solutions/banking-finance',     0.85, 'monthly'),
    url('/solutions/education',           0.85, 'monthly'),
    url('/solutions/logistics',           0.85, 'monthly'),
    url('/solutions/real-estate',         0.85, 'monthly'),
    url('/solutions/travel-hospitality',  0.85, 'monthly'),

    // ── Company ──────────────────────────────────────────────────────────
    url('/about', 0.8, 'monthly'),
    url('/contact', 0.8, 'monthly'),

    // ── Resources ────────────────────────────────────────────────────────
    url('/resources', 0.8, 'weekly'),
    url('/resources/blog', 0.7, 'weekly'),
    ...getAllPosts().map((post) =>
      url(`/resources/blog/${post.slug}`, 0.6, 'monthly', new Date(post.updatedAt))
    ),
    ...BLOG_CATEGORIES.map((category) =>
      url(`/resources/category/${category.slug}`, 0.6, 'weekly')
    ),
    url('/resources/help-center', 0.75, 'weekly'),
    url('/resources/case-studies', 0.7, 'weekly'),

    // ── Legal ────────────────────────────────────────────────────────────
    url('/privacy-policy', 0.3, 'yearly'),
    url('/terms-and-conditions', 0.3, 'yearly'),
  ]
}
