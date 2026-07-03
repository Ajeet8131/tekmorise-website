import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ChevronRight,
  Package,
  MessageSquare,
  Zap,
  Building2,
  MessageCircle,
  Target,
  Sparkles,
  Globe,
  TrendingUp,
  Headphones,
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
import { WhyChooseSection } from '@/components/sections/WhyChooseSection'
import { ProductsSection } from '@/components/sections/ProductsSection'
import { IndustriesSection } from '@/components/sections/IndustriesSection'
import { PRODUCT_GROUPS } from '@/constants/navigation'
import type { ProductItem } from '@/constants/navigation'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export const metadata: Metadata = constructMetadata({
  title: 'Products — Communication, Automation & CRM Solutions',
  description:
    "Explore Tekmorise's complete portfolio of communication, automation, CRM, AI, and digital transformation solutions designed for modern businesses.",
  canonical: '/products',
})

/* ─── Shared section header (matches convention used across every page) ─── */

function SectionHeader({
  eyebrow,
  headingId,
  heading,
  description,
}: {
  eyebrow: string
  headingId: string
  heading: string
  description: string
}) {
  return (
    <div className="mb-14 text-center lg:mb-16">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
      >
        {heading}
      </h2>
      <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
    </div>
  )
}

/* ─── Shared product lookup — PRODUCT_GROUPS (navigation.ts) is the single
   source of truth for every product's label, href, and icon, reused across
   the categories, business-needs, and comparison sections below. ─────────── */

const ALL_PRODUCTS: ProductItem[] = PRODUCT_GROUPS.flatMap((group) => group.items)

function findProduct(label: string): ProductItem {
  const product = ALL_PRODUCTS.find((p) => p.label === label)
  if (!product) throw new Error(`Unknown product: ${label}`)
  return product
}

/* ─── Hero ─────────────────────────────────────────────────────────────────
   1. Hero
──────────────────────────────────────────────────────────────────────────── */

