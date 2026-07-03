import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Zap,
  Clock,
  MessageSquare,
  TrendingDown,
  ThumbsUp,
  BarChart3,
  Mic,
  MessageCircle,
  Globe,
  Target,
  Settings,
  Headphones,
  Calendar,
  Users,
  Package,
  HelpCircle,
  Moon,
  Lightbulb,
  Layers,
  Code2,
  Rocket,
  CheckCircle2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { RelatedSolutions } from '@/components/sections/RelatedSolutions'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

const AI_COMM_SEO = {
  title: 'AI Communication Solutions — Automate Every Conversation',
  description:
    'Deploy AI-powered communication across chat, voice, WhatsApp, and web. Automate customer interactions, reduce response times, and deliver 24/7 support.',
  canonical: '/ai-communication-solutions',
}

export const metadata: Metadata = constructMetadata(AI_COMM_SEO)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Benefit = { Icon: LucideIcon; title: string; description: string }
type AicSolution = {
  Icon: LucideIcon
  title: string
  description: string
  bullets: string[]
  panelColor: string
}
type UseCase = { Icon: LucideIcon; title: string; description: string; flow: string[] }
type Step = { Icon: LucideIcon; number: number; title: string; description: string }
type Tech = { name: string; category: string }
type CompRow = { label: string; chatbot: string; voice: string }

/* ─── Data ───────────────────────────────────────────────────────────────── */

const AIC_BENEFITS: Benefit[] = [
  {
    Icon: Clock,
    title: '24×7 Customer Support',
    description:
      'AI handles customer questions around the clock — on weekends, holidays, and after hours — without adding staff or increasing costs.',
  },
  {
    Icon: Zap,
    title: 'Faster Response Times',
    description:
      'Respond to every customer inquiry in seconds, not hours. AI eliminates wait times that cost businesses sales and customer loyalty.',
  },
  {
    Icon: MessageSquare,
    title: 'Never Miss Customer Inquiries',
    description:
      'Every message, call, and chat is captured and responded to automatically. No inquiry goes unanswered, no lead is ever lost.',
  },
  {
    Icon: TrendingDown,
    title: 'Lower Support Costs',
    description:
      'Handle a higher volume of customer interactions without growing your support team. AI scales with your business at a fraction of the cost.',
  },
  {
    Icon: ThumbsUp,
    title: 'Better Customer Satisfaction',
    description:
      'Consistent, fast, and helpful responses across every channel create customer experiences that build long-term trust and repeat business.',
  },
  {
    Icon: BarChart3,
    title: 'Scalable Business Communication',
    description:
      'Whether you handle 100 or 100,000 conversations a day, AI scales instantly to meet demand without any additional overhead.',
  },
]

const AIC_SOLUTIONS: AicSolution[] = [
  {
    Icon: MessageSquare,
    title: 'AI Chatbot',
    description:
      'Deploy an AI chatbot that handles customer queries, captures leads, and delivers support across your website, WhatsApp, and mobile app — 24 hours a day, 7 days a week.',
    bullets: [
      'Instant answers to customer questions',
      'Lead capture and qualification',
      'Seamless handoff to human agents',
      '24/7 customer support without additional staff',
    ],
    panelColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
  },
  {
    Icon: Mic,
    title: 'AI Voice Agent',
    description:
      'Handle inbound calls automatically with an AI voice agent that books appointments, answers FAQs, and routes callers — with no hold times and no limits on call volume.',
    bullets: [
      'Handles inbound and outbound calls automatically',
      'Books appointments without human involvement',
      'Answers frequently asked questions by voice',
      'Escalates to human agents when needed',
    ],
    panelColor: 'bg-gradient-to-br from-violet-500 to-purple-600',
  },
  {
    Icon: MessageCircle,
    title: 'WhatsApp AI Assistant',
    description:
      "Turn WhatsApp into a fully automated customer communication channel. Send personalised messages, respond to inquiries, and manage bookings on the world's most-used messaging platform.",
    bullets: [
      'Automated replies and follow-ups on WhatsApp',
      'Personalised customer communication at scale',
      'Order updates and booking confirmations',
      'Lead qualification via WhatsApp conversations',
    ],
    panelColor: 'bg-gradient-to-br from-emerald-500 to-green-600',
  },
  {
    Icon: Globe,
    title: 'Website AI Assistant',
    description:
      'Add an AI-powered chat widget to your website that engages visitors, answers product questions, and captures leads — turning more site visitors into paying customers.',
    bullets: [
      'Proactive visitor engagement on every page',
      'Instant answers to product and service questions',
      'Lead capture without dedicated agents',
      'Works 24/7 on every page of your website',
    ],
    panelColor: 'bg-gradient-to-br from-sky-500 to-blue-600',
  },
  {
    Icon: Target,
    title: 'AI Lead Qualification',
    description:
      'Stop chasing unqualified leads. AI engages every inbound inquiry, asks the right questions, scores prospects, and delivers only sales-ready leads directly to your sales team.',
    bullets: [
      'Qualifies every lead the moment they reach out',
      'Asks discovery questions automatically',
      'Scores and routes leads to the right team member',
      'Reduces time wasted on unqualified prospects',
    ],
    panelColor: 'bg-gradient-to-br from-orange-500 to-amber-500',
  },
  {
    Icon: Settings,
    title: 'Custom AI Communication Solutions',
    description:
      'Have unique communication requirements that off-the-shelf tools cannot handle? We design and build fully custom AI communication solutions tailored to your industry and workflows.',
    bullets: [
      'Built around your specific business needs',
      'Integrates with your existing systems and tools',
      'Trained on your products, services, and data',
      'Dedicated support and ongoing optimisation',
    ],
    panelColor: 'bg-gradient-to-br from-slate-600 to-slate-800',
  },
]

