import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { EDUCATION_INDUSTRY } from '@/data/industries/education'

export const metadata: Metadata = constructMetadata(EDUCATION_INDUSTRY.seo)

export default function EducationSolutionsPage() {
  return <IndustryPageTemplate industry={EDUCATION_INDUSTRY} />
}
