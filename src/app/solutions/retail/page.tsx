import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { RETAIL_INDUSTRY } from '@/data/industries/retail'

export const metadata: Metadata = constructMetadata(RETAIL_INDUSTRY.seo)

export default function RetailSolutionsPage() {
  return <IndustryPageTemplate industry={RETAIL_INDUSTRY} />
}