const COMPARISON_ROWS: CompRow[] = [
  {
    label: 'Best For',
    chatbot: 'Text-based conversations, messaging platforms, and website chat',
    voice: 'Phone interactions, appointment booking, and verbal enquiries',
  },
  {
    label: 'Communication Channel',
    chatbot: 'Website, WhatsApp, mobile app, and messaging platforms',
    voice: 'Phone calls — inbound and outbound',
  },
  {
    label: 'Availability',
    chatbot: '24/7 across all messaging channels simultaneously',
    voice: '24/7 on phone — no hold times, no missed calls',
  },
  {
    label: 'Customer Experience',
    chatbot: 'Instant text responses — easy to use on mobile and desktop',
    voice: 'Natural voice conversation — feels like talking to a real person',
  },
  {
    label: 'Typical Business Use Cases',
    chatbot: 'Support queries, lead capture, FAQs, order tracking',
    voice: 'Appointment scheduling, customer follow-ups, IVR replacement',
  },
]

const AIC_USE_CASES: UseCase[] = [
  {
    Icon: Headphones,
    title: 'Customer Support',
    description:
      'Resolve customer queries instantly across chat, WhatsApp, and voice — 24/7, without waiting for a support agent to become available.',
    flow: ['Customer Query', 'AI Handles', 'Issue Resolved'],
  },
  {
    Icon: Calendar,
    title: 'Appointment Booking',
    description:
      'Let AI handle appointment scheduling via chat or voice — checking availability, confirming bookings, and sending reminders without any manual effort.',
    flow: ['Customer Request', 'AI Schedules', 'Booking Confirmed'],
  },
  {
    Icon: Users,
    title: 'Lead Qualification',
    description:
      'AI captures every inbound inquiry, asks the right discovery questions, and routes only qualified prospects to your sales team — so your team closes more deals.',
    flow: ['New Inquiry', 'AI Qualifies', 'Sales Team'],
  },
  {
    Icon: Package,
    title: 'Order Status Updates',
    description:
      'Customers get instant, accurate order status updates via WhatsApp or chat — without calling support or waiting in a queue.',
    flow: ['Order Query', 'AI Checks', 'Status Sent'],
  },
  {
    Icon: HelpCircle,
    title: 'Frequently Asked Questions',
    description:
      'AI answers your most common customer questions instantly and consistently — across every channel, every day, without any agent involvement.',
    flow: ['Customer FAQ', 'AI Answers', 'Customer Satisfied'],
  },
  {
    Icon: Moon,
    title: 'After-Hours Customer Assistance',
    description:
      'Never lose a customer to closing time. AI handles enquiries, captures leads, and resolves issues even when your office is closed.',
    flow: ['After-Hours Query', 'AI Responds', '24/7 Coverage'],
  },
]

const AIC_TECHNOLOGIES: Tech[] = [
  { name: 'OpenAI', category: 'Conversational Intelligence' },
  { name: 'Google Gemini', category: 'Multimodal AI' },
  { name: 'Claude', category: 'Long Context Understanding' },
  { name: 'Llama', category: 'Open AI Models' },
  { name: 'LangChain', category: 'AI Workflow Orchestration' },
]