function ProductsHero() {
  return (
    <section
      aria-labelledby="products-hero-heading"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-blue-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[760px] px-6 text-center lg:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
          <Package className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
            Products
          </span>
        </div>

        <h1
          id="products-hero-heading"
          className="mb-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
        >
          AI-Powered Business Communication &amp; Automation Products
        </h1>

        <p className="mx-auto max-w-[60ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
          Explore Tekmorise&apos;s complete portfolio of communication, automation, CRM, AI, and
          digital transformation solutions designed for modern businesses.
        </p>

        <div className="mt-10">
          <Link
            href="#products-heading"
            className={[
              'group inline-flex items-center gap-2 rounded-xl',
              'bg-gradient-to-r from-blue-600 to-indigo-600',
              'px-8 py-4 text-sm font-semibold text-white shadow-sm',
              'transition-all duration-200',
              'hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_6px_20px_rgba(37,99,235,0.40)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
            ].join(' ')}
          >
            Explore Products
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Product Categories ───────────────────────────────────────────────────
   2. Product Categories
──────────────────────────────────────────────────────────────────────────── */

type ProductCategory = {
  Icon: LucideIcon
  label: string
  description: string
  iconColor: string
  iconBg: string
  items: ProductItem[]
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    Icon: MessageSquare,
    label: 'Communication',
    description: 'Reach and engage customers across every channel they already use.',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
    items: PRODUCT_GROUPS.filter((g) => g.id === 'messaging' || g.id === 'voice').flatMap(
      (g) => g.items,
    ),
  },
  {
    Icon: Zap,
    label: 'Automation',
    description: 'Automate conversations, decisions, and business processes with AI.',
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50',
    items: PRODUCT_GROUPS.find((g) => g.id === 'ai')!.items,
  },
  {
    Icon: Building2,
    label: 'Business Platforms',
    description: 'Centralize customer data and strengthen your digital presence.',
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
    items: PRODUCT_GROUPS.find((g) => g.id === 'platform')!.items,
  },
]

function ProductCategoryCard({ category }: { category: ProductCategory }) {
  const { Icon } = category
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm sm:p-8">
      <div
        className={[
          'mb-6 flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-slate-900/[0.04]',
          category.iconBg,
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className={`h-6 w-6 ${category.iconColor}`} strokeWidth={1.75} />
      </div>
      <h3 className="mb-2 text-lg font-semibold leading-snug text-slate-900">{category.label}</h3>
      <p className="mb-6 text-sm leading-relaxed text-slate-600">{category.description}</p>
      <ul className="mt-auto space-y-1 border-t border-slate-100 pt-4" role="list">
        {category.items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              {item.label}
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-all duration-150 group-hover:translate-x-1 group-hover:text-blue-500"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProductCategoriesSection() {
  return (
    <section
      aria-labelledby="products-categories-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Product Categories"
          headingId="products-categories-heading"
          heading="Organized Around How You Use Them"
          description="Every Tekmorise product falls into one of three categories — pick the one that matches what you're trying to solve."
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {PRODUCT_CATEGORIES.map((category) => (
            <ProductCategoryCard key={category.label} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Browse by Business Need ───────────────────────────────────────────────
   4. Business Needs
──────────────────────────────────────────────────────────────────────────── */

type BusinessNeed = {
  Icon: LucideIcon
  title: string
  description: string
  productLabels: string[]
}

const BUSINESS_NEEDS: BusinessNeed[] = [
  {
    Icon: MessageCircle,
    title: 'Customer Communication',
    description: 'Reach customers instantly across the channels they already use every day.',
    productLabels: ['WhatsApp Business API', 'Omnichannel Messaging Solutions'],
  },
  {
    Icon: Target,
    title: 'Lead Management',
    description: 'Capture, qualify, and nurture leads without losing momentum.',
    productLabels: ['CRM', 'AI Solutions'],
  },
  {
    Icon: Sparkles,
    title: 'AI Automation',
    description: 'Automate decisions, conversations, and repetitive workflows with AI.',
    productLabels: ['AI Solutions', 'Workflow Automation', 'AI Communication Solutions'],
  },
  {
    Icon: Globe,
    title: 'Website Development',
    description: 'Launch a fast, SEO-ready website that turns visitors into customers.',
    productLabels: ['Website Development'],
  },
  {
    Icon: TrendingUp,
    title: 'Sales Enablement',
    description: 'Give sales teams the data and tools to close deals faster.',
    productLabels: ['CRM', 'AI Communication Solutions'],
  },
  {
    Icon: Headphones,
    title: 'Customer Support',
    description: 'Resolve customer questions faster across chat, voice, and messaging.',
    productLabels: ['AI Communication Solutions', 'Cloud Telephony', 'WhatsApp Business API'],
  },
]

function BusinessNeedCard({ need }: { need: BusinessNeed }) {
  const { Icon } = need
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">
      <div
        className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100"
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
      </div>
      <h3 className="mb-2 text-base font-semibold leading-snug text-slate-900">{need.title}</h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">{need.description}</p>
      <div className="flex flex-wrap gap-2">
        {need.productLabels.map((label) => {
          const product = findProduct(label)
          return (
            <Link
              key={label}
              href={product.href}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
            >
              {label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function BusinessNeedsSection() {
  return (
    <section
      aria-labelledby="products-needs-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse By Business Need"
          headingId="products-needs-heading"
          heading="Find the Right Product for Your Goal"
          description="Not sure where to start? Choose the outcome you're working toward and we'll point you to the products built for it."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {BUSINESS_NEEDS.map((need) => (
            <BusinessNeedCard key={need.title} need={need} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Product Comparison ────────────────────────────────────────────────────
   5. Product Comparison
──────────────────────────────────────────────────────────────────────────── */

type ComparisonRow = {
  label: string
  useCase: string
  bestFor: string
  benefits: string
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: 'WhatsApp Business API',
    useCase: 'Customer messaging at scale',
    bestFor: 'Businesses that want high-engagement, conversational customer communication',
    benefits: '90%+ open rates, rich media messages, automated broadcast campaigns',
  },
  {
    label: 'Omnichannel Messaging Solutions',
    useCase: 'Unified messaging across channels',
    bestFor: 'Businesses reaching customers across WhatsApp, RCS, SMS, and Email',
    benefits: 'One platform, consistent experience, higher delivery rates',
  },
  {
    label: 'Cloud Telephony',
    useCase: 'Business calling and call management',
    bestFor: 'Teams handling high call volumes that need routing and monitoring',
    benefits: 'IVR, intelligent routing, real-time call analytics',
  },
  {
    label: 'AI Solutions',
    useCase: 'Intelligent automation and decisioning',
    bestFor: 'Businesses automating support, operations, and decisions with AI',
    benefits: '24/7 automation, faster response times, lower operating costs',
  },
  {
    label: 'AI Communication Solutions',
    useCase: 'Unified AI across every channel',
    bestFor: 'Businesses that want one AI layer across chat, voice, and messaging',
    benefits: 'Consistent AI experience, fewer tools to manage, faster deployment',
  },
  {
    label: 'Workflow Automation',
    useCase: 'Process and approval automation',
    bestFor: 'Teams eliminating manual, repetitive operational work',
    benefits: 'No-code workflows, fewer errors, faster turnaround',
  },
  {
    label: 'CRM',
    useCase: 'Customer and sales data management',
    bestFor: 'Sales and support teams that need one source of truth',
    benefits: 'Unified customer view, pipeline visibility, full communication history',
  },
  {
    label: 'Website Development',
    useCase: 'Business website and digital presence',
    bestFor: 'Businesses that need a modern, high-converting website',
    benefits: 'SEO-optimized, fast performance, conversion-focused design',
  },
]

function ProductComparisonSection() {
  return (
    <section
      aria-labelledby="products-comparison-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Compare Products"
          headingId="products-comparison-heading"
          heading="Which Product Fits Your Business?"
          description="A quick side-by-side view of what each product does best — no pricing, just the essentials."
        />
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th
                  scope="col"
                  className="w-[20%] p-5 text-xs font-semibold uppercase tracking-widest text-slate-500"
                >
                  Product
                </th>
                <th
                  scope="col"
                  className="w-[22%] border-l border-slate-100 p-5 text-xs font-semibold uppercase tracking-widest text-slate-500"
                >
                  Primary Use Case
                </th>
                <th
                  scope="col"
                  className="w-[30%] border-l border-slate-100 p-5 text-xs font-semibold uppercase tracking-widest text-slate-500"
                >
                  Best For
                </th>
                <th
                  scope="col"
                  className="w-[28%] border-l border-slate-100 p-5 text-xs font-semibold uppercase tracking-widest text-slate-500"
                >
                  Key Benefits
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, i) => {
                const product = findProduct(row.label)
                const { Icon } = product
                return (
                  <tr
                    key={row.label}
                    className={[
                      'border-b border-slate-100 last:border-0',
                      i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50',
                    ].join(' ')}
                  >
                    <td className="p-5 align-top">
                      <Link
                        href={product.href}
                        className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:rounded-md"
                      >
                        <div
                          className={[
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 ring-slate-900/[0.06]',
                            product.iconBg,
                          ].join(' ')}
                          aria-hidden="true"
                        >
                          <Icon className={`h-4 w-4 ${product.iconColor}`} strokeWidth={2} />
                        </div>
                        <span className="text-sm font-semibold text-slate-800 transition-colors duration-150 group-hover:text-blue-700">
                          {row.label}
                        </span>
                      </Link>
                    </td>
                    <td className="border-l border-slate-100 p-5 align-top text-sm leading-relaxed text-slate-600">
                      {row.useCase}
                    </td>
                    <td className="border-l border-slate-100 p-5 align-top text-sm leading-relaxed text-slate-600">
                      {row.bestFor}
                    </td>
                    <td className="border-l border-slate-100 p-5 align-top text-sm leading-relaxed text-slate-600">
                      {row.benefits}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Still not sure which product fits?{' '}
          <Link
            href="/contact"
            className="font-semibold text-indigo-600 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1"
          >
            Talk to our team
          </Link>{' '}
          and we&apos;ll recommend the best fit.
        </p>
      </div>
    </section>
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function ProductsHubPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
        ])}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products' }]} />
        {/* Hero is excluded from RevealSection — always above the fold */}
        <ProductsHero />
        <RevealSection>
          <ProductCategoriesSection />
        </RevealSection>
        <RevealSection>
          <ProductsSection />
        </RevealSection>
        <RevealSection>
          <BusinessNeedsSection />
        </RevealSection>
        <RevealSection>
          <ProductComparisonSection />
        </RevealSection>
        <RevealSection>
          <WhyChooseSection />
        </RevealSection>
        <RevealSection>
          <IndustriesSection />
        </RevealSection>
        <GradientCta
          headingId="products-final-cta-heading"
          heading="Find the Right Solution for Your Business"
          description="Talk to our team and we'll help you choose the products that fit your goals, timeline, and budget."
          buttonLabel="Contact Sales"
          buttonHref="/contact"
        />
      </main>
    </>
  )
}
