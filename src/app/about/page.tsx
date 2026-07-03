import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Zap,
  Building2,
  SlidersHorizontal,
  Cpu,
  CheckCircle2,
  Layers,
  Headphones,
  Stethoscope,
  GraduationCap,
  Home,
  ShoppingBag,
  Landmark,
  Factory,
  UtensilsCrossed,
  Truck,
  Package,
  Briefcase,
  Target,
  Eye,
  Search,
  ClipboardList,
  Wrench,
  HelpCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema, aboutPageSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { RelatedSolutions } from '@/components/sections/RelatedSolutions'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

const ABOUT_SEO = {
  title: 'About Tekmorise — Enterprise AI & Communication Platform',
  description:
    'Learn about Tekmorise, the enterprise platform unifying AI, automation, omnichannel communication, CRM, and digital solutions for modern businesses.',
  canonical: '/about',
}

export const metadata: Metadata = constructMetadata(ABOUT_SEO)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type WhyCard  = { Icon: LucideIcon; title: string; description: string }
type Industry = { Icon: LucideIcon; name: string; tagline: string; href?: string }
type Tech     = { name: string; description: string; dotColor: string }
type Step     = { Icon: LucideIcon; number: number; title: string; description: string }

/* ─── Data ───────────────────────────────────────────────────────────────── */

const ABT_WHY_CARDS: WhyCard[] = [
  {
    Icon: Building2,
    title: 'Business-First Approach',
    description:
      'We start by understanding your business goals, customers, and challenges — then we recommend technology that actually solves the right problems.',
  },
  {
    Icon: SlidersHorizontal,
    title: 'Tailored Solutions',
    description:
      'No generic templates. Every platform and integration we deliver is configured and customized to fit your specific workflows, teams, and business objectives.',
  },
  {
    Icon: Cpu,
    title: 'Modern Technology Stack',
    description:
      'We work with the latest AI, automation, and communication technologies so your business stays ahead — not playing catch-up with outdated tools.',
  },
  {
    Icon: CheckCircle2,
    title: 'End-to-End Implementation',
    description:
      'From strategy to deployment, we manage the entire implementation. No handoffs, no gaps, and full accountability for every stage of your project.',
  },
  {
    Icon: Layers,
    title: 'Scalable Architecture',
    description:
      'Our solutions are built to grow with your business. As your customer base expands, your technology scales without costly rebuilds or performance issues.',
  },
  {
    Icon: Headphones,
    title: 'Dedicated Support',
    description:
      'Our team provides ongoing support, optimization, and training long after launch. We are a long-term technology partner, not just a project vendor.',
  },
]

const ABT_INDUSTRIES: Industry[] = [
  { Icon: Stethoscope,    name: 'Healthcare',            tagline: 'Clinics, hospitals & pharma',      href: '/solutions/healthcare'          },
  { Icon: GraduationCap,  name: 'Education',             tagline: 'Schools, universities & edtech',   href: '/solutions/education'           },
  { Icon: Home,           name: 'Real Estate',           tagline: 'Property, agencies & rentals',     href: '/solutions/real-estate'         },
  { Icon: ShoppingBag,    name: 'Retail',                tagline: 'Brands, stores & retail chains',   href: '/solutions/retail'              },
  { Icon: Landmark,       name: 'Finance',               tagline: 'Banking, insurance & fintech',     href: '/solutions/banking-finance'     },
  { Icon: Factory,        name: 'Manufacturing',         tagline: 'Plants, factories & supply chain'  },
  { Icon: UtensilsCrossed,name: 'Hospitality',           tagline: 'Hotels, restaurants & travel',     href: '/solutions/travel-hospitality'  },
  { Icon: Truck,          name: 'Logistics',             tagline: 'Delivery, freight & fleet',        href: '/solutions/logistics'           },
  { Icon: Package,        name: 'E-commerce',            tagline: 'Online stores & marketplaces',     href: '/solutions/ecommerce'           },
  { Icon: Briefcase,      name: 'Professional Services', tagline: 'Consulting, legal & agencies'      },
]

