import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Brain,
  Mic,
  Workflow,
  MessageSquare,
  Users,
  BarChart3,
  Clock,
  Sparkles,
  Shield,
  Zap,
  Lightbulb,
  Code2,
  Rocket,
  Activity,
  Settings,
  ChevronRight,
  HelpCircle,
  Package,
  BookOpen,
  CheckCircle2,
  Check,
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

// ─── Metadata ─────────────────────────────────────────────────────────────────

const AI_SOLUTIONS_SEO = {
  title: 'AI Solutions — Intelligent Automation for Enterprises',
  description:
    'Transform customer engagement, automate repetitive processes, and accelerate growth with intelligent AI — chatbots, voice agents, and workflow automation.',
  canonical: '/ai-solutions',
}

export const metadata: Metadata = constructMetadata(AI_SOLUTIONS_SEO)

// ─── Types ────────────────────────────────────────────────────────────────────

type Card = { Icon: LucideIcon; title: string; description: string }
type AiSolution = {
  Icon: LucideIcon
  title: string
  description: string
  bullets: string[]
  panelColor: string
}
type UseCase = { Icon: LucideIcon; title: string; description: string; flow: string[] }
type Step = { Icon: LucideIcon; number: number; title: string; description: string }
type Tech = { name: string; category: string }

// ─── Data ─────────────────────────────────────────────────────────────────────

const AI_BENEFITS: Card[] = [
  {
    Icon: Clock,
    title: '24×7 Customer Support',
    description:
      'AI responds to customers instantly — day or night, weekends and holidays — without adding headcount or increasing support costs.',
  },
  {
    Icon: Zap,
    title: 'Reduce Manual Work',
    description:
      'Automate repetitive tasks like data entry, routing, follow-ups, and approvals. Free your team for work that actually grows the business.',
  },
  {
    Icon: Activity,
    title: 'Faster Customer Response',
    description:
      'Respond to customer queries in seconds, not hours. AI eliminates response delays that cost businesses sales and customer loyalty.',
  },
  {
    Icon: BarChart3,
    title: 'Smarter Business Decisions',
    description:
      'AI analyses business data in real time and surfaces actionable insights — so you make faster, better-informed decisions at every level.',
  },
  {
    Icon: Shield,
    title: 'Lower Operational Costs',
    description:
      'Replace hours of manual labour with AI that works at a fraction of the cost. Most businesses see measurable savings within 90 days.',
  },
  {
    Icon: Sparkles,
    title: 'Improved Customer Experience',
    description:
      'Deliver personalised, consistent interactions at scale. Customers get instant, accurate responses — every time, across every channel.',
  },
]

const AI_SOLUTIONS: AiSolution[] = [
  {
    Icon: MessageSquare,
    title: 'AI Chatbot',
    description:
      'Deploy an intelligent AI chatbot that understands your customers, answers queries instantly, qualifies leads, and handles support 24/7 — on your website, WhatsApp, and mobile app.',
    bullets: [
      'Natural language understanding',
      'Lead capture and qualification',
      '24/7 customer support without agents',
      'Seamless handoff to human agents',
    ],
    panelColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
  },
  {
    Icon: Mic,
    title: 'AI Voice Agent',
    description:
      'Build an AI voice agent that handles inbound calls, books appointments, answers FAQs, and routes callers — without hold times, without a phone team, and without limits on call volume.',
    bullets: [
      'Handles inbound and outbound calls',
      'Books appointments automatically',
      'Answers FAQs in natural speech',
      'Escalates to human agents when needed',
    ],
    panelColor: 'bg-gradient-to-br from-violet-500 to-purple-600',
  },
  {
    Icon: Workflow,
    title: 'AI Workflow Automation',
    description:
      'Connect your business tools and automate end-to-end processes — from lead capture to CRM updates, invoice approvals to employee onboarding. Eliminate manual steps and reduce errors across every department.',
    bullets: [
      'Automates multi-step business processes',
      'Connects CRM, email, WhatsApp, and more',
      'Eliminates manual data entry and errors',
      'Works 24/7 without supervision',
    ],
    panelColor: 'bg-gradient-to-br from-indigo-500 to-blue-600',
  },
  {
    Icon: MessageSquare,
    title: 'AI WhatsApp Assistant',
    description:
      "Turn WhatsApp into a fully automated business channel. Send personalised messages, respond to customer queries, run drip campaigns, and manage bookings — all through AI on the world's most-used messaging platform.",
    bullets: [
      'Automated replies and follow-ups',
      'Personalised drip campaigns',
      'Lead qualification via WhatsApp',
      'Order updates and booking confirmations',
    ],
    panelColor: 'bg-gradient-to-br from-emerald-500 to-green-600',
  },
  {
    Icon: BookOpen,
    title: 'AI Knowledge Base',
    description:
      'Build an intelligent knowledge base that your team and customers can query in plain language. AI retrieves accurate answers from your documents, policies, and product data — instantly, without manual search.',
    bullets: [
      'Plain language search over your documents',
      'Accurate answers from your own data',
      'Reduces repetitive internal support queries',
      'Always up to date as your content changes',
    ],
    panelColor: 'bg-gradient-to-br from-amber-500 to-orange-500',
  },
  {
    Icon: Settings,
    title: 'Custom AI Solutions',
    description:
      'Have a unique business process that off-the-shelf AI tools cannot handle? We design and build fully custom AI solutions — trained on your data, integrated into your systems, and built to your exact requirements.',
    bullets: [
      'Tailored to your business logic and data',
      'Integrates with your existing systems',
      'Scalable as your business grows',
      'Ongoing support and model refinement',
    ],
    panelColor: 'bg-gradient-to-br from-slate-600 to-slate-800',
  },
]

