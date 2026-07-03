import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  TrendingUp,
  LifeBuoy,
  Handshake,
  HelpCircle,
  Mail,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema, faqSchema, contactPageSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { CONTACT_INFO } from '@/constants'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { ContactForm } from './ContactForm'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { CONTACT_FAQS } from './contactFaqData'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

const CONTACT_SEO = {
  title: "Contact Us — Let's Talk About Your Business",
  description:
    'Get in touch with Tekmorise for AI solutions, workflow automation, cloud communication, CRM, or website development. Talk to an expert today.',
  canonical: '/contact',
}

export const metadata: Metadata = constructMetadata(CONTACT_SEO)

/* ─── Data ───────────────────────────────────────────────────────────────── */

type ContactOption = { Icon: LucideIcon; title: string; description: string }

const CONTACT_OPTIONS: ContactOption[] = [
  {
    Icon: TrendingUp,
    title: 'Sales',
    description:
      'Explore pricing, request a demo, or find the right solution for your business goals.',
  },
  {
    Icon: LifeBuoy,
    title: 'Technical Support',
    description:
      'Get help with an existing integration, troubleshoot an issue, or request platform assistance.',
  },
  {
    Icon: Handshake,
    title: 'Partnerships',
    description:
      'Explore reseller, agency, or technology integration partnerships with Tekmorise.',
  },
  {
    Icon: HelpCircle,
    title: 'General Enquiries',
    description:
      "Have a question that doesn't fit elsewhere? Reach out and we'll point you the right way.",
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

/* ─── Shared section header ──────────────────────────────────────────────── */

function SectionHeader({
  eyebrow,
  headingId,
  heading,
  description,
}: {
  eyebrow: string
  headingId: string
  heading: string
  description?: string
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
      {description && (
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
      )}
    </div>
  )
}

/* ─── Hero Visualization — Support Ecosystem ─────────────────────────────── */

function ContactHeroVisualization() {
  return (
    <figure
      role="img"
      aria-label="Tekmorise support ecosystem connecting the customer, support team, AI assistant, WhatsApp, email, phone, and CRM"
      className="relative flex items-center justify-center"
    >
      <style>{`
        @keyframes ct-dash {
          to { stroke-dashoffset: -22; }
        }
        @keyframes ct-float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes ct-hub-glow {
          0%, 100% { opacity: 0.16; }
          50%       { opacity: 0.44; }
        }
        @keyframes ct-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes ct-pulse-out {
          0%   { transform: scale(0.96); opacity: 0.55; }
          100% { transform: scale(1.30); opacity: 0; }
        }
        .ct-conn  { stroke-dasharray: 5 8; animation: ct-dash 2s linear infinite; }
        .ct-n1 { animation: ct-float 4.2s cubic-bezier(0.45,0,0.55,1) infinite 0s;   transform-box: fill-box; transform-origin: center; will-change: transform; }
        .ct-n2 { animation: ct-float 4.5s cubic-bezier(0.45,0,0.55,1) infinite 0.6s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .ct-n3 { animation: ct-float 4.6s cubic-bezier(0.45,0,0.55,1) infinite 1.1s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .ct-n4 { animation: ct-float 4.4s cubic-bezier(0.45,0,0.55,1) infinite 2.3s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .ct-n5 { animation: ct-float 4.8s cubic-bezier(0.45,0,0.55,1) infinite 3.4s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .ct-n6 { animation: ct-float 4.3s cubic-bezier(0.45,0,0.55,1) infinite 1.8s; transform-box: fill-box; transform-origin: center; will-change: transform; }
        .ct-hub-glow { animation: ct-hub-glow 3s ease-in-out infinite; will-change: opacity; }
        .ct-ring  { transform-box: fill-box; transform-origin: center; animation: ct-spin 32s linear infinite; will-change: transform; }
        .ct-pulse  { transform-box: fill-box; transform-origin: center; animation: ct-pulse-out 2.8s cubic-bezier(0,0.2,0.8,1) infinite;      will-change: transform, opacity; }
        @media (prefers-reduced-motion: reduce) {
          .ct-conn, .ct-n1, .ct-n2, .ct-n3, .ct-n4, .ct-n5, .ct-n6,
          .ct-hub-glow, .ct-ring, .ct-pulse {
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
          <linearGradient id="ct-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="ct-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id="ct-shadow-sm" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="ct-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <pattern id="ct-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.7" fill="#e2e8f0" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="560" height="480" fill="url(#ct-dots)" />

        <circle className="ct-pulse"  cx="280" cy="240" r="90" fill="none" stroke="#4f46e5" strokeWidth="1.5" strokeOpacity="0.38" />
        <circle className="ct-ring" cx="280" cy="240" r="108" fill="none" stroke="#a5b4fc" strokeOpacity="0.20" strokeWidth="1.2" strokeDasharray="7 18" />
        <ellipse className="ct-hub-glow" cx="280" cy="240" rx="110" ry="62" fill="none" stroke="#4f46e5" strokeWidth="42" strokeOpacity="0.10" />

        {/* Connection paths — hub to each channel */}
        <path className="ct-conn" d="M 280,210 L 280,97"          stroke="#a78bfa" strokeWidth="1.6" />
        <path className="ct-conn" d="M 333,213 Q 368,180 368,158" stroke="#25D366" strokeWidth="1.6" />
        <path className="ct-conn" d="M 333,267 Q 368,300 368,323" stroke="#4f46e5" strokeWidth="1.6" />
        <path className="ct-conn" d="M 280,270 L 280,383"          stroke="#6ee7b7" strokeWidth="1.6" />
        <path className="ct-conn" d="M 227,267 Q 192,300 192,323" stroke="#3B82F6" strokeWidth="1.6" />
        <path className="ct-conn" d="M 227,213 Q 192,180 192,158" stroke="#F59E0B" strokeWidth="1.6" />

        {/* Hub — Tekmorise Support Team */}
        <rect x="200" y="210" width="160" height="60" rx="16" fill="url(#ct-hub-grad)" filter="url(#ct-hub-shadow)" />
        <rect x="200" y="210" width="160" height="60" rx="16" fill="url(#ct-hub-shine)" />
        <rect x="200" y="210" width="160" height="60" rx="16" fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="1.2" />
        <rect x="214" y="220" width="28" height="16" rx="8" fill="rgba(255,255,255,0.22)" />
        <text x="228" y="232" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="0.5">TM</text>
        <text x="280" y="243" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="-0.2">Tekmorise</text>
        <text x="280" y="260" textAnchor="middle" fill="rgba(255,255,255,0.60)" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Support Team</text>

        {/* Customer — N */}
        <g className="ct-n1">
          <rect x="225" y="53" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#ct-shadow-sm)" />
          <rect x="225" y="53" width="3.5" height="44" rx="1.75" fill="#4f46e5" />
          <rect x="225" y="53" width="110" height="44" rx="10" fill="none" stroke="rgba(79,70,229,0.10)" strokeWidth="1.5" />
          <circle cx="243" cy="75" r="9" fill="#e0e7ff" />
          <circle cx="243" cy="72" r="3" fill="none" stroke="#4f46e5" strokeWidth="1.2" />
          <path d="M 237,80 C 237,76 249,76 249,80" fill="none" stroke="#4f46e5" strokeWidth="1.2" strokeLinecap="round" />
          <text x="261" y="69" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Customer</text>
          <text x="261" y="83" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Reaching out</text>
        </g>

        {/* WhatsApp — NE */}
        <g className="ct-n2">
          <rect x="368" y="136" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#ct-shadow-sm)" />
          <rect x="368" y="136" width="3.5" height="44" rx="1.75" fill="#25D366" />
          <rect x="368" y="136" width="110" height="44" rx="10" fill="none" stroke="rgba(37,211,102,0.12)" strokeWidth="1.5" />
          <circle cx="386" cy="158" r="9" fill="#dcfce7" />
          <path d="M 381,153 h10 a3,3 0 0 1 3,3 v6 a3,3 0 0 1 -3,3 h-6 l-4,3 v-3 h0 a3,3 0 0 1 -3,-3 v-6 a3,3 0 0 1 3,-3 z" fill="none" stroke="#16a34a" strokeWidth="1.1" />
          <text x="404" y="152" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">WhatsApp</text>
          <text x="404" y="166" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Instant chat</text>
        </g>

        {/* CRM — SE */}
        <g className="ct-n3">
          <rect x="368" y="301" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#ct-shadow-sm)" />
          <rect x="368" y="301" width="3.5" height="44" rx="1.75" fill="#4f46e5" />
          <rect x="368" y="301" width="110" height="44" rx="10" fill="none" stroke="rgba(79,70,229,0.10)" strokeWidth="1.5" />
          <circle cx="386" cy="323" r="9" fill="#e0e7ff" />
          <circle cx="386" cy="319" r="3" fill="none" stroke="#4f46e5" strokeWidth="1.2" />
          <path d="M 380,328 C 380,324 392,324 392,328" fill="none" stroke="#4f46e5" strokeWidth="1.2" strokeLinecap="round" />
          <text x="404" y="317" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">CRM</text>
          <text x="404" y="331" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Customer record</text>
        </g>

        {/* AI Assistant — S */}
        <g className="ct-n4">
          <rect x="225" y="383" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#ct-shadow-sm)" />
          <rect x="225" y="383" width="3.5" height="44" rx="1.75" fill="#7c3aed" />
          <rect x="225" y="383" width="110" height="44" rx="10" fill="none" stroke="rgba(124,58,237,0.10)" strokeWidth="1.5" />
          <circle cx="243" cy="405" r="9" fill="#ede9fe" />
          <circle cx="239" cy="401" r="1.8" fill="#7c3aed" /><circle cx="247" cy="401" r="1.8" fill="#7c3aed" />
          <circle cx="239" cy="409" r="1.8" fill="#7c3aed" /><circle cx="247" cy="409" r="1.8" fill="#7c3aed" />
          <circle cx="243" cy="405" r="1.5" fill="#7c3aed" />
          <line x1="239" y1="401" x2="243" y2="405" stroke="#7c3aed" strokeWidth="0.9" />
          <line x1="247" y1="401" x2="243" y2="405" stroke="#7c3aed" strokeWidth="0.9" />
          <line x1="239" y1="409" x2="243" y2="405" stroke="#7c3aed" strokeWidth="0.9" />
          <line x1="247" y1="409" x2="243" y2="405" stroke="#7c3aed" strokeWidth="0.9" />
          <text x="261" y="399" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">AI Assistant</text>
          <text x="261" y="413" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">24/7 first response</text>
        </g>

        {/* Email — SW */}
        <g className="ct-n5">
          <rect x="82" y="301" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#ct-shadow-sm)" />
          <rect x="82" y="301" width="3.5" height="44" rx="1.75" fill="#3B82F6" />
          <rect x="82" y="301" width="110" height="44" rx="10" fill="none" stroke="rgba(59,130,246,0.10)" strokeWidth="1.5" />
          <circle cx="100" cy="323" r="9" fill="#dbeafe" />
          <rect x="94" y="318" width="12" height="8" rx="1.5" fill="none" stroke="#3B82F6" strokeWidth="1.1" />
          <path d="M 94,319 L 100,323 L 106,319" fill="none" stroke="#3B82F6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          <text x="118" y="317" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Email</text>
          <text x="118" y="331" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Detailed enquiries</text>
        </g>

        {/* Phone — NW */}
        <g className="ct-n6">
          <rect x="82" y="136" width="110" height="44" rx="10" fill="white" fillOpacity="0.94" filter="url(#ct-shadow-sm)" />
          <rect x="82" y="136" width="3.5" height="44" rx="1.75" fill="#F59E0B" />
          <rect x="82" y="136" width="110" height="44" rx="10" fill="none" stroke="rgba(245,158,11,0.12)" strokeWidth="1.5" />
          <circle cx="100" cy="158" r="9" fill="#fef3c7" />
          <path d="M 96,153.5 c1.5,-0.8 2.7,0 3.2,1 l0.9,1.8 c0.3,0.7 0,1.4 -0.5,1.8 l-0.8,0.6 c0.8,1.6 2,2.8 3.6,3.6 l0.6,-0.8 c0.4,-0.5 1.1,-0.8 1.8,-0.5 l1.8,0.9 c1,0.5 1.8,1.7 1,3.2 c-0.8,1.5 -2.5,2.1 -4,1.6 c-3.6,-1.2 -6.6,-4.2 -7.8,-7.8 c-0.5,-1.5 0.1,-3.2 1.6,-4 z" fill="none" stroke="#d97706" strokeWidth="1" strokeLinejoin="round" />
          <text x="118" y="152" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Phone</text>
          <text x="118" y="166" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Direct line</text>
        </g>
      </svg>
    </figure>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function CtHeroSection() {
  return (
    <section
      aria-labelledby="ct-hero-heading"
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
              <Mail className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
                Contact Us
              </span>
            </div>

            <h1
              id="ct-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Let&apos;s Talk About Your Business
            </h1>

            <p className="mb-10 max-w-[52ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Whether you&apos;re looking for AI solutions, workflow automation, cloud
              communication, CRM, or website development, our team is here to help you find the
              right solution.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="#contact-form" className={btnPrimary}>
                Talk to an Expert
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-16">
            <ContactHeroVisualization />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Contact Options ────────────────────────────────────────────────────── */

function CtOptionCard({ option }: { option: ContactOption }) {
  const { Icon } = option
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
        {option.title}
      </h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-500">{option.description}</p>
      <Link
        href="#contact-form"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors duration-150 hover:text-indigo-800"
      >
        Get in touch
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

function CtContactOptionsSection() {
  return (
    <section
      id="contact-options"
      aria-labelledby="ct-options-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How Can We Help"
          headingId="ct-options-heading"
          heading="Reach the Right Team, Right Away"
          description="Pick the option that best matches your enquiry and we'll route you to the right specialist."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CONTACT_OPTIONS.map((option) => (
            <CtOptionCard key={option.title} option={option} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Contact Form Section ───────────────────────────────────────────────── */

function CtFormSection() {
  return (
    <section
      id="contact-form"
      aria-labelledby="ct-form-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Get In Touch
            </span>
          </div>
          <h2
            id="ct-form-heading"
            className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Tell Us About Your Business
          </h2>
        </div>
        <div className="mx-auto mt-12 max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

/* ─── Office Information + Business Hours + Map ──────────────────────────── */

function CtOfficeSection() {
  return (
    <section
      id="office"
      aria-labelledby="ct-office-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visit Us"
          headingId="ct-office-heading"
          heading="Office Information &amp; Hours"
          description="Reach us directly, or stop by during business hours — details below."
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left — office info + hours */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="mb-5 text-base font-semibold text-slate-900">Office Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Office Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-4 rounded-lg transition-colors duration-150 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100"
                    aria-hidden="true"
                  >
                    <Mail className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Business Email
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-start gap-4 rounded-lg transition-colors duration-150 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100"
                    aria-hidden="true"
                  >
                    <Phone className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Phone Number
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100"
                  aria-hidden="true"
                >
                  <Clock className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Business Hours</h3>
              </div>
              <dl className="space-y-3">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-500">{CONTACT_INFO.hours.weekday}</dt>
                  <dd className="text-sm font-medium text-slate-700">
                    {CONTACT_INFO.hours.weekdayTime}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-500">{CONTACT_INFO.hours.weekend}</dt>
                  <dd className="text-sm font-medium text-slate-700">
                    {CONTACT_INFO.hours.weekendTime}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right — map placeholder */}
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white shadow-sm">
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-16 text-center">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 ring-1 ring-indigo-100"
                aria-hidden="true"
              >
                <MapPin className="h-6 w-6 text-indigo-600" />
              </div>
              <p className="text-sm font-semibold text-slate-700">Map integration coming soon</p>
              <p className="max-w-[32ch] text-sm leading-relaxed text-slate-500">
                {CONTACT_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ ─────────────────────────────────────────────────────────────────── */

function CtFaqSection() {
  return (
    <section
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
      aria-labelledby="ct-faq-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          headingId="ct-faq-heading"
          heading="Frequently Asked Questions"
          description="Quick answers to the most common questions about getting in touch with Tekmorise."
        />
        <FaqAccordion faqs={CONTACT_FAQS} idPrefix="contact-faq" />
      </div>
    </section>
  )
}

/* ─── Final CTA ──────────────────────────────────────────────────────────── */

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function ContactPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Contact Us', url: CONTACT_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={contactPageSchema({
          name: CONTACT_SEO.title,
          description: CONTACT_SEO.description,
          url: CONTACT_SEO.canonical,
        })}
      />
      <JsonLd schema={faqSchema(CONTACT_FAQS)} />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Contact Us' }]} />
        <CtHeroSection />
        <RevealSection>
          <CtContactOptionsSection />
        </RevealSection>
        <RevealSection>
          <CtFormSection />
        </RevealSection>
        <RevealSection>
          <CtOfficeSection />
        </RevealSection>
        <RevealSection>
          <CtFaqSection />
        </RevealSection>
        <GradientCta
          headingId="ct-final-cta-heading"
          heading="Ready to Start Your Project?"
          description="Tell us about your business and our team will help you find the right AI, automation, or communication solution."
          buttonLabel="Contact Sales"
          buttonHref="#contact-form"
          footnote="No setup fees · No lock-in contracts · Start in days"
        />
      </main>
    </>
  )
}