const ABT_TECHNOLOGIES: Tech[] = [
  { name: 'OpenAI',               description: 'Conversational AI & GPT models',    dotColor: 'bg-slate-700'    },
  { name: 'Google Gemini',        description: 'Multimodal AI platform',            dotColor: 'bg-blue-600'     },
  { name: 'Claude',               description: 'Long-context AI reasoning',         dotColor: 'bg-orange-500'   },
  { name: 'Next.js',              description: 'Enterprise web framework',          dotColor: 'bg-slate-900'    },
  { name: 'React',                description: 'Modern UI development',             dotColor: 'bg-cyan-500'     },
  { name: 'Node.js',              description: 'Scalable server-side runtime',      dotColor: 'bg-green-600'    },
  { name: 'WhatsApp Business API',description: 'Business messaging at scale',       dotColor: 'bg-emerald-600'  },
  { name: 'LangChain',            description: 'AI workflow orchestration',         dotColor: 'bg-teal-600'     },
]

const ABT_STEPS: Step[] = [
  {
    Icon: Search,
    number: 1,
    title: 'Discover',
    description:
      'We listen first. We take time to understand your business goals, customer challenges, and existing systems before proposing any solution.',
  },
  {
    Icon: ClipboardList,
    number: 2,
    title: 'Plan',
    description:
      'We design a clear roadmap — the right technologies, integrations, and timeline tailored to your specific business objectives and team.',
  },
  {
    Icon: Wrench,
    number: 3,
    title: 'Build',
    description:
      'Our team builds and deploys your solution with precision — clean architecture, thorough testing, and seamless integration with your existing tools.',
  },
  {
    Icon: HelpCircle,
    number: 4,
    title: 'Support',
    description:
      'We stay with you after launch. Ongoing support, continuous optimization, and proactive guidance as your business grows and evolves.',
  },
]

/* ─── Button styles ──────────────────────────────────────────────────────── */

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-indigo-600 to-violet-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-indigo-700 hover:to-violet-700 hover:shadow-[0_6px_20px_rgba(79,70,229,0.40)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'group inline-flex items-center gap-2 rounded-xl border border-slate-200',
  'bg-white px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-all duration-200',
  'hover:border-indigo-300 hover:text-indigo-700',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
].join(' ')

/* ─── Inline link style ──────────────────────────────────────────────────── */

const inlineLink = [
  'font-medium text-indigo-600',
  'underline decoration-indigo-200 decoration-2 underline-offset-2',
  'transition-[text-decoration-color] duration-150',
  'hover:decoration-indigo-500',
].join(' ')

/* ─── Shared components ──────────────────────────────────────────────────── */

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

/* ─── Why card ───────────────────────────────────────────────────────────── */

function AbtWhyCard({ card }: { card: WhyCard }) {
  const { Icon } = card
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100/80',
        'bg-gradient-to-b from-white to-slate-50/40 p-7',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_20px_48px_rgba(79,70,229,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-indigo-50 to-violet-50 ring-1 ring-indigo-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-indigo-600" strokeWidth={1.75} />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {card.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{card.description}</p>
    </div>
  )
}

/* ─── Industry card ──────────────────────────────────────────────────────── */

function AbtIndustryCard({ industry }: { industry: Industry }) {
  const { Icon } = industry
  const cardClass = [
    'group flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-6 text-center',
    'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
    'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
    'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(79,70,229,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
  ].join(' ')

  const content = (
    <>
      <div
        className={[
          'mb-4 flex h-12 w-12 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-indigo-50 to-violet-50 ring-1 ring-indigo-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-6 w-6 text-indigo-600" strokeWidth={1.6} />
      </div>
      <p className="text-sm font-semibold text-slate-900">{industry.name}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{industry.tagline}</p>
    </>
  )

  if (industry.href) {
    return (
      <Link
        href={industry.href}
        aria-label={`Explore Tekmorise solutions for ${industry.name}`}
        className={[
          cardClass,
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
        ].join(' ')}
      >
        {content}
      </Link>
    )
  }

  return <div className={cardClass}>{content}</div>
}

/* ─── Process step card ──────────────────────────────────────────────────── */

function AbtStepCard({ step, isLast }: { step: Step; isLast: boolean }) {
  const { Icon } = step
  return (
    <div
      className={[
        'relative flex items-start gap-5',
        'lg:flex-col lg:items-center lg:gap-0 lg:text-center',
        !isLast ? 'pb-12 lg:pb-0' : '',
      ].join(' ')}
    >
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-indigo-200 to-slate-100 lg:hidden"
        />
      )}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-[0_4px_14px_rgba(79,70,229,0.35)] ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100/80',
          'bg-gradient-to-b from-white to-slate-50/40 p-7',
          'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
          'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(79,70,229,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-gradient-to-br from-indigo-50 to-violet-50 ring-1 ring-indigo-100',
            'transition-transform duration-200 ease-out group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-indigo-600" strokeWidth={1.75} />
        </div>
        <h3 className="mb-2.5 text-[1.0625rem] font-semibold leading-snug text-slate-900">
          <span className="sr-only">Step {step.number}: </span>
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-500">{step.description}</p>
      </div>
    </div>
  )
}