const AI_USE_CASES: UseCase[] = [
  {
    Icon: MessageSquare,
    title: 'Customer Support Automation',
    description:
      'Handle customer queries instantly across chat, email, and WhatsApp — 24/7, without adding agents. Resolve routine queries automatically, without human involvement.',
    flow: ['Customer Query', 'AI Agent', 'Resolved'],
  },
  {
    Icon: Users,
    title: 'Lead Qualification',
    description:
      'Capture and qualify inbound leads automatically. AI asks the right questions, scores prospects, and routes hot leads directly to your sales team.',
    flow: ['Inbound Lead', 'AI Chatbot', 'Sales Team'],
  },
  {
    Icon: Clock,
    title: 'Appointment Booking',
    description:
      'Let AI handle appointment scheduling via chat or voice — checking availability, confirming bookings, and sending reminders without any manual effort.',
    flow: ['Customer', 'AI Scheduler', 'Confirmed'],
  },
  {
    Icon: Zap,
    title: 'AI Sales Assistant',
    description:
      'Automate follow-ups, send personalised proposals, update your CRM, and keep your sales pipeline moving — while your team focuses on closing deals.',
    flow: ['New Lead', 'AI Follow-up', 'Deal Won'],
  },
  {
    Icon: HelpCircle,
    title: 'Employee Helpdesk',
    description:
      'Give employees instant answers to HR, IT, and policy queries through an AI-powered internal helpdesk — cutting down on repetitive support tickets.',
    flow: ['Employee Query', 'AI Helpdesk', 'Resolved'],
  },
  {
    Icon: Package,
    title: 'Order Status Automation',
    description:
      'Let customers check order status, request returns, and get delivery updates instantly — without waiting for a support agent or checking multiple platforms.',
    flow: ['Order Query', 'AI Check', 'Status Sent'],
  },
]

const AI_TECHNOLOGIES: Tech[] = [
  { name: 'OpenAI', category: 'Conversational AI' },
  { name: 'Google Gemini', category: 'Multimodal AI' },
  { name: 'Claude', category: 'Long Context' },
  { name: 'Llama', category: 'Open AI Models' },
  { name: 'LangChain', category: 'AI Orchestration' },
]

const AI_STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Business Discovery',
    description:
      'We start by understanding your business — your workflows, pain points, team structure, and goals. This deep-dive shapes every decision we make.',
  },
  {
    Icon: Brain,
    number: 2,
    title: 'AI Strategy & Design',
    description:
      'We define the right AI approach for your use case, select the best models, and design a solution architecture tailored to your business objectives.',
  },
  {
    Icon: Code2,
    number: 3,
    title: 'Development & Integration',
    description:
      'Our team builds the AI solution and integrates it with your existing systems — CRM, WhatsApp, databases, and more — with thorough testing before go-live.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Testing, Deployment & Optimization',
    description:
      'We deploy to production, monitor performance, and continuously refine the AI based on real-world usage. Your solution improves measurably over time.',
  },
]

// ─── Mini-flow step colours (full Tailwind strings kept as literals) ───────────

