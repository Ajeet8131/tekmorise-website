import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { ECOMMERCE_INDUSTRY } from '@/data/industries/ecommerce'

export const metadata: Metadata = constructMetadata(ECOMMERCE_INDUSTRY.seo)

export default function EcommerceSolutionsPage() {
  return <IndustryPageTemplate industry={ECOMMERCE_INDUSTRY} />
}
