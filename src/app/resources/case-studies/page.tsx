import type { Metadata } from 'next'
import {
  Award,
  CheckCircle2,
  TrendingUp,
  Building2,
  Sparkles,
  MessageCircle,
  Workflow,
  Users,
  Phone,
  BarChart3,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { NewsletterSection } from '@/components/blog/NewsletterSection'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export const metadata: Metadata = constructMetadata({
  title: 'Customer Success Stories',
  description:
    'Tekmorise publishes only verified customer success stories with measurable business outcomes. Real-world implementation stories are on the way.',
  canonical: '/resources/case-studies',
})

/* ─── Data ───────────────────────────────────────────────────────────────── */

type ValueTile = { Icon: LucideIcon; title: string; description: string }

const WHY_VALUES: ValueTile[] = [
  {
    Icon: CheckCircle2,
    title: 'Verified',
    description: 'Every story is confirmed directly with the customer before it is published.',
  },
  {
    Icon: TrendingUp,
    title: 'Measurable Outcomes',
    description: 'We publish real numbers — response times, adoption rates, cost savings — not vague claims.',
  },
  {
    Icon: Building2,
    title: 'Real Businesses',
    description: 'Every story comes from an actual Tekmorise customer, with their permission to share it.',
  },
]

type ContentType = { Icon: LucideIcon; title: string; iconColor: string; iconBg: string }

const CONTENT_TYPES: ContentType[] = [
  { Icon: Sparkles,      title: 'AI Transformation Projects',           iconColor: 'text-violet-600',  iconBg: 'bg-violet-50'  },
  { Icon: MessageCircle, title: 'WhatsApp Business API Deployments',    iconColor: 'text-green-600',   iconBg: 'bg-green-50'   },
  { Icon: Workflow,      title: 'Workflow Automation',                  iconColor: 'text-emerald-600', iconBg: 'bg-emerald-50' },
  { Icon: Users,         title: 'CRM Implementations',                  iconColor: 'text-indigo-600',  iconBg: 'bg-indigo-50'  },
  { Icon: Phone,         title: 'Cloud Telephony',                      iconColor: 'text-amber-600',   iconBg: 'bg-amber-50'   },
  { Icon: BarChart3,     title: 'Industry Success Stories',             iconColor: 'text-slate-600',   iconBg: 'bg-slate-100'  },
]

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function CaseStudiesHero() {
  return (
    <section aria-labelledby="cs-hero-heading" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-violet-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[760px] px-6 text-center lg:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
          <Award className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
            Success Stories
          </span>
        </div>

        <h1
          id="cs-hero-heading"
          className="mb-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
        >
          Customer Success Stories
        </h1>

        <p className="mx-auto max-w-[60ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
          We&apos;re working with businesses across multiple industries and will soon be
          publishing real-world implementation stories, measurable outcomes, and best practices.
        </p>
      </div>
    </section>
  )
}

/* ─── Why Customer Success Stories Matter ─────────────────────────────────── */

function WhySection() {
  return (
    <section aria-labelledby="cs-why-heading" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-14 text-center lg:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Why It Matters
            </span>
          </div>
          <h2
            id="cs-why-heading"
            className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Why We Only Publish Verified Success Stories
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            Tekmorise believes a case study should mean something. Every story we publish is
            based on a real deployment, a verified outcome, and the customer&apos;s permission to
            share it — never an invented result or a vanity number.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
          {WHY_VALUES.map((value) => {
            const { Icon } = value
            return (
              <div
                key={value.title}
                className={[
                  'flex flex-col rounded-2xl border border-slate-100/80 bg-white p-7',
                  'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
                ].join(' ')}
              >
                <div
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 ring-1 ring-indigo-100"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5 text-indigo-600" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2.5 text-[1.0625rem] font-semibold leading-snug text-slate-900">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── Featured Placeholder ─────────────────────────────────────────────────── */

function FeaturedPlaceholderSection() {
  return (
    <section aria-labelledby="cs-featured-heading" className="border-t border-slate-200 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[800px] px-6 lg:px-8">
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-8 py-16 text-center">
          <div
            className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 ring-4 ring-indigo-50/60"
            aria-hidden="true"
          >
            <Sparkles className="h-7 w-7 text-indigo-600" strokeWidth={1.5} />
          </div>
          <h2
            id="cs-featured-heading"
            className="mb-3 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Real customer stories are coming soon.
          </h2>
          <p className="max-w-[52ch] text-base leading-relaxed text-slate-600">
            We&apos;re currently documenting outcomes with our early customers. Check back soon,
            or subscribe below to be the first to know when new stories go live.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ─── What You'll Find Here ─────────────────────────────────────────────────── */

function WhatYoullFindSection() {
  return (
    <section aria-labelledby="cs-content-types-heading" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-14 text-center lg:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              What&apos;s Coming
            </span>
          </div>
          <h2
            id="cs-content-types-heading"
            className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            What You&apos;ll Find Here
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            The kinds of implementation stories we&apos;re preparing to publish.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
          {CONTENT_TYPES.map((type) => {
            const { Icon } = type
            return (
              <div
                key={type.title}
                className={[
                  'flex flex-col items-center gap-4 rounded-2xl border border-slate-100 bg-white p-6 text-center',
                  'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
                ].join(' ')}
              >
                <div
                  className={['flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-indigo-100/60', type.iconBg].join(' ')}
                  aria-hidden="true"
                >
                  <Icon className={['h-6 w-6', type.iconColor].join(' ')} strokeWidth={1.6} />
                </div>
                <p className="text-sm font-semibold text-slate-900">{type.title}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Case Studies', url: '/resources/case-studies' },
        ])}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Resources' }, { label: 'Case Studies' }]} />
        <CaseStudiesHero />
        <RevealSection>
          <WhySection />
        </RevealSection>
        <RevealSection>
          <FeaturedPlaceholderSection />
        </RevealSection>
        <RevealSection>
          <WhatYoullFindSection />
        </RevealSection>
        <RevealSection>
          <NewsletterSection
            headingId="cs-newsletter-heading"
            heading="Stay Updated"
            description="Subscribe to be notified the moment we publish new customer success stories."
          />
        </RevealSection>
        <GradientCta
          headingId="cs-final-cta-heading"
          heading="Ready to Become Our Next Success Story?"
          description="Partner with Tekmorise and let's build measurable results together — you could be featured in our next case study."
          buttonLabel="Contact Sales"
          buttonHref="/contact"
        />
      </main>
    </>
  )
}