const FLOW_STYLES = [
  { chip: 'bg-blue-50 text-blue-700 ring-1 ring-blue-100', dot: 'bg-blue-500' },
  { chip: 'bg-violet-50 text-violet-700 ring-1 ring-violet-100', dot: 'bg-violet-500' },
  { chip: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100', dot: 'bg-emerald-500' },
] as const

// ─── Shared button styles ──────────────────────────────────────────────────────

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-violet-600 to-indigo-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-violet-700 hover:to-indigo-700 hover:shadow-[0_6px_20px_rgba(109,40,217,0.38)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-[border-color,box-shadow,color] duration-200',
  'hover:border-violet-300 hover:text-violet-700 hover:shadow-[0_4px_14px_rgba(0,0,0,0.09)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2',
].join(' ')

// ─── AI Ecosystem Illustration CSS ───────────────────────────────────────────

const AI_DIAGRAM_CSS = `
  .ai-n1,.ai-n2,.ai-n3,.ai-n4,.ai-n5,.ai-n6,.ai-core,.ai-fw1,.ai-fw2,.ai-fw3,.ai-ring{will-change:transform}
  .ai-n1{animation:ai-float 4.1s ease-in-out infinite 0s}
  .ai-n2{animation:ai-float 4.2s ease-in-out infinite .6s}
  .ai-n3{animation:ai-float 4.6s ease-in-out infinite 1.1s}
  .ai-n4{animation:ai-float 4.1s ease-in-out infinite 1.7s}
  .ai-n5{animation:ai-float 4.4s ease-in-out infinite 2.2s}
  .ai-n6{animation:ai-float 4.1s ease-in-out infinite 2.8s}
  @keyframes ai-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .ai-core{animation:ai-core-float 5.2s ease-in-out infinite}
  @keyframes ai-core-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .ai-ring{transform-origin:270px 260px;animation:ai-ring-spin 20s linear infinite}
  @keyframes ai-ring-spin{to{transform:rotate(360deg)}}
  .ai-ln{stroke-dasharray:5 8;animation:ai-march 1.7s linear infinite}
  @keyframes ai-march{to{stroke-dashoffset:-13}}
  .ai-glow{animation:ai-glow-pulse 3.2s ease-in-out infinite}
  @keyframes ai-glow-pulse{0%,100%{opacity:0.25}50%{opacity:0.48}}
  .ai-p1{offset-path:path('M 295,217 L 353,117');animation:ai-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .ai-p2{offset-path:path('M 320,260 L 435,260');animation:ai-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite .47s}
  .ai-p3{offset-path:path('M 295,303 L 353,403');animation:ai-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite .94s}
  .ai-p4{offset-path:path('M 245,303 L 188,403');animation:ai-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 1.41s}
  .ai-p5{offset-path:path('M 220,260 L 105,260');animation:ai-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 1.88s}
  .ai-p6{offset-path:path('M 245,217 L 188,117');animation:ai-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 2.35s}
  @keyframes ai-pulse{0%{offset-distance:0%;opacity:0}12%{opacity:1}82%{opacity:1}100%{offset-distance:100%;opacity:0}}
  .ai-fw1{animation:ai-float 4.4s ease-in-out infinite 0s}
  .ai-fw2{animation:ai-float 4.6s ease-in-out infinite 1.4s}
  .ai-fw3{animation:ai-float 4.8s ease-in-out infinite 0.8s}
  @media(prefers-reduced-motion:reduce){
    .ai-n1,.ai-n2,.ai-n3,.ai-n4,.ai-n5,.ai-n6,.ai-core,.ai-fw1,.ai-fw2,.ai-fw3,.ai-ring{animation:none;will-change:auto}
    .ai-ln{animation:none;stroke-dasharray:none}
    .ai-glow{animation:none;opacity:0.32}
    .ai-p1,.ai-p2,.ai-p3,.ai-p4,.ai-p5,.ai-p6{display:none}
  }
`

function HeroIllustration() {
  return (
    <figure
      role="img"
      aria-label="AI ecosystem diagram: AI Core at center connected to AI Chatbot, AI Voice Agent, Analytics, CRM, WhatsApp Automation, and Workflow Automation modules"
      className="relative mx-auto w-full max-w-[520px] select-none"
    >
      <svg
        viewBox="0 0 540 530"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        <defs>
          <style>{AI_DIAGRAM_CSS}</style>

          <filter id="ai-cs" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="ai-ws" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.10" />
          </filter>
          <filter id="ai-core-s" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#7c3aed" floodOpacity="0.28" />
          </filter>
          <filter id="ai-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="ai-gf" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="28" />
          </filter>

          <radialGradient id="ai-cf" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#4f46e5" />
          </radialGradient>
          <linearGradient id="ai-cr" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.60" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.18" />
          </linearGradient>

          <pattern id="ai-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#cbd5e1" />
          </pattern>

          <marker id="ai-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline
              points="0,1.5 4,3.5 0,5.5"
              fill="none"
              stroke="#818cf8"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Background dot grid */}
        <rect width="540" height="530" fill="url(#ai-dt)" opacity="0.35" />

        {/* Ambient glow */}
        <ellipse cx="270" cy="260" rx="155" ry="155" fill="#7c3aed" className="ai-glow" filter="url(#ai-gf)" />
        <ellipse cx="100" cy="130" rx="65" ry="65" fill="#3b82f6" opacity="0.05" />
        <ellipse cx="435" cy="395" rx="60" ry="60" fill="#0d9488" opacity="0.05" />

        {/* Connection lines — gentle quadratic curves for a premium look */}
        <path d="M 270,260 Q 318,185 353,117" stroke="#818cf8" strokeWidth="1.8" strokeOpacity="0.52" className="ai-ln" markerEnd="url(#ai-arr)" />
        <path d="M 270,260 Q 358,248 435,260" stroke="#a78bfa" strokeWidth="1.8" strokeOpacity="0.52" className="ai-ln" markerEnd="url(#ai-arr)" />
        <path d="M 270,260 Q 318,335 353,403" stroke="#2dd4bf" strokeWidth="1.8" strokeOpacity="0.52" className="ai-ln" markerEnd="url(#ai-arr)" />
        <path d="M 270,260 Q 222,335 188,403" stroke="#fcd34d" strokeWidth="1.8" strokeOpacity="0.52" className="ai-ln" markerEnd="url(#ai-arr)" />
        <path d="M 270,260 Q 182,272 105,260" stroke="#4ade80" strokeWidth="1.8" strokeOpacity="0.52" className="ai-ln" markerEnd="url(#ai-arr)" />
        <path d="M 270,260 Q 222,185 188,117" stroke="#818cf8" strokeWidth="1.8" strokeOpacity="0.52" className="ai-ln" markerEnd="url(#ai-arr)" />

        {/* ── Module 1: AI Chatbot (top-right, center 353,117) ── */}
        <g className="ai-n1">
          <rect x="298" y="92" width="110" height="50" rx="12" fill="white" fillOpacity="0.96" filter="url(#ai-cs)" />
          <rect x="298" y="92" width="110" height="50" rx="12" fill="none" stroke="#3b82f6" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="298" y="101" width="3" height="32" rx="1.5" fill="#3b82f6" />
          <circle cx="322" cy="117" r="11" fill="#eff6ff" />
          <rect x="315" y="111" width="9" height="7" rx="2" fill="none" stroke="#3b82f6" strokeWidth="1.2" />
          <circle cx="316.5" cy="119.5" r="1.2" fill="#3b82f6" />
          <rect x="318" y="114" width="9" height="7" rx="2" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1.2" />
          <circle cx="320.5" cy="117" r="0.85" fill="#3b82f6" />
          <circle cx="323" cy="117" r="0.85" fill="#3b82f6" />
          <circle cx="325.5" cy="117" r="0.85" fill="#3b82f6" />
          <text x="375" y="113" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">AI Chatbot</text>
          <text x="375" y="127" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="9">24/7 support</text>
        </g>

        {/* ── Module 2: AI Voice Agent (right, center 435,260) ── */}
        <g className="ai-n2">
          <rect x="380" y="235" width="110" height="50" rx="12" fill="white" fillOpacity="0.96" filter="url(#ai-cs)" />
          <rect x="380" y="235" width="110" height="50" rx="12" fill="none" stroke="#8b5cf6" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="380" y="244" width="3" height="32" rx="1.5" fill="#8b5cf6" />
          <circle cx="404" cy="260" r="11" fill="#f5f3ff" />
          <rect x="400.5" y="252" width="7" height="10" rx="3.5" fill="none" stroke="#8b5cf6" strokeWidth="1.2" />
          <path d="M 397.5,260 C 397.5,266 410.5,266 410.5,260" fill="none" stroke="#8b5cf6" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="404" y1="266" x2="404" y2="269" stroke="#8b5cf6" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="401" y1="269" x2="407" y2="269" stroke="#8b5cf6" strokeWidth="1.2" strokeLinecap="round" />
          <text x="457" y="253" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">AI Voice</text>
          <text x="457" y="267" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Agent</text>
        </g>

        {/* ── Module 3: Analytics (bottom-right, center 353,403) ── */}
        <g className="ai-n3">
          <rect x="298" y="378" width="110" height="50" rx="12" fill="white" fillOpacity="0.96" filter="url(#ai-cs)" />
          <rect x="298" y="378" width="110" height="50" rx="12" fill="none" stroke="#0d9488" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="298" y="387" width="3" height="32" rx="1.5" fill="#0d9488" />
          <circle cx="322" cy="403" r="11" fill="#f0fdfa" />
          <rect x="314" y="399" width="4" height="7" rx="1" fill="#0d9488" />
          <rect x="320" y="395" width="4" height="11" rx="1" fill="#0d9488" />
          <rect x="326" y="397" width="4" height="9" rx="1" fill="#2dd4bf" />
          <text x="375" y="399" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Analytics</text>
          <text x="375" y="413" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="9">AI insights</text>
        </g>

        {/* ── Module 4: CRM (bottom-left, center 188,403) ── */}
        <g className="ai-n4">
          <rect x="133" y="378" width="110" height="50" rx="12" fill="white" fillOpacity="0.96" filter="url(#ai-cs)" />
          <rect x="133" y="378" width="110" height="50" rx="12" fill="none" stroke="#f59e0b" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="133" y="387" width="3" height="32" rx="1.5" fill="#f59e0b" />
          <circle cx="157" cy="403" r="11" fill="#fffbeb" />
          <circle cx="154" cy="399" r="3" fill="none" stroke="#f59e0b" strokeWidth="1.2" />
          <path d="M 149,408 C 149,404.5 159,404.5 159,408" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="160" cy="399.5" r="2.5" fill="none" stroke="#f59e0b" strokeWidth="1.1" />
          <path d="M 156,408 C 157,406 163.5,406 163.5,409" fill="none" stroke="#f59e0b" strokeWidth="1.1" strokeLinecap="round" />
          <text x="210" y="399" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">CRM</text>
          <text x="210" y="413" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="9">Lead intelligence</text>
        </g>

        {/* ── Module 5: WhatsApp (left, center 105,260) ── */}
        <g className="ai-n5">
          <rect x="50" y="235" width="110" height="50" rx="12" fill="white" fillOpacity="0.96" filter="url(#ai-cs)" />
          <rect x="50" y="235" width="110" height="50" rx="12" fill="none" stroke="#22c55e" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="50" y="244" width="3" height="32" rx="1.5" fill="#22c55e" />
          <circle cx="74" cy="260" r="11" fill="#f0fdf4" />
          <rect x="67" y="254" width="12" height="9" rx="3" fill="none" stroke="#22c55e" strokeWidth="1.2" />
          <polygon points="69,263 69,267 73,263" fill="#22c55e" />
          <circle cx="70.5" cy="258.5" r="0.9" fill="#22c55e" />
          <circle cx="73" cy="258.5" r="0.9" fill="#22c55e" />
          <circle cx="75.5" cy="258.5" r="0.9" fill="#22c55e" />
          <text x="127" y="253" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">WhatsApp</text>
          <text x="127" y="267" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Automation</text>
        </g>

        {/* ── Module 6: Workflow (top-left, center 188,117) ── */}
        <g className="ai-n6">
          <rect x="133" y="92" width="110" height="50" rx="12" fill="white" fillOpacity="0.96" filter="url(#ai-cs)" />
          <rect x="133" y="92" width="110" height="50" rx="12" fill="none" stroke="#6366f1" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="133" y="101" width="3" height="32" rx="1.5" fill="#6366f1" />
          <circle cx="157" cy="117" r="11" fill="#eef2ff" />
          <circle cx="152" cy="113" r="2.5" fill="#6366f1" />
          <circle cx="162" cy="113" r="2.5" fill="#6366f1" />
          <circle cx="157" cy="122" r="2.5" fill="#6366f1" />
          <line x1="152" y1="113" x2="162" y2="113" stroke="#6366f1" strokeWidth="1" />
          <line x1="152" y1="113" x2="157" y2="122" stroke="#6366f1" strokeWidth="1" />
          <line x1="162" y1="113" x2="157" y2="122" stroke="#6366f1" strokeWidth="1" />
          <text x="210" y="113" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Workflow</text>
          <text x="210" y="127" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="9">Automation</text>
        </g>

        {/* ── AI Core (center, rendered above lines) ── */}
        <g className="ai-core">
          <g className="ai-ring">
            <circle cx="270" cy="260" r="65" fill="none" stroke="#818cf8" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="3 10" />
          </g>
          <circle cx="270" cy="260" r="58" fill="#7c3aed" opacity="0.08" />
          <circle cx="270" cy="260" r="50" fill="url(#ai-cf)" filter="url(#ai-core-s)" />
          <circle cx="270" cy="260" r="50" fill="none" stroke="url(#ai-cr)" strokeWidth="1.5" />
          {/* Neural network icon */}
          <circle cx="270" cy="260" r="5.5" fill="white" fillOpacity="0.88" />
          <line x1="270" y1="254.5" x2="270" y2="242" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="270" cy="239.5" r="3.5" fill="white" fillOpacity="0.65" />
          <line x1="275.3" y1="257" x2="285.8" y2="251" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="287.7" cy="249.8" r="3.5" fill="white" fillOpacity="0.65" />
          <line x1="275.3" y1="263" x2="285.8" y2="269" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="287.7" cy="270.2" r="3.5" fill="white" fillOpacity="0.65" />
          <line x1="270" y1="265.5" x2="270" y2="278" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="270" cy="280.5" r="3.5" fill="white" fillOpacity="0.65" />
          <line x1="264.7" y1="263" x2="254.2" y2="269" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="252.3" cy="270.2" r="3.5" fill="white" fillOpacity="0.65" />
          <line x1="264.7" y1="257" x2="254.2" y2="251" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="252.3" cy="249.8" r="3.5" fill="white" fillOpacity="0.65" />
          <text x="270" y="255" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="16" fontWeight="800" letterSpacing="-0.5">AI</text>
          <text x="270" y="271" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="500" letterSpacing="1" fillOpacity="0.82">CORE</text>
        </g>

        {/* Pulse dots */}
        <circle r="4.5" fill="#60a5fa" className="ai-p1" filter="url(#ai-dg)" />
        <circle r="4.5" fill="#a78bfa" className="ai-p2" filter="url(#ai-dg)" />
        <circle r="4.5" fill="#2dd4bf" className="ai-p3" filter="url(#ai-dg)" />
        <circle r="4.5" fill="#fbbf24" className="ai-p4" filter="url(#ai-dg)" />
        <circle r="4.5" fill="#4ade80" className="ai-p5" filter="url(#ai-dg)" />
        <circle r="4.5" fill="#818cf8" className="ai-p6" filter="url(#ai-dg)" />

        {/* Floating value-prop widgets — content only, no invented usage numbers */}
        <g className="ai-fw1">
          <rect x="2" y="6" width="106" height="52" rx="10" fill="white" fillOpacity="0.97" filter="url(#ai-ws)" />
          <rect x="2" y="6" width="106" height="52" rx="10" fill="none" stroke="#e0e7ff" strokeWidth="1" />
          <rect x="2" y="6" width="3.5" height="52" rx="1.75" fill="#6366f1" />
          <text x="17" y="28" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" fontWeight="500">AI Engine</text>
          <text x="17" y="48" fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize="15" fontWeight="800">Adaptive</text>
        </g>

        <g className="ai-fw2">
          <rect x="432" y="6" width="106" height="52" rx="10" fill="white" fillOpacity="0.97" filter="url(#ai-ws)" />
          <rect x="432" y="6" width="106" height="52" rx="10" fill="none" stroke="#ede9fe" strokeWidth="1" />
          <rect x="432" y="6" width="3.5" height="52" rx="1.75" fill="#8b5cf6" />
          <text x="447" y="28" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" fontWeight="500">Response</text>
          <text x="447" y="48" fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize="16" fontWeight="800">Instant</text>
        </g>

        <g className="ai-fw3">
          <rect x="170" y="468" width="200" height="52" rx="10" fill="white" fillOpacity="0.97" filter="url(#ai-ws)" />
          <rect x="170" y="468" width="200" height="52" rx="10" fill="none" stroke="#d1fae5" strokeWidth="1" />
          <rect x="170" y="468" width="3.5" height="52" rx="1.75" fill="#22c55e" />
          <text x="185" y="490" fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" fontWeight="500">Automation</text>
          <text x="185" y="510" fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Always Working</text>
        </g>
      </svg>
    </figure>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────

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
    <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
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
      <p className="text-lg leading-relaxed text-slate-600">{description}</p>
    </div>
  )
}

