import type { Metadata } from 'next'
import { LifeBuoy } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { HelpCenterExplorer } from '@/components/help-center/HelpCenterExplorer'
import { HELP_ARTICLES } from '@/data/helpCenter/articles'
import { HELP_CENTER_FAQS } from '@/data/helpCenter/faqs'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export const metadata: Metadata = constructMetadata({
  title: 'Help Center — Guides, FAQs & Support',
  description:
    'Find answers, step-by-step guides, and support resources for Tekmorise products — WhatsApp Business API, CRM, workflow automation, cloud telephony, and more.',
  canonical: '/resources/help-center',
})

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function HelpCenterHero() {
  return (
    <section aria-labelledby="help-hero-heading" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-violet-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[760px] px-6 text-center lg:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
          <LifeBuoy className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
            Help Center
          </span>
        </div>

        <h1
          id="help-hero-heading"
          className="mb-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
        >
          How Can We Help You?
        </h1>

        <p className="mx-auto max-w-[58ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
          Find answers, step-by-step guides, and helpful resources for Tekmorise products and
          services.
        </p>
      </div>
    </section>
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function HelpCenterPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Help Center', url: '/resources/help-center' },
        ])}
      />
      <JsonLd schema={faqSchema(HELP_CENTER_FAQS)} />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Resources' }, { label: 'Help Center' }]} />
        <HelpCenterHero />
        <HelpCenterExplorer articles={HELP_ARTICLES} faqs={HELP_CENTER_FAQS} />
        <RevealSection>
          <GradientCta
            headingId="help-final-cta-heading"
            heading="Need More Help?"
            description="Contact our team. We're ready to help with anything the guides above don't cover."
            buttonLabel="Contact Support"
            buttonHref="/contact"
          />
        </RevealSection>
      </main>
    </>
  )
}
