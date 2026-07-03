import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/utils'
import { SITE_URL } from '@/constants'

export const siteConfig = {
  name: 'Tekmorise',
  tagline: 'Where Every Message Means Business',
  description:
    'Tekmorise is the AI-powered CPaaS for enterprises that need every channel unified, every interaction intelligent, and every message delivered. SMS, WhatsApp, Voice, Email and more — one platform.',
  url: SITE_URL,
  ogImage: '/images/og/default.png',
  twitterHandle: '@tekmorise',
  linkedIn: 'https://linkedin.com/company/tekmorise',
  github: 'https://github.com/tekmorise',
} as const

export type MetadataProps = {
  title?: string
  description?: string
  image?: string
  noIndex?: boolean
  canonical?: string
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  noIndex = false,
  canonical,
}: MetadataProps = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.tagline} | ${siteConfig.name}`

  const ogImageUrl = image.startsWith('http') ? image : absoluteUrl(image)

  return {
    // `absolute` bypasses the root layout's `%s | Tekmorise` title template —
    // pageTitle already has the suffix, so templating it too would double it.
    title: { absolute: pageTitle },
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonical ?? undefined,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: [ogImageUrl],
      creator: siteConfig.twitterHandle,
      site: siteConfig.twitterHandle,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  }
}

export const defaultMetadata = constructMetadata()
