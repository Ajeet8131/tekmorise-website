import Link from 'next/link'
import {
  ArrowRight,
  ShoppingBag,
  HeartPulse,
  Landmark,
  GraduationCap,
  Truck,
  Home,
  Plane,
  ShoppingCart,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Industry data ────────────────────────────────────────────────────────────

type Industry = {
  Icon: LucideIcon
  title: string
  description: string
  href: string
}

const INDUSTRIES: Industry[] = [
  {
    Icon: ShoppingBag,
    title: 'Retail',
    description:
      'Enable personalized customer engagement, marketing automation, and omnichannel communication.',
    href: '/solutions/retail',
  },
  {
    Icon: HeartPulse,
    title: 'Healthcare',
    description:
      'Improve patient communication, appointment reminders, and healthcare support through secure digital solutions.',
    href: '/solutions/healthcare',
  },
  {
    Icon: Landmark,
    title: 'Banking & Finance',
    description:
      'Deliver secure customer notifications, AI-powered support, and automated financial communication.',
    href: '/solutions/banking-finance',
  },
  {
    Icon: GraduationCap,
    title: 'Education',
    description:
      'Enhance student engagement, admissions, notifications, and learning communication with intelligent automation.',
    href: '/solutions/education',
  },
  {
    Icon: Truck,
    title: 'Logistics',
    description:
      'Automate shipment updates, delivery notifications, and customer communication across the supply chain.',
    href: '/solutions/logistics',
  },
  {
    Icon: Home,
    title: 'Real Estate',
    description:
      'Manage leads, automate follow-ups, and improve customer interactions throughout the sales journey.',
    href: '/solutions/real-estate',
  },
  {
    Icon: Plane,
    title: 'Travel & Hospitality',
    description:
      'Deliver booking confirmations, travel updates, customer support, and personalized guest experiences.',
    href: '/solutions/travel-hospitality',
  },
  {
    Icon: ShoppingCart,
    title: 'E-commerce',
    description:
      'Increase customer engagement through automated marketing, order updates, AI support, and personalized communication.',
    href: '/solutions/ecommerce',
  },
]

// ─── Single industry card ─────────────────────────────────────────────────────

function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <div
      className={[
        'group flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]',
      ].join(' ')}
    >
      {/* Branded icon container */}
      <div
        className={[
          'mb-5 flex h-12 w-12 items-center justify-center rounded-xl',
          'bg-blue-50 ring-1 ring-blue-100',
          'transition-transform duration-200 group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <industry.Icon className="h-6 w-6 text-indigo-600" />
      </div>

      <h3 className="mb-3 text-base font-semibold leading-snug text-slate-900">
        {industry.title}
      </h3>

      {/* flex-1 pins CTA to card bottom for equal height across rows */}
      <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">
        {industry.description}
      </p>

      <Link
        href={industry.href}
        aria-label={`Explore Solutions for ${industry.title}`}
        className={[
          'inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-blue-600',
          'transition-colors duration-150 hover:text-blue-700',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
          'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
        ].join(' ')}
      >
        Explore Solutions
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

// ─── Industries We Empower Section ───────────────────────────────────────────

export function IndustriesSection() {
  return (
    <section
      id="solutions"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
      aria-labelledby="industries-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 text-center lg:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Industries
            </span>
          </div>

          <h2
            id="industries-heading"
            className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Industries We Empower
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            Helping businesses across industries automate operations, improve customer
            engagement, and accelerate digital transformation with AI-powered communication
            and business solutions.
          </p>
        </div>

        {/* 4-col industry grid — 1 col → 2 cols → 4 cols, equal height via CSS Grid stretch */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.title} industry={industry} />
          ))}
        </div>

      </div>
    </section>
  )
}
