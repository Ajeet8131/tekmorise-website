import type { Metadata } from 'next'
import { Scale } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { TERMS_CONTENT, TERMS_LAST_UPDATED } from '@/data/legal/termsAndConditions'

export const metadata: Metadata = constructMetadata({
  title: 'Terms & Conditions',
  description:
    'The terms governing use of Tekmorise’s AI Solutions, Workflow Automation, Website Development, CRM, Cloud Telephony, WhatsApp Business API, and Business Messaging Services.',
  canonical: '/terms-and-conditions',
})

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      headingId="terms-heading"
      description="The terms governing your access to and use of Tekmorise products and services."
      lastUpdated={TERMS_LAST_UPDATED}
      breadcrumbLabel="Terms & Conditions"
      canonicalPath="/terms-and-conditions"
      content={TERMS_CONTENT}
      Icon={Scale}
    />
  )
}
