import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { LegalPageLayout } from '@/components/legal/LegalPageLayout'
import { PRIVACY_POLICY_CONTENT, PRIVACY_POLICY_LAST_UPDATED } from '@/data/legal/privacyPolicy'

export const metadata: Metadata = constructMetadata({
  title: 'Privacy Policy',
  description:
    'How Tekmorise collects, uses, and protects information across our AI Solutions, Workflow Automation, Website Development, CRM, Cloud Telephony, WhatsApp Business API, and Business Messaging Services.',
  canonical: '/privacy-policy',
})

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      headingId="privacy-policy-heading"
      description="How we collect, use, and protect information across every Tekmorise product and service."
      lastUpdated={PRIVACY_POLICY_LAST_UPDATED}
      breadcrumbLabel="Privacy Policy"
      canonicalPath="/privacy-policy"
      content={PRIVACY_POLICY_CONTENT}
    />
  )
}
