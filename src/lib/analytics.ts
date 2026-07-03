/**
 * Centralized production-tracking configuration. Every ID is read from an
 * environment variable — never hardcode a real tracking ID in source. Each
 * value is `undefined` when its env var is unset, so every integration below
 * is independently optional: leaving one blank simply skips that script.
 */
export const analyticsConfig = {
  ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || undefined,
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || undefined,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined,
  linkedInPartnerId: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID || undefined,
} as const
