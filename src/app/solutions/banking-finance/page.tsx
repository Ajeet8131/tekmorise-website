import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { IndustryPageTemplate } from '@/components/industries/IndustryPageTemplate'
import { BANKING_FINANCE_INDUSTRY } from '@/data/industries/banking-finance'

export const metadata: Metadata = constructMetadata(BANKING_FINANCE_INDUSTRY.seo)

export default function BankingFinanceSolutionsPage() {
  return <IndustryPageTemplate industry={BANKING_FINANCE_INDUSTRY} />
}
