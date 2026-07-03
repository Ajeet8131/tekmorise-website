import type { Metadata, Viewport } from 'next'
import { fontSans } from '@/lib/fonts'
import { defaultMetadata, siteConfig } from '@/lib/metadata'
import { organizationSchema, websiteSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { Analytics } from '@/components/seo/Analytics'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

export const metadata: Metadata = {
  ...defaultMetadata,
  title: {
    default: `${siteConfig.tagline} | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0D0D1A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd schema={organizationSchema()} />
        <JsonLd schema={websiteSchema()} />
        <Analytics />
      </head>
      <body
        className={`${fontSans.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only z-[300] rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Skip to main content
        </a>
        <Header />
        <div id="main-content" className="pt-[72px]">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