const AIC_STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Business Consultation',
    description:
      'We begin by understanding your business, your customers, and your communication goals. This shapes every decision in the solution we build for you.',
  },
  {
    Icon: Layers,
    number: 2,
    title: 'Conversation Design',
    description:
      'We design the conversation flows, responses, and escalation paths your AI will follow — ensuring natural, helpful interactions for every customer scenario.',
  },
  {
    Icon: Code2,
    number: 3,
    title: 'AI Training & Integration',
    description:
      'We train and configure the AI using your business data, then integrate it with your existing systems — CRM, WhatsApp, telephony, and more.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Go Live & Continuous Improvement',
    description:
      'We deploy your solution and monitor performance in real time, continuously refining the AI to improve accuracy and deliver better business outcomes.',
  },
]

/* ─── Button styles ──────────────────────────────────────────────────────── */

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-violet-600 to-indigo-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-violet-700 hover:to-indigo-700 hover:shadow-[0_6px_20px_rgba(124,58,237,0.40)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'inline-flex items-center gap-2 rounded-xl border border-slate-200',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-all duration-200',
  'hover:border-violet-300 hover:text-violet-700',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2',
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

/* ─── Benefit card ───────────────────────────────────────────────────────── */

function BenefitCard({ benefit }: { benefit: Benefit }) {
  const { Icon } = benefit
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100/80',
        'bg-gradient-to-b from-white to-slate-50/40 p-7',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-violet-100 hover:shadow-[0_20px_48px_rgba(109,40,217,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-violet-50 to-indigo-50 ring-1 ring-violet-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-violet-600" strokeWidth={1.75} />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {benefit.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{benefit.description}</p>
    </div>
  )
}

/* ─── Solution components ────────────────────────────────────────────────── */

function AicSolutionPanel({ solution }: { solution: AicSolution }) {
  const { Icon } = solution
  return (
    <div
      className={[
        'relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl p-10 lg:min-h-[360px]',
        solution.panelColor,
      ].join(' ')}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-xl" />
      <div className="relative text-center">
        <div
          className={[
            'mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl',
            'bg-white/15 ring-1 ring-white/25',
            'shadow-[0_8px_32px_rgba(0,0,0,0.14)]',
          ].join(' ')}
        >
          <Icon className="h-8 w-8 text-white" strokeWidth={1.5} />
        </div>
        <p className="text-base font-semibold text-white">{solution.title}</p>
        <p className="mt-1.5 text-sm text-white/60">AI Communication Solution</p>
      </div>
    </div>
  )
}

function AicSolutionBlock({ solution, index }: { solution: AicSolution; index: number }) {
  const { Icon } = solution
  const isTextLeft = index % 2 === 0
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={isTextLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-gradient-to-br from-indigo-50 to-violet-50 ring-1 ring-indigo-100',
          ].join(' ')}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5 text-indigo-600" strokeWidth={1.75} />
        </div>
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          {solution.title}
        </h3>
        <p className="mb-7 max-w-[44ch] text-base leading-[1.8] text-slate-600">
          {solution.description}
        </p>
        <ul className="space-y-3">
          {solution.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-slate-600"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                aria-hidden="true"
                strokeWidth={2}
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
      <div className={`self-stretch ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}>
        <AicSolutionPanel solution={solution} />
      </div>
    </div>
  )
}

/* ─── Conversation flow preview ──────────────────────────────────────────── */

const CONV_STEP_STYLES = [
  { pill: 'bg-slate-100 border-slate-200 text-slate-700', dot: 'bg-slate-400' },
  { pill: 'bg-violet-50 border-violet-100 text-violet-700', dot: 'bg-violet-500' },
  { pill: 'bg-emerald-50 border-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
] as const

function ConvFlow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
      {steps.map((step, i) => {
        const style = CONV_STEP_STYLES[Math.min(i, CONV_STEP_STYLES.length - 1)]!
        return (
          <Fragment key={step}>
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[0.6875rem] font-medium ${style.pill}`}
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
              {step}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className="h-3 w-3 shrink-0 text-slate-300" aria-hidden="true" />
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

/* ─── Use case card ──────────────────────────────────────────────────────── */

function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const { Icon } = useCase
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100/80',
        'bg-gradient-to-b from-white to-slate-50/40 p-7',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-violet-100 hover:shadow-[0_20px_48px_rgba(109,40,217,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-violet-50 to-indigo-50 ring-1 ring-violet-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-violet-600" strokeWidth={1.75} />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {useCase.title}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{useCase.description}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2.5 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
          Conversation Flow
        </p>
        <ConvFlow steps={useCase.flow} />
      </div>
    </div>
  )
}

/* ─── Timeline step card ─────────────────────────────────────────────────── */

function AicStepCard({ step, isLast }: { step: Step; isLast: boolean }) {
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
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-violet-200 to-slate-100 lg:hidden"
        />
      )}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white shadow-[0_4px_14px_rgba(124,58,237,0.35)] ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100/80',
          'bg-gradient-to-b from-white to-slate-50/40 p-7',
          'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
          'hover:-translate-y-1 hover:border-violet-100 hover:shadow-[0_16px_40px_rgba(109,40,217,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-gradient-to-br from-violet-50 to-indigo-50 ring-1 ring-violet-100',
            'transition-transform duration-200 ease-out group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-violet-600" strokeWidth={1.75} />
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

/* ─── Hero Illustration — "AI Communication Engine" Ecosystem Diagram ──────
 *
 * Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("AI Communication
 * Engine") connected to 6 satellites (Customer, AI Assistant, Knowledge
 * Base, CRM, Human Agent, Analytics Dashboard). The brief's 8-step
 * conversation journey (customer message → AI understanding → intent
 * detection → knowledge base → personalized response → human handoff →
 * conversation analytics → customer satisfaction) is told implicitly by the
 * clockwise node order plus 3 value-prop widgets (Instant, AI-Powered,
 * Trusted) — content only, no invented usage numbers (Sprint 35.4A).
 */

const AIC2_DIAGRAM_CSS = `
  .aic2-n1,.aic2-n2,.aic2-n3,.aic2-n4,.aic2-n5,.aic2-n6,.aic2-hub,.aic2-w1,.aic2-w2,.aic2-w3,.aic2-ring{will-change:transform}
  .aic2-n1{animation:aic2-float 4.2s ease-in-out infinite 0s}
  .aic2-n2{animation:aic2-float 4.5s ease-in-out infinite .5s}
  .aic2-n3{animation:aic2-float 4.7s ease-in-out infinite 1s}
  .aic2-n4{animation:aic2-float 4.1s ease-in-out infinite 1.5s}
  .aic2-n5{animation:aic2-float 4.6s ease-in-out infinite 2s}
  .aic2-n6{animation:aic2-float 4.3s ease-in-out infinite 2.5s}
  @keyframes aic2-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .aic2-hub{animation:aic2-hub-float 5.2s ease-in-out infinite}
  @keyframes aic2-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .aic2-w1{animation:aic2-float 4.4s ease-in-out infinite 0s}
  .aic2-w2{animation:aic2-float 4.6s ease-in-out infinite .7s}
  .aic2-w3{animation:aic2-float 4.8s ease-in-out infinite 1.4s}
  .aic2-ring{transform-origin:240px 280px;animation:aic2-ring-spin 20s linear infinite}
  @keyframes aic2-ring-spin{to{transform:rotate(360deg)}}
  .aic2-ln{stroke-dasharray:5 7;animation:aic2-march 1.7s linear infinite}
  @keyframes aic2-march{to{stroke-dashoffset:-16}}
  .aic2-glow{animation:aic2-glow-pulse 3.2s ease-in-out infinite}
  @keyframes aic2-glow-pulse{0%,100%{opacity:0.18}50%{opacity:0.46}}
  .aic2-live{animation:aic2-live-blink 2s ease-in-out infinite}
  @keyframes aic2-live-blink{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:1;transform:scale(1.2)}}
  .aic2-dot1,.aic2-dot2,.aic2-dot3{animation:aic2-typing 1.2s ease-in-out infinite}
  .aic2-dot2{animation-delay:.15s}
  .aic2-dot3{animation-delay:.3s}
  @keyframes aic2-typing{0%,100%{opacity:.35;transform:translateY(0)}50%{opacity:1;transform:translateY(-1.5px)}}
  .aic2-p1{offset-path:path('M 240,251 L 240,125');animation:aic2-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .aic2-p2{offset-path:path('M 300,255 Q 330,220 337,190');animation:aic2-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .42s}
  .aic2-p3{offset-path:path('M 300,305 Q 330,340 337,370');animation:aic2-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .84s}
  .aic2-p4{offset-path:path('M 240,309 L 240,435');animation:aic2-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.26s}
  .aic2-p5{offset-path:path('M 180,305 Q 150,340 143,370');animation:aic2-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.68s}
  .aic2-p6{offset-path:path('M 180,255 Q 150,220 143,190');animation:aic2-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 2.1s}
  @keyframes aic2-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media (prefers-reduced-motion: reduce) {
    .aic2-n1,.aic2-n2,.aic2-n3,.aic2-n4,.aic2-n5,.aic2-n6,.aic2-hub,.aic2-w1,.aic2-w2,.aic2-w3,.aic2-ring,.aic2-live{animation:none;will-change:auto}
    .aic2-ln{animation:none;stroke-dasharray:none}
    .aic2-glow{animation:none;opacity:0.24}
    .aic2-dot1,.aic2-dot2,.aic2-dot3{animation:none;opacity:0.7}
    .aic2-p1,.aic2-p2,.aic2-p3,.aic2-p4,.aic2-p5,.aic2-p6{display:none}
  }
`

type Aic2Node = {
  className: string
  x: number
  y: number
  title: string
  subtitle: string
  accent: string
  iconBg: string
  glyph: React.ReactNode
  badge?: React.ReactNode
}

function Aic2SatelliteNode({ node }: { node: Aic2Node }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 22
  const iconCy = y + 25
  return (
    <g className={node.className}>
      <rect x={x} y={y} width="118" height="50" rx="12" fill="white" fillOpacity="0.95" filter="url(#aic2-node-shadow)" />
      <rect x={x} y={y} width="118" height="50" rx="12" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1.5" />
      <rect x={x} y={y + 7} width="3" height="36" rx="1.5" fill={accent} />
      <circle cx={iconCx} cy={iconCy} r="10" fill={iconBg} />
      <g transform={`translate(${iconCx}, ${iconCy})`} style={{ color: accent }}>{glyph}</g>
      <text x={x + 40} y={y + 21} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">
        {title}
      </text>
      <text x={x + 40} y={y + 34} fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8">
        {subtitle}
      </text>
      {badge}
    </g>
  )
}

function Aic2ChatBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#aic2-widget-shadow)" />
      <circle r="9" fill="none" stroke="#2563eb" strokeOpacity="0.2" strokeWidth="1" />
      <g fill="#2563eb">
        <circle cx="-2.6" cy="0" r="1.15" className="aic2-dot1" />
        <circle cx="0" cy="0" r="1.15" className="aic2-dot2" />
        <circle cx="2.6" cy="0" r="1.15" className="aic2-dot3" />
      </g>
    </g>
  )
}

