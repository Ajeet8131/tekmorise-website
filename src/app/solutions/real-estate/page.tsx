import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { REAL_ESTATE_INDUSTRY } from '@/data/industries/real-estate'

export const metadata: Metadata = constructMetadata(REAL_ESTATE_INDUSTRY.seo)

export default function RealEstateSolutionsPage() {
  return <IndustryPageTemplate industry={REAL_ESTATE_INDUSTRY} />
}
