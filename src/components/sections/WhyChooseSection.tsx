import type { LucideIcon } from 'lucide-react'
import { Sparkles, Layers, Building2, Zap, Shield, Headphones } from 'lucide-react'

// ─── Differentiator data ──────────────────────────────────────────────────────

type Differentiator = {
  Icon: LucideIcon
  title: string
  description: string
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    Icon: Sparkles,
    title: 'AI-First Approach',
    description:
      'Leverage intelligent automation and AI-powered solutions to simplify business operations and enhance customer experiences.',
  },
  {
    Icon: Layers,
    title: 'Complete Business Solutions',
    description:
      'From Workflow Automation and Website Development to Communication Platforms and CRM, manage everything through one trusted technology partner.',
  },
  {
    Icon: Building2,
    title: 'Enterprise-Ready Platform',
    description:
      'Scalable, secure, and built to support businesses of every size with reliable communication and automation solutions.',
  },
  {
    Icon: Zap,
    title: 'Fast Implementation',
    description:
      'Launch quickly with expert onboarding, seamless integrations, and dedicated technical support.',
  },
  {
    Icon: Shield,
    title: 'Secure & Reliable',
    description:
      'Designed with modern security practices and dependable infrastructure to keep your business connected.',
  },
  {
    Icon: Headphones,
    title: 'Dedicated Support',
    description:
      'Our experienced team works closely with you to ensure smooth deployment, continuous optimization, and long-term success.',
  },
]

// ─── Single differentiator card ───────────────────────────────────────────────

function WhyCard({ item }: { item: Differentiator }) {
  return (
    <div
      className={[
        'group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]',
      ].join(' ')}
    >
      {/* Branded icon container — unified light-blue background across all cards */}
      <div
        className={[
          'mb-6 flex h-12 w-12 items-center justify-center rounded-xl',
          'bg-blue-50 ring-1 ring-blue-100',
          'transition-transform duration-200 group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <item.Icon className="h-6 w-6 text-indigo-600" />
      </div>

      {/* Title */}
      <h3 className="mb-3 text-lg font-semibold leading-snug text-slate-900">
        {item.title}
      </h3>

      {/* Description — flex-1 ensures equal card height across every row */}
      <p className="flex-1 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>
    </div>
  )
}

// ─── Why Choose Tekmorise Section ─────────────────────────────────────────────

export function WhyChooseSection() {
  return (
    <section
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 text-center lg:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Why Tekmorise
            </span>
          </div>

          <h2
            id="why-choose-heading"
            className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Why Choose Tekmorise?
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            We combine AI, automation, and enterprise communication solutions to help
            businesses improve customer engagement, streamline operations, and accelerate
            digital growth.
          </p>
        </div>

        {/* 2×3 card grid — 1 col → 2 cols → 3 cols, equal height via CSS Grid stretch */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {DIFFERENTIATORS.map((item) => (
            <WhyCard key={item.title} item={item} />
          ))}
        </div>

      </div>
    </section>
  )
}
