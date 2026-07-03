import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { LOGISTICS_INDUSTRY } from '@/data/industries/logistics'

export const metadata: Metadata = constructMetadata(LOGISTICS_INDUSTRY.seo)

export default function LogisticsSolutionsPage() {
  return <IndustryPageTemplate industry={LOGISTICS_INDUSTRY} />
}