function Aic2AiBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#aic2-widget-shadow)" />
      <circle r="9" fill="none" stroke="#7c3aed" strokeOpacity="0.2" strokeWidth="1" />
      <circle r="3.2" fill="#7c3aed" className="aic2-live" />
    </g>
  )
}

/* ─── Node glyphs — simple line-art, currentColor so one glyph serves every accent ─ */

const Aic2CustomerGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="0" cy="-2.6" r="2.3" />
    <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
  </g>
)

const Aic2BrainGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M -1,-5 C -3.6,-5 -4.6,-2.8 -3.4,-1.2 C -4.8,-0.2 -4.6,2.2 -2.8,2.8 C -2.8,4.4 -1.2,5.2 0,4.4 C 1.2,5.2 2.8,4.4 2.8,2.8 C 4.6,2.2 4.8,-0.2 3.4,-1.2 C 4.6,-2.8 3.6,-5 1,-5 C 0.4,-5.6 -0.4,-5.6 -1,-5 Z" />
    <path d="M 0,-5 L 0,4.6 M -2.2,-1.6 Q 0,-0.6 -2.2,1.4 M 2.2,-1.6 Q 0,-0.6 2.2,1.4" strokeWidth="0.9" />
  </g>
)

const Aic2DocGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <path d="M -3.4,-5 L 1.2,-5 L 3.4,-2.8 L 3.4,5 L -3.4,5 Z" strokeLinejoin="round" />
    <path d="M 1.2,-5 L 1.2,-2.8 L 3.4,-2.8" strokeLinejoin="round" />
    <line x1="-1.6" y1="-0.4" x2="1.6" y2="-0.4" />
    <line x1="-1.6" y1="1.6" x2="1.6" y2="1.6" />
  </g>
)