// ─── Benefit card (glass-style) ───────────────────────────────────────────────

function BenefitCard({ card }: { card: Card }) {
  const { Icon } = card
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
          'bg-violet-50 ring-1 ring-violet-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-violet-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {card.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{card.description}</p>
    </div>
  )
}

// ─── Solution block (alternating layout) ─────────────────────────────────────

function SolutionPanel({ solution }: { solution: AiSolution }) {
  const { Icon } = solution
  return (
    <div
      className={[
        'relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl p-10 lg:min-h-[360px]',
        solution.panelColor,
      ].join(' ')}
      aria-hidden="true"
    >
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Decorative accent circles */}
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
      <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-white/10" />

      <div className="relative text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <Icon className="h-8 w-8 text-white" />
        </div>
        <p className="text-base font-semibold text-white">{solution.title}</p>
        <p className="mt-1 text-sm text-white/60">AI-Powered Solution</p>
      </div>
    </div>
  )
}

function SolutionBlock({ solution, index }: { solution: AiSolution; index: number }) {
  const { Icon } = solution
  const isTextLeft = index % 2 === 0
  return (
    <div
      className={[
        'grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16',
        index > 0 ? 'mt-20 border-t border-slate-200 pt-20 lg:mt-24 lg:pt-24' : '',
      ].join(' ')}
    >
      {/* Text content */}
      <div className={isTextLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5 text-indigo-600" />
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
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      {/* Visual panel */}
      <div className={`self-stretch ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}>
        <SolutionPanel solution={solution} />
      </div>
    </div>
  )
}

// ─── Mini flow preview ────────────────────────────────────────────────────────

function MiniFlow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
      {steps.map((step, i) => {
        const style = FLOW_STYLES[Math.min(i, FLOW_STYLES.length - 1)]!
        return (
          <Fragment key={step}>
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[0.6875rem] font-medium ${style.chip}`}
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />
              {step}
            </span>
            {i < steps.length - 1 && (
              <ChevronRight className="h-3 w-3 shrink-0 text-slate-300" />
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

// ─── Use case card ────────────────────────────────────────────────────────────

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
          'bg-violet-50 ring-1 ring-violet-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-violet-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {useCase.title}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{useCase.description}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2.5 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
          Workflow Preview
        </p>
        <MiniFlow steps={useCase.flow} />
      </div>
    </div>
  )
}

// ─── Step card (timeline) ─────────────────────────────────────────────────────

function StepCard({ step, isLast }: { step: Step; isLast: boolean }) {
  const { Icon } = step
  return (
    <li
      className={[
        'relative flex items-start gap-5',
        'lg:flex-col lg:items-center lg:gap-0 lg:text-center',
        !isLast ? 'pb-12 lg:pb-0' : '',
      ].join(' ')}
    >
      {/* Vertical connector — mobile only */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-violet-200 to-slate-100 lg:hidden"
        />
      )}
      {/* Step number bubble */}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white shadow-md ring-4 ring-white ring-offset-0 lg:mb-8"
      >
        {step.number}
      </div>
      {/* Step card */}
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
            'bg-violet-50 ring-1 ring-violet-100',
            'transition-transform duration-200 ease-out group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-violet-600" />
        </div>
        <h3 className="mb-2.5 text-[1.0625rem] font-semibold leading-snug text-slate-900">
          <span className="sr-only">Step {step.number}: </span>
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-500">{step.description}</p>
      </div>
    </li>
  )
}

// ─── Visual placeholder (What Is section) ────────────────────────────────────

function SectionVisual({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div
      className="flex min-h-[320px] items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white lg:min-h-[360px]"
      aria-hidden="true"
    >
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
          <Icon className="h-6 w-6 text-slate-500" />
        </div>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </div>
  )
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function AiHeroSection() {
  return (
    <section
      aria-labelledby="ai-hero-heading"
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
              <Brain className="h-4 w-4 text-violet-600" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-700">
                AI Business Solutions
              </span>
            </div>

            <h1
              id="ai-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              AI Solutions That Help Businesses Work Smarter
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Transform customer engagement, automate repetitive processes, improve
              decision-making, and accelerate business growth with intelligent AI-powered
              solutions from Tekmorise.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="#ai-solutions" className={btnSecondary}>
                Explore Solutions
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
              {['Fast Response', 'Enterprise Support', 'Secure Solutions', 'Scalable Platform'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                    <Check className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-20">
            <HeroIllustration />
          </div>

        </div>
      </div>
    </section>
  )
}

function WhatIsAiSection() {
  return (
    <section
      id="ai-what-is"
      aria-labelledby="ai-what-is-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Overview
              </span>
            </div>
            <h2
              id="ai-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What Are AI Business Solutions?
            </h2>
            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.8]">
                AI business solutions are smart software systems that handle your most
                time-consuming tasks automatically — without manual effort. Instead of your team
                spending hours answering customer queries, entering data, chasing follow-ups, or
                managing approvals, AI handles these tasks instantly, accurately, and around the
                clock.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                The result is faster customer response times, lower operational costs, fewer
                errors, and better business decisions based on real data. Whether you need to
                automate customer support, qualify leads, manage bookings, or streamline internal
                processes, AI works continuously in the background — freeing your team to focus
                on work that actually grows the business.
              </p>
            </div>
          </div>

          <div className="self-stretch">
            <SectionVisual icon={Brain} label="AI overview visual — next sprint" />
          </div>

        </div>
      </div>
    </section>
  )
}

function BenefitsSection() {
  return (
    <section
      aria-labelledby="ai-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Business Benefits"
          headingId="ai-benefits-heading"
          heading="Why Businesses Invest in AI Solutions"
          description="AI delivers measurable results across every function — from faster customer response and lower support costs to smarter decisions and stronger customer relationships."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {AI_BENEFITS.map((card, i) => (
            <BenefitCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SolutionsSection() {
  return (
    <section
      id="ai-solutions"
      aria-labelledby="ai-solutions-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Solutions"
          headingId="ai-solutions-heading"
          heading="AI Solutions We Build for Your Business"
          description="From conversational AI to end-to-end automation, we deliver a full suite of AI capabilities — each designed to deliver real business outcomes from day one."
        />
        <div>
          {AI_SOLUTIONS.map((solution, i) => (
            <SolutionBlock key={i} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function UseCasesSection() {
  return (
    <section
      aria-labelledby="ai-use-cases-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Real Use Cases"
          headingId="ai-use-cases-heading"
          heading="AI Solving Real Business Problems"
          description="Practical examples of how businesses use Tekmorise AI automation to cut costs, reduce manual work, and deliver faster, better customer experiences."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {AI_USE_CASES.map((useCase, i) => (
            <UseCaseCard key={i} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TechSection() {
  return (
    <section
      aria-labelledby="ai-tech-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI Technologies"
          headingId="ai-tech-heading"
          heading="AI Technologies We Work With"
          description="We work with the world's most capable AI models and frameworks to build solutions that are accurate, reliable, and right for your specific business requirements."
        />

        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:gap-5">
            {AI_TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className={[
                  'flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-2xl',
                  'border border-slate-200/80 bg-white px-3 py-5',
                  'shadow-[0_2px_6px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
                  'transition-[transform,border-color,box-shadow] duration-200 ease-out [will-change:transform]',
                  'hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_10px_28px_rgba(109,40,217,0.10)]',
                ].join(' ')}
              >
                <span className="text-center text-[0.8125rem] font-semibold leading-tight text-slate-800">
                  {tech.name}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-500">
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

function HowWeImplementSection() {
  return (
    <section
      id="ai-how"
      aria-labelledby="ai-how-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Implement AI"
          headingId="ai-how-heading"
          heading="From Discovery to a Live AI System in 4 Steps"
          description="Our structured process ensures your AI solution is built right, integrated cleanly, and starts delivering measurable value from the first week in production."
        />

        <div className="relative">
          {/* Horizontal connector — desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-slate-100 via-violet-200 to-slate-100 lg:block"
          />
          <ol className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:items-stretch lg:gap-8">
            {AI_STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} isLast={i === AI_STEPS.length - 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <GradientCta
      id="ai-cta"
      headingId="ai-cta-heading"
      eyebrow="AI Solutions"
      heading="Ready to Bring AI Into Your Business?"
      description="Let's build production-ready AI solutions that automate decisions, improve customer support, and deliver measurable results tailored to your specific business goals."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'Explore AI Solutions', href: '#ai-solutions' }}
      footnote={
        <>
          No long-term contracts. Custom AI solutions built around your business.
          <br />
          <Link
            href="/solutions/banking-finance"
            className="font-medium text-white underline-offset-2 hover:underline"
          >
            AI solutions for banking &amp; finance &rarr;
          </Link>
        </>
      }
    />
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AiSolutionsPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'AI Solutions', url: AI_SOLUTIONS_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'AI Solutions',
          description: AI_SOLUTIONS_SEO.description,
          url: AI_SOLUTIONS_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'AI Solutions' }]} />
        <AiHeroSection />
        <RevealSection>
          <WhatIsAiSection />
        </RevealSection>
        <RevealSection>
          <BenefitsSection />
        </RevealSection>
        <RevealSection>
          <SolutionsSection />
        </RevealSection>
        <RevealSection>
          <UseCasesSection />
        </RevealSection>
        <RevealSection>
          <TechSection />
        </RevealSection>
        <RevealSection>
          <HowWeImplementSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={['workflow-automation', 'whatsapp-business-api', 'cloud-telephony']} />
        </RevealSection>
        <RevealSection>
          <CTASection />
        </RevealSection>
      </main>
    </>
  )
}