/* ─── Hero Visualization — Business Ecosystem ────────────────────────────── */

function HeroVisualization() {
  return (
    <figure
      role="img"
      aria-label="Tekmorise business ecosystem connecting AI, Automation, Communication, CRM, Websites, and Customers"
      className="relative flex items-center justify-center"
    >
      <style>{`
        @keyframes abt-dash {
          to { stroke-dashoffset: -22; }
        }
        @keyframes abt-float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes abt-hub-glow {
          0%, 100% { opacity: 0.16; }
          50%       { opacity: 0.44; }
        }
        @keyframes abt-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes abt-pulse-out {
          0%   { transform: scale(0.96); opacity: 0.55; }
          100% { transform: scale(1.30); opacity: 0; }
        }
        .abt-conn  { stroke-dasharray: 5 8; animation: abt-dash 2s linear infinite; }
        .abt-w1    { animation: abt-float 4.2s cubic-bezier(0.45,0,0.55,1) infinite 0s;   transform-box: fill-box; transform-origin: center; will-change: transform; }
        .abt-w2    { animation: abt-float 4.6s cubic-bezier(0.45,0,0.55,1) infinite 1.1s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .abt-w3    { animation: abt-float 4.4s cubic-bezier(0.45,0,0.55,1) infinite 2.3s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .abt-w4    { animation: abt-float 4.8s cubic-bezier(0.45,0,0.55,1) infinite 3.4s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .abt-hub-glow { animation: abt-hub-glow 3s ease-in-out infinite; will-change: opacity; }
        .abt-ring  { transform-box: fill-box; transform-origin: center; animation: abt-spin 32s linear infinite; will-change: transform; }
        .abt-pulse  { transform-box: fill-box; transform-origin: center; animation: abt-pulse-out 2.8s cubic-bezier(0,0.2,0.8,1) infinite;      will-change: transform, opacity; }
        @media (prefers-reduced-motion: reduce) {
          .abt-conn, .abt-w1, .abt-w2, .abt-w3, .abt-w4,
          .abt-hub-glow, .abt-ring, .abt-pulse {
            animation: none; will-change: auto;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 560 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[560px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="abt-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="abt-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id="abt-shadow-sm" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="abt-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <filter id="abt-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.10" />
          </filter>
          <pattern id="abt-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.7" fill="#e2e8f0" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="560" height="480" fill="url(#abt-dots)" />

        <circle className="abt-pulse"  cx="280" cy="240" r="90" fill="none" stroke="#4f46e5" strokeWidth="1.5" strokeOpacity="0.38" />
        <circle className="abt-ring" cx="280" cy="240" r="108" fill="none" stroke="#a5b4fc" strokeOpacity="0.20" strokeWidth="1.2" strokeDasharray="7 18" />
        <ellipse className="abt-hub-glow" cx="280" cy="240" rx="110" ry="62" fill="none" stroke="#4f46e5" strokeWidth="42" strokeOpacity="0.10" />

        {/* Connection paths */}
        <path className="abt-conn" d="M 280,210 L 280,97"                stroke="#a78bfa" strokeWidth="1.6" />
        <path className="abt-conn" d="M 333,213 Q 368,180 368,158"        stroke="#7dd3fc" strokeWidth="1.6" />
        <path className="abt-conn" d="M 333,267 Q 368,300 368,323"        stroke="#a5b4fc" strokeWidth="1.6" />
        <path className="abt-conn" d="M 280,270 L 280,383"                stroke="#6ee7b7" strokeWidth="1.6" />
        <path className="abt-conn" d="M 227,267 Q 192,300 192,323"        stroke="#7dd3fc" strokeWidth="1.6" />
        <path className="abt-conn" d="M 227,213 Q 192,180 192,158"        stroke="#fcd34d" strokeWidth="1.6" />

        {/* Hub */}
        <rect x="200" y="210" width="160" height="60" rx="16" fill="url(#abt-hub-grad)" filter="url(#abt-hub-shadow)" />
        <rect x="200" y="210" width="160" height="60" rx="16" fill="url(#abt-hub-shine)" />
        <rect x="200" y="210" width="160" height="60" rx="16" fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="1.2" />
        <rect x="214" y="220" width="28" height="16" rx="8" fill="rgba(255,255,255,0.22)" />
        <text x="228" y="232" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="0.5">TM</text>
        <text x="280" y="243" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="-0.2">Tekmorise</text>
        <text x="280" y="260" textAnchor="middle" fill="rgba(255,255,255,0.60)" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Enterprise Platform</text>

        {/* AI — N */}
        <rect x="225" y="53" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#abt-shadow-sm)" />
        <rect x="225" y="53" width="3.5" height="44" rx="1.75" fill="#7c3aed" />
        <rect x="225" y="53" width="110" height="44" rx="10" fill="none" stroke="rgba(124,58,237,0.10)" strokeWidth="1.5" />
        <circle cx="243" cy="75" r="9" fill="#ede9fe" />
        <circle cx="239" cy="71" r="1.8" fill="#7c3aed" /><circle cx="247" cy="71" r="1.8" fill="#7c3aed" />
        <circle cx="239" cy="79" r="1.8" fill="#7c3aed" /><circle cx="247" cy="79" r="1.8" fill="#7c3aed" />
        <circle cx="243" cy="75" r="1.5" fill="#7c3aed" />
        <line x1="239" y1="71" x2="243" y2="75" stroke="#7c3aed" strokeWidth="0.9" />
        <line x1="247" y1="71" x2="243" y2="75" stroke="#7c3aed" strokeWidth="0.9" />
        <line x1="239" y1="79" x2="243" y2="75" stroke="#7c3aed" strokeWidth="0.9" />
        <line x1="247" y1="79" x2="243" y2="75" stroke="#7c3aed" strokeWidth="0.9" />
        <text x="261" y="69" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">AI Solutions</text>
        <text x="261" y="83" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Intelligence</text>

        {/* Communication — NE */}
        <rect x="368" y="136" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#abt-shadow-sm)" />
        <rect x="368" y="136" width="3.5" height="44" rx="1.75" fill="#2563eb" />
        <rect x="368" y="136" width="110" height="44" rx="10" fill="none" stroke="rgba(37,99,235,0.10)" strokeWidth="1.5" />
        <circle cx="386" cy="158" r="9" fill="#dbeafe" />
        <rect x="380" y="153" width="12" height="8" rx="2" fill="none" stroke="#2563eb" strokeWidth="1.2" />
        <path d="M 382,161 L 381,164 L 385,161" fill="none" stroke="#2563eb" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="382" y1="156" x2="389" y2="156" stroke="#2563eb" strokeWidth="0.9" />
        <line x1="382" y1="158.5" x2="387" y2="158.5" stroke="#2563eb" strokeWidth="0.9" />
        <text x="404" y="152" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Communication</text>
        <text x="404" y="166" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Omnichannel</text>

        {/* CRM — SE */}
        <rect x="368" y="301" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#abt-shadow-sm)" />
        <rect x="368" y="301" width="3.5" height="44" rx="1.75" fill="#4f46e5" />
        <rect x="368" y="301" width="110" height="44" rx="10" fill="none" stroke="rgba(79,70,229,0.10)" strokeWidth="1.5" />
        <circle cx="386" cy="323" r="9" fill="#e0e7ff" />
        <circle cx="386" cy="319" r="3" fill="none" stroke="#4f46e5" strokeWidth="1.2" />
        <path d="M 380,328 C 380,324 392,324 392,328" fill="none" stroke="#4f46e5" strokeWidth="1.2" strokeLinecap="round" />
        <text x="404" y="317" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">CRM</text>
        <text x="404" y="331" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Customer data</text>

        {/* Customers — S */}
        <rect x="225" y="383" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#abt-shadow-sm)" />
        <rect x="225" y="383" width="3.5" height="44" rx="1.75" fill="#059669" />
        <rect x="225" y="383" width="110" height="44" rx="10" fill="none" stroke="rgba(5,150,105,0.10)" strokeWidth="1.5" />
        <circle cx="243" cy="405" r="9" fill="#d1fae5" />
        <circle cx="240" cy="401" r="2.5" fill="none" stroke="#059669" strokeWidth="1.1" />
        <path d="M 235.5,408 C 235.5,405 244.5,405 244.5,408" fill="none" stroke="#059669" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="246" cy="401.5" r="2" fill="none" stroke="#059669" strokeWidth="1" strokeOpacity="0.55" />
        <path d="M 242,408 C 242,405.5 250,405.5 250,408" fill="none" stroke="#059669" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.55" />
        <text x="261" y="399" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Customers</text>
        <text x="261" y="413" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Journey focus</text>

        {/* Websites — SW */}
        <rect x="82" y="301" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#abt-shadow-sm)" />
        <rect x="82" y="301" width="3.5" height="44" rx="1.75" fill="#0284c7" />
        <rect x="82" y="301" width="110" height="44" rx="10" fill="none" stroke="rgba(2,132,199,0.10)" strokeWidth="1.5" />
        <circle cx="100" cy="323" r="9" fill="#e0f2fe" />
        <rect x="92" y="317" width="16" height="12" rx="2" fill="none" stroke="#0284c7" strokeWidth="1.2" />
        <rect x="93" y="318" width="14" height="2.5" rx="1" fill="#0284c7" fillOpacity="0.25" />
        <line x1="93" y1="322.5" x2="106" y2="322.5" stroke="#0284c7" strokeWidth="0.9" />
        <line x1="93" y1="325" x2="103" y2="325" stroke="#0284c7" strokeWidth="0.9" />
        <text x="118" y="317" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Websites</text>
        <text x="118" y="331" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Digital presence</text>

        {/* Automation — NW */}
        <rect x="82" y="136" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#abt-shadow-sm)" />
        <rect x="82" y="136" width="3.5" height="44" rx="1.75" fill="#d97706" />
        <rect x="82" y="136" width="110" height="44" rx="10" fill="none" stroke="rgba(217,119,6,0.10)" strokeWidth="1.5" />
        <circle cx="100" cy="158" r="9" fill="#fef3c7" />
        <circle cx="100" cy="158" r="6" fill="none" stroke="#d97706" strokeWidth="1.3" strokeDasharray="3 1.5" />
        <circle cx="100" cy="158" r="2.5" fill="#d97706" />
        <text x="118" y="152" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Automation</text>
        <text x="118" y="166" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Smart workflows</text>

        {/* W1 — top-left — AI-Powered Solutions */}
        <g className="abt-w1">
          <rect x="2" y="2" width="112" height="60" rx="12" fill="white" fillOpacity="0.93" filter="url(#abt-widget-shadow)" />
          <rect x="2" y="2" width="4" height="60" rx="2" fill="#4f46e5" />
          <rect x="2" y="2" width="112" height="60" rx="12" fill="none" stroke="rgba(79,70,229,0.14)" strokeWidth="1.2" />
          <rect x="3" y="3" width="110" height="2.5" rx="1.25" fill="rgba(255,255,255,0.65)" />
          <circle cx="18" cy="24" r="8" fill="#eef2ff" />
          <rect x="14" y="19" width="8" height="10" rx="1" fill="none" stroke="#4f46e5" strokeWidth="1.1" />
          <rect x="15" y="21" width="2" height="2" fill="#4f46e5" /><rect x="19" y="21" width="2" height="2" fill="#4f46e5" />
          <rect x="16" y="25" width="4" height="3" rx="0.5" fill="#4f46e5" />
          <text x="32" y="22" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Intelligence</text>
          <text x="9" y="42" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">AI-Powered</text>
          <text x="9" y="55" fill="#4f46e5" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Automation built-in</text>
        </g>

        {/* W2 — top-right — Multi-Channel Communication */}
        <g className="abt-w2">
          <rect x="446" y="2" width="112" height="60" rx="12" fill="white" fillOpacity="0.93" filter="url(#abt-widget-shadow)" />
          <rect x="446" y="2" width="4" height="60" rx="2" fill="#059669" />
          <rect x="446" y="2" width="112" height="60" rx="12" fill="none" stroke="rgba(5,150,105,0.14)" strokeWidth="1.2" />
          <rect x="447" y="3" width="110" height="2.5" rx="1.25" fill="rgba(255,255,255,0.65)" />
          <circle cx="462" cy="24" r="8" fill="#d1fae5" />
          <path d="M 458,21 L 461,24 L 466,19" fill="none" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="476" y="22" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Coverage</text>
          <text x="454" y="42" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Omnichannel</text>
          <text x="454" y="55" fill="#059669" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">WhatsApp, Voice, SMS</text>
        </g>

        {/* W3 — bottom-left — Scalable Platform */}
        <g className="abt-w3">
          <rect x="2" y="418" width="112" height="60" rx="12" fill="white" fillOpacity="0.93" filter="url(#abt-widget-shadow)" />
          <rect x="2" y="418" width="4" height="60" rx="2" fill="#7c3aed" />
          <rect x="2" y="418" width="112" height="60" rx="12" fill="none" stroke="rgba(124,58,237,0.14)" strokeWidth="1.2" />
          <rect x="3" y="419" width="110" height="2.5" rx="1.25" fill="rgba(255,255,255,0.65)" />
          <circle cx="18" cy="440" r="8" fill="#ede9fe" />
          <rect x="13.5" y="442" width="2.6" height="5" rx="0.8" fill="#7c3aed" />
          <rect x="17.2" y="438" width="2.6" height="9" rx="0.8" fill="#7c3aed" />
          <rect x="20.9" y="434" width="2.6" height="13" rx="0.8" fill="#7c3aed" />
          <text x="32" y="438" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Built to Grow</text>
          <text x="9" y="458" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Scalable</text>
          <text x="9" y="472" fill="#7c3aed" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Startups to enterprise</text>
        </g>

        {/* W4 — bottom-right — Secure & Reliable */}
        <g className="abt-w4">
          <rect x="446" y="418" width="112" height="60" rx="12" fill="white" fillOpacity="0.93" filter="url(#abt-widget-shadow)" />
          <rect x="446" y="418" width="4" height="60" rx="2" fill="#d97706" />
          <rect x="446" y="418" width="112" height="60" rx="12" fill="none" stroke="rgba(217,119,6,0.14)" strokeWidth="1.2" />
          <rect x="447" y="419" width="110" height="2.5" rx="1.25" fill="rgba(255,255,255,0.65)" />
          <circle cx="462" cy="440" r="8" fill="#fef3c7" />
          <circle cx="462" cy="440" r="5.5" fill="none" stroke="#d97706" strokeWidth="1.2" />
          <path d="M 459,443 L 461.5,440.5 L 465,436.5" fill="none" stroke="#d97706" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="476" y="438" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Trust</text>
          <text x="454" y="458" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Secure</text>
          <text x="454" y="472" fill="#d97706" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Security &amp; performance</text>
        </g>
      </svg>
    </figure>
  )
}

/* ─── Page sections ──────────────────────────────────────────────────────── */

function AbtHeroSection() {
  const stats = [
    { value: 'AI-Powered',    label: 'Solutions & automation'  },
    { value: 'Omnichannel',   label: 'WhatsApp, Voice & SMS'   },
    { value: 'Secure',        label: 'Built for reliability'   },
  ] as const

  return (
    <section
      aria-labelledby="abt-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[620px] w-[620px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-violet-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="py-20 lg:py-28">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
              <Zap className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
                About Tekmorise
              </span>
            </div>

            <h1
              id="abt-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              AI-Powered Communication &amp; Business Automation for Modern Businesses
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Tekmorise helps businesses automate customer communication, streamline operations, and
              accelerate digital growth through AI solutions, workflow automation, cloud
              communication, and modern web technologies.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="/ai-solutions" className={btnSecondary}>
                Explore Solutions
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Value-prop row — border-top separator creates visual hierarchy between CTAs and trust points */}
            <div className="mt-10 border-t border-slate-100 pt-8">
              <div className="flex items-center">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={i > 0 ? 'ml-8 border-l border-slate-200 pl-8' : undefined}
                  >
                    <p className="text-2xl font-extrabold text-indigo-600">
                      {s.value}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-16">
            <HeroVisualization />
          </div>
        </div>
      </div>
    </section>
  )
}

function AbtWhoWeAreSection() {
  return (
    <section
      id="abt-who-we-are"
      aria-labelledby="abt-who-we-are-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — text */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                About Us
              </span>
            </div>
            <h2
              id="abt-who-we-are-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Who We Are
            </h2>
            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.8]">
                Tekmorise is a technology company helping businesses improve how they communicate
                with customers, automate daily operations, and grow in the digital era.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                We build{' '}
                <Link href="/ai-solutions" className={inlineLink}>AI solutions</Link>
                ,{' '}
                <Link href="/workflow-automation" className={inlineLink}>workflow automation</Link>
                ,{' '}
                <Link href="/messaging-solutions" className={inlineLink}>omnichannel messaging</Link>
                ,{' '}
                <Link href="/crm" className={inlineLink}>CRM platforms</Link>
                , and{' '}
                <Link href="/website-development" className={inlineLink}>modern websites</Link>
                {' '}— all designed to work together and scale with your business from day one.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                From growing startups to large enterprises, we work closely with our clients to
                understand their specific goals and deliver technology that creates real, measurable
                results — not just software.
              </p>
            </div>
          </div>

          {/* Right — highlight tiles */}
          <div className="space-y-4">
            {[
              {
                title: 'AI-Powered Technology',
                body: 'Every solution we build is designed to be intelligent, adaptive, and future-ready — not just functional today.',
              },
              {
                title: 'Business-First Mindset',
                body: 'We start by understanding your business and customers before recommending any technology.',
              },
              {
                title: 'Results-Focused Delivery',
                body: 'We measure success by the business outcomes we create for our clients, not the number of features shipped.',
              },
              {
                title: 'Always-On Support',
                body: 'Our team is available at every stage — from the first consultation through long-term growth and evolution.',
              },
            ].map((h) => (
              <div
                key={h.title}
                className={[
                  'flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5',
                  'shadow-[0_1px_4px_rgba(0,0,0,0.04)]',
                  'transition-[border-color,background-color,box-shadow] duration-150',
                  'hover:border-indigo-100 hover:bg-indigo-50/30 hover:shadow-[0_4px_12px_rgba(79,70,229,0.07)]',
                ].join(' ')}
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div>
                  <p className="mb-1 text-sm font-semibold text-slate-900">{h.title}</p>
                  <p className="text-sm leading-relaxed text-slate-500">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function AbtMissionVisionSection() {
  return (
    <section
      id="abt-mission-vision"
      aria-labelledby="abt-mission-vision-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="What Drives Us"
          headingId="abt-mission-vision-heading"
          heading="Our Mission &amp; Vision"
          description="The purpose and direction that guides every decision we make and every solution we build for our clients."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Mission */}
          <div
            className={[
              'relative overflow-hidden rounded-2xl p-10 shadow-lg',
              'bg-gradient-to-br from-indigo-600 to-indigo-800',
              'transition-shadow duration-200 hover:shadow-2xl',
            ].join(' ')}
          >
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
              <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-white/5" />
            </div>
            <div className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <Target className="h-6 w-6 text-white" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/60">
                Our Mission
              </p>
              <p className="text-2xl font-bold leading-snug text-white">
                Simplify. Automate. Grow.
              </p>
              <p className="mt-5 text-base leading-[1.8] text-white/75">
                Help businesses simplify communication and operations through modern technology —
                making enterprise-grade tools accessible, practical, and results-driven for
                companies of every size.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div
            className={[
              'relative overflow-hidden rounded-2xl p-10 shadow-lg',
              'bg-gradient-to-br from-violet-600 to-violet-800',
              'transition-shadow duration-200 hover:shadow-2xl',
            ].join(' ')}
          >
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
              <div className="absolute -bottom-12 -left-6 h-32 w-32 rounded-full bg-white/5" />
            </div>
            <div className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <Eye className="h-6 w-6 text-white" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/60">
                Our Vision
              </p>
              <p className="text-2xl font-bold leading-snug text-white">
                The Trusted Technology Partner.
              </p>
              <p className="mt-5 text-base leading-[1.8] text-white/75">
                To become the most trusted technology partner for businesses adopting AI,
                automation, and digital communication — helping them grow, compete, and lead in the
                modern marketplace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AbtWhyChooseSection() {
  return (
    <section
      id="abt-why-choose"
      aria-labelledby="abt-why-choose-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Tekmorise"
          headingId="abt-why-choose-heading"
          heading="Why Businesses Choose Tekmorise"
          description="The values and capabilities that make Tekmorise the right technology partner for your business growth."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ABT_WHY_CARDS.map((card) => (
            <AbtWhyCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AbtIndustriesSection() {
  return (
    <section
      id="abt-industries"
      aria-labelledby="abt-industries-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We Serve"
          headingId="abt-industries-heading"
          heading="Built for Businesses Across Every Industry"
          description="We have built and deployed solutions for businesses across industries, each with their own unique communication, automation, and digital challenges."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {ABT_INDUSTRIES.map((industry) => (
            <AbtIndustryCard key={industry.name} industry={industry} />
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-slate-500">
          Don&apos;t see your industry?{' '}
          <Link
            href="/contact"
            className="font-medium text-indigo-600 transition-colors duration-150 hover:text-indigo-800"
          >
            Talk to our team
          </Link>
          {' '}— we work across all business sectors.
        </p>
      </div>
    </section>
  )
}

function AbtTechnologiesSection() {
  return (
    <section
      id="abt-technologies"
      aria-labelledby="abt-technologies-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Tech Stack"
          headingId="abt-technologies-heading"
          heading="Technologies We Work With"
          description="We work with best-in-class AI, communication, and web technologies to build solutions that are reliable, intelligent, and built to last."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {ABT_TECHNOLOGIES.map((tech) => (
            <div
              key={tech.name}
              className={[
                'flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white p-4',
                'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
                'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
                'hover:-translate-y-0.5 hover:border-indigo-100 hover:shadow-[0_8px_24px_rgba(79,70,229,0.09),0_2px_6px_rgba(0,0,0,0.04)]',
              ].join(' ')}
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${tech.dotColor}`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{tech.name}</p>
                <p className="text-xs text-slate-500">{tech.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2">
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-slate-500"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="text-center text-sm text-slate-500">
            We select the right technology for your specific business requirements — not based on
            trends or vendor relationships.
          </p>
        </div>
      </div>
    </section>
  )
}

function AbtProcessSection() {
  return (
    <section
      id="abt-process"
      aria-labelledby="abt-process-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Work"
          headingId="abt-process-heading"
          heading="Our Working Process"
          description="A proven approach that keeps your project on track, your team informed, and delivers consistent results at every stage."
        />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute hidden h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent lg:block"
            style={{ top: '1.5rem', left: '12.5%', right: '12.5%' }}
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:items-stretch">
            {ABT_STEPS.map((step, i) => (
              <AbtStepCard key={step.number} step={step} isLast={i === ABT_STEPS.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function AbtContactCtaSection() {
  return (
    <GradientCta
      id="abt-contact"
      headingId="abt-contact-heading"
      eyebrow="Work With Us"
      heading="Let's Build Something Great Together"
      description="Whether you're looking to automate customer communication, modernize your business, or build a scalable digital solution, Tekmorise is ready to help."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      footnote={
        <>
          No setup fees · No lock-in contracts · Start in days
          <br />
          or{' '}
          <Link href="/#solutions" className="font-medium text-white underline underline-offset-2 hover:text-white">
            explore our solutions
          </Link>
        </>
      }
    />
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'About Us', url: ABOUT_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={aboutPageSchema({
          name: ABOUT_SEO.title,
          description: ABOUT_SEO.description,
          url: ABOUT_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Company' }, { label: 'About Us' }]} />
        <AbtHeroSection />
        <RevealSection>
          <AbtWhoWeAreSection />
        </RevealSection>
        <RevealSection>
          <AbtMissionVisionSection />
        </RevealSection>
        <RevealSection>
          <AbtWhyChooseSection />
        </RevealSection>
        <RevealSection>
          <AbtIndustriesSection />
        </RevealSection>
        <RevealSection>
          <AbtTechnologiesSection />
        </RevealSection>
        <RevealSection>
          <AbtProcessSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions
            slugs={['ai-solutions', 'workflow-automation', 'ai-communication-solutions']}
          />
        </RevealSection>
        <AbtContactCtaSection />
      </main>
    </>
  )
}
