import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { TRAVEL_HOSPITALITY_INDUSTRY } from '@/data/industries/travel-hospitality'

export const metadata: Metadata = constructMetadata(TRAVEL_HOSPITALITY_INDUSTRY.seo)

export default function TravelHospitalitySolutionsPage() {
  return <IndustryPageTemplate industry={TRAVEL_HOSPITALITY_INDUSTRY} />
}