const Aic2CrmGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <ellipse cx="0" cy="-3" rx="4.2" ry="1.6" />
    <path d="M -4.2,-3 L -4.2,3 A 4.2,1.6 0 0 0 4.2,3 L 4.2,-3" />
    <path d="M -4.2,0 A 4.2,1.6 0 0 0 4.2,0" />
  </g>
)

const Aic2AgentGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M -4,0 Q -4,-5.2 0,-5.2 Q 4,-5.2 4,0" strokeLinecap="round" />
    <rect x="-5" y="0" width="2.8" height="4.4" rx="1.3" fill="currentColor" strokeWidth="0" />
    <rect x="2.2" y="0" width="2.8" height="4.4" rx="1.3" fill="currentColor" strokeWidth="0" />
  </g>
)

const Aic2AnalyticsGlyph = (
  <g fill="currentColor">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

/* ─── Satellite node definitions (clockwise from top, following the conversation flow) ─ */

const AIC2_NODES: Aic2Node[] = [
  {
    className: 'aic2-n1',
    x: 181, y: 75,
    title: 'Customer',
    subtitle: 'Sends a message',
    accent: '#2563eb',
    iconBg: '#dbeafe',
    glyph: Aic2CustomerGlyph,
    badge: <Aic2ChatBadge cx={289} cy={73} />,
  },
  {
    className: 'aic2-n2',
    x: 337, y: 165,
    title: 'AI Assistant',
    subtitle: 'Understands intent',
    accent: '#7c3aed',
    iconBg: '#ede9fe',
    glyph: Aic2BrainGlyph,
    badge: <Aic2AiBadge cx={445} cy={163} />,
  },
  {
    className: 'aic2-n3',
    x: 337, y: 345,
    title: 'Knowledge Base',
    subtitle: 'Finds the answer',
    accent: '#d97706',
    iconBg: '#fef3c7',
    glyph: Aic2DocGlyph,
  },
  {
    className: 'aic2-n4',
    x: 181, y: 435,
    title: 'CRM',
    subtitle: 'Customer context',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: Aic2CrmGlyph,
  },
  {
    className: 'aic2-n5',
    x: 25, y: 345,
    title: 'Human Agent',
    subtitle: 'Live handoff',
    accent: '#16a34a',
    iconBg: '#dcfce7',
    glyph: Aic2AgentGlyph,
  },
  {
    className: 'aic2-n6',
    x: 25, y: 165,
    title: 'Analytics Dashboard',
    subtitle: 'Tracks satisfaction',
    accent: '#0d9488',
    iconBg: '#ccfbf1',
    glyph: Aic2AnalyticsGlyph,
  },
]

const AIC2_CONNECTORS = [
  'M 240,251 L 240,125',
  'M 300,255 Q 330,220 337,190',
  'M 300,305 Q 330,340 337,370',
  'M 240,309 L 240,435',
  'M 180,305 Q 150,340 143,370',
  'M 180,255 Q 150,220 143,190',
]

function Aic2StatWidget({
  className, x, y, w, accent, label, value, valueSize = 16,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; valueSize?: number
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="50" rx="11" fill="white" fillOpacity="0.97" filter="url(#aic2-widget-shadow)" />
      <rect x={x} y={y} width={w} height="50" rx="11" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
      <rect x={x} y={y} width="3" height="50" rx="1.5" fill={accent} />
      <text x={x + 14} y={y + 20} fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8" fontWeight="500">
        {label}
      </text>
      <text x={x + 14} y={y + 38} fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize={valueSize} fontWeight="800">
        {value}
      </text>
    </g>
  )
}

function HeroVisualization() {
  return (
    <figure
      role="img"
      aria-label="AI Communication Engine ecosystem diagram: the engine at the center, connected to Customer, AI Assistant, Knowledge Base, CRM, Human Agent, and Analytics Dashboard, with live stats for response time, AI resolution rate, and customer satisfaction"
      className="relative mx-auto w-full max-w-[480px] select-none"
    >
      <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{AIC2_DIAGRAM_CSS}</style>
          <linearGradient id="aic2-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="aic2-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="aic2-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="aic2-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <filter id="aic2-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="aic2-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="aic2-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>

          <pattern id="aic2-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="aic2-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#c4b5fd" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect width="480" height="560" fill="url(#aic2-dt)" opacity="0.4" />
        <ellipse cx="240" cy="280" rx="135" ry="135" fill="#4f46e5" className="aic2-glow" filter="url(#aic2-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="aic2-ring" cx="240" cy="280" r="112" fill="none" stroke="#c4b5fd" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="7 16" />

        {/* Connector spokes — colored per satellite, arrow points outward from the engine */}
        {AIC2_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={AIC2_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="aic2-ln" markerEnd="url(#aic2-arr)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered (the message moving through the engine) */}
        {AIC2_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`aic2-p${i + 1}`} filter="url(#aic2-dg)" />
        ))}

        {/* Satellite nodes */}
        {AIC2_NODES.map((node) => (
          <Aic2SatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "AI Communication Engine" */}
        <g className="aic2-hub">
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#aic2-hub-grad)" filter="url(#aic2-hub-shadow)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#aic2-hub-shine)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <rect x="180" y="264" width="22" height="15" rx="7.5" fill="rgba(255,255,255,0.24)" />
          <text x="191" y="275" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="0.4">AI</text>
          <text x="253" y="277" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">
            AI Communication
          </text>
          <text x="253" y="294" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="0.5">
            ENGINE
          </text>
        </g>

        {/* Floating stat widgets — reuses this page's own established response/resolution/satisfaction stats */}
        <Aic2StatWidget className="aic2-w1" x={2} y={4} w={104} accent="#0d9488" label="Response Time" value="Instant" valueSize={14} />
        <Aic2StatWidget className="aic2-w2" x={374} y={4} w={104} accent="#7c3aed" label="Resolution" value="AI-Powered" valueSize={13} />
        <Aic2StatWidget className="aic2-w3" x={150} y={503} w={180} accent="#f59e0b" label="Customer Satisfaction" value="Trusted" valueSize={18} />
      </svg>
    </figure>
  )
}

/* ─── Sections ───────────────────────────────────────────────────────────── */

function AicHeroSection() {
  return (
    <section
      aria-labelledby="aic-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-violet-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-indigo-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="py-20 lg:py-28">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-1.5">
              <Zap className="h-4 w-4 text-violet-600" aria-hidden="true" strokeWidth={2} />
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-700">
                AI Communication Solutions
              </span>
            </div>

            <h1
              id="aic-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              AI Communication Solutions That Never Miss a Customer Conversation
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Deliver instant, intelligent, and consistent customer communication across chat,
              voice, and digital channels with AI-powered solutions designed for modern businesses.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="#aic-what-is" className={btnSecondary}>
                Explore Solutions
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: 'Instant', label: 'Response time' },
                { value: 'AI-Powered', label: 'Automated resolution' },
                { value: 'Trusted', label: 'Customer satisfaction' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-violet-600">{s.value}</p>
                  <p className="text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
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

function AicWhatIsSection() {
  return (
    <section
      id="aic-what-is"
      aria-labelledby="aic-what-is-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Overview
              </span>
            </div>
            <h2
              id="aic-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What is AI Communication?
            </h2>
            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.8]">
                AI Communication is how modern businesses handle customer conversations
                automatically — across every channel. Instead of waiting hours for an email reply
                or staying on hold, customers get instant responses any time of day.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                Whether it&apos;s a question on WhatsApp, a call to your support line, or a chat
                on your website, AI handles it instantly and consistently. The result: faster
                response times, better customer experiences, lower support costs, and a business
                that never misses a customer conversation.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Channels Covered
            </p>
            <div className="space-y-3">
              {[
                { label: 'AI Chatbot', sub: 'Instant text responses on any channel', color: 'bg-violet-100 text-violet-700' },
                { label: 'AI Voice Agent', sub: 'Automated call handling at any volume', color: 'bg-teal-100 text-teal-700' },
                { label: 'WhatsApp AI', sub: 'Business messaging at scale', color: 'bg-green-100 text-green-700' },
                { label: 'Website AI', sub: 'Live chat for your website 24/7', color: 'bg-sky-100 text-sky-700' },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition-colors duration-150 hover:border-slate-200 hover:bg-slate-50"
                >
                  <span
                    className={`inline-block shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${c.color}`}
                  >
                    {c.label}
                  </span>
                  <span className="text-sm text-slate-500">{c.sub}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-violet-50 p-4 text-center">
              <p className="text-sm font-semibold text-violet-700">
                One Platform · All Channels · Always On
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AicBenefitsSection() {
  return (
    <section
      aria-labelledby="aic-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Business Benefits"
          headingId="aic-benefits-heading"
          heading="Why Businesses Choose AI Communication"
          description="AI Communication delivers measurable results from day one — faster responses, lower support costs, and better customer experiences without increasing your team size."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {AIC_BENEFITS.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AicSolutionsSection() {
  return (
    <section
      id="aic-solutions"
      aria-labelledby="aic-solutions-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI Communication Solutions"
          headingId="aic-solutions-heading"
          heading="AI Communication Solutions We Offer"
          description="From AI chatbots to voice agents and WhatsApp assistants, every Tekmorise solution is built to automate real customer conversations and deliver measurable business outcomes."
        />
        <div className="space-y-20 lg:space-y-28">
          {AIC_SOLUTIONS.map((solution, i) => (
            <AicSolutionBlock key={solution.title} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AicComparisonSection() {
  return (
    <section
      id="aic-comparison"
      aria-labelledby="aic-comparison-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Compare Solutions"
          headingId="aic-comparison-heading"
          heading="AI Chatbot vs AI Voice Agent"
          description="Both solutions automate customer communication — the right choice depends on how your customers prefer to reach you."
        />
        <div className="mx-auto max-w-4xl">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th
                    scope="col"
                    className="w-[30%] p-5 text-xs font-semibold uppercase tracking-widest text-slate-500"
                  >
                    Feature
                  </th>
                  <th scope="col" className="w-[35%] border-l border-slate-100 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500 shadow-sm">
                        <MessageSquare className="h-4 w-4 text-white" aria-hidden="true" strokeWidth={2} />
                      </div>
                      <span className="text-sm font-bold text-slate-900">AI Chatbot</span>
                    </div>
                  </th>
                  <th scope="col" className="w-[35%] border-l border-slate-100 p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600 shadow-sm">
                        <Mic className="h-4 w-4 text-white" aria-hidden="true" strokeWidth={2} />
                      </div>
                      <span className="text-sm font-bold text-slate-900">AI Voice Agent</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr
                    key={row.label}
                    className={[
                      'border-b border-slate-100 last:border-0',
                      i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50',
                    ].join(' ')}
                  >
                    <td className="p-5 text-sm font-semibold text-slate-700">{row.label}</td>
                    <td className="border-l border-slate-100 p-5 text-sm leading-relaxed text-slate-600">
                      {row.chatbot}
                    </td>
                    <td className="border-l border-slate-100 p-5 text-sm leading-relaxed text-slate-600">
                      {row.voice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Not sure which solution fits your business?{' '}
            <Link
              href="/contact"
              className="font-semibold text-violet-600 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-1"
            >
              Talk to our team
            </Link>{' '}
            and we will recommend the best fit.
          </p>
        </div>
      </div>
    </section>
  )
}

function AicUseCasesSection() {
  return (
    <section
      aria-labelledby="aic-use-cases-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Real Business Use Cases"
          headingId="aic-use-cases-heading"
          heading="AI Communication Built for How Your Business Works"
          description="Practical examples of how businesses use Tekmorise AI Communication to reduce manual work, respond faster, and create better customer experiences every day."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AIC_USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.title} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AicTechSection() {
  return (
    <section
      aria-labelledby="aic-tech-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI Technologies"
          headingId="aic-tech-heading"
          heading="AI Technologies We Work With"
          description="We work with the world's most trusted AI models and frameworks to build communication solutions that are accurate, reliable, and right for your business."
        />
        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:gap-5">
            {AIC_TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className={[
                  'flex min-h-[96px] flex-col items-center justify-center gap-2.5 rounded-2xl',
                  'border border-slate-200/80 bg-white px-3 py-6',
                  'shadow-[0_2px_6px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
                  'transition-[transform,border-color,box-shadow] duration-200 ease-out [will-change:transform]',
                  'hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_10px_28px_rgba(109,40,217,0.10)]',
                ].join(' ')}
              >
                <span className="text-center text-[0.8125rem] font-bold leading-tight text-slate-800">
                  {tech.name}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-center text-[0.5625rem] font-semibold uppercase leading-tight tracking-wider text-slate-500">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

function AicHowWeImplementSection() {
  return (
    <section
      aria-labelledby="aic-implement-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Implement"
          headingId="aic-implement-heading"
          heading="How We Implement AI Communication"
          description="A clear, structured process that takes your AI Communication solution from initial consultation to go live — in a matter of weeks, not months."
        />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute hidden h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent lg:block"
            style={{ top: '1.5rem', left: '12.5%', right: '12.5%' }}
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:items-stretch lg:gap-6">
            {AIC_STEPS.map((step, i) => (
              <AicStepCard key={step.number} step={step} isLast={i === AIC_STEPS.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function AicCtaSection() {
  return (
    <GradientCta
      headingId="aic-cta-heading"
      eyebrow="AI Communication Solutions"
      heading="Ready to Deliver Smarter Customer Conversations?"
      description="Deploy AI chatbots, voice agents, and automated messaging that respond instantly across every channel — without adding headcount or increasing support costs."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'Learn More', href: '#aic-what-is' }}
      footnote={
        <>
          Business-focused AI solutions. Fast deployment. Ongoing optimization and support.
          <br />
          <Link href="/solutions/healthcare" className="font-medium text-white underline-offset-2 hover:underline">
            AI communication solutions for healthcare &rarr;
          </Link>
        </>
      }
    />
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function AiCommunicationSolutionsPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'AI Communication Solutions', url: AI_COMM_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'AI Communication Solutions',
          description: AI_COMM_SEO.description,
          url: AI_COMM_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb
          items={[{ label: 'Products', href: '/products' }, { label: 'AI Communication Solutions' }]}
        />
        <AicHeroSection />
        <RevealSection>
          <AicWhatIsSection />
        </RevealSection>
        <RevealSection>
          <AicBenefitsSection />
        </RevealSection>
        <RevealSection>
          <AicSolutionsSection />
        </RevealSection>
        <RevealSection>
          <AicComparisonSection />
        </RevealSection>
        <RevealSection>
          <AicUseCasesSection />
        </RevealSection>
        <RevealSection>
          <AicTechSection />
        </RevealSection>
        <RevealSection>
          <AicHowWeImplementSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions
            slugs={[
              'ai-solutions',
              'workflow-automation',
              'whatsapp-business-api',
              'crm',
            ]}
          />
        </RevealSection>
        <AicCtaSection />
      </main>
    </>
  )
}
