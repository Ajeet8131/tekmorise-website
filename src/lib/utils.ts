import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { SITE_URL } from '@/constants'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
}

/**
 * True only for the live production deployment. On Vercel, `VERCEL_ENV`
 * distinguishes "production" from "preview" even though both build with
 * `NODE_ENV=production` — without this, every preview/staging deployment
 * would be indistinguishable from production to crawlers and analytics.
 */
export function isProductionEnvironment(): boolean {
  return process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === 'production'
    : process.env.NODE_ENV === 'production'
}
