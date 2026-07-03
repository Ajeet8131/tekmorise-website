import type { Metadata } from 'next'
import { constructMetadata } from '@/lib/metadata'
import { faqSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { HeroSection } from '@/components/sections/HeroSection'
import { WhyChooseSection } from '@/components/sections/WhyChooseSection'
import { ProductsSection } from '@/components/sections/ProductsSection'
import { IndustriesSection } from '@/components/sections/IndustriesSection'
import { HowItWorksSection } from '@/components/sections/HowItWorksSection'
import { FaqSection, FAQS } from '@/components/sections/FaqSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'

export const metadata: Metadata = constructMetadata({
  title: 'AI-Powered CPaaS Platform',
  description:
    'Tekmorise unifies SMS, WhatsApp, Voice, Email, and AI into one enterprise communications platform. Deliver every message. Learn from every interaction.',
  canonical: '/',
})

export default function HomePage() {
  return (
    <>
      <JsonLd schema={faqSchema(FAQS)} />
      <ScrollProgress />
      <BackToTop />
      <main>
        {/* Hero is excluded from RevealSection — always above the fold */}
        <HeroSection />
        <RevealSection><WhyChooseSection /></RevealSection>
        <RevealSection><ProductsSection /></RevealSection>
        <RevealSection><IndustriesSection /></RevealSection>
        <RevealSection><HowItWorksSection /></RevealSection>
        <RevealSection><FaqSection /></RevealSection>
        <RevealSection><ContactSection /></RevealSection>
      </main>
    </>
  )
}
