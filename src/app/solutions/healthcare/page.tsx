import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { HEALTHCARE_INDUSTRY } from '@/data/industries/healthcare'

export const metadata: Metadata = constructMetadata(HEALTHCARE_INDUSTRY.seo)

export default function HealthcareSolutionsPage() {
  return <IndustryPageTemplate industry={HEALTHCARE_INDUSTRY} />
}
