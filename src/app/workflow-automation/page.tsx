import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Zap,
  Sparkles,
  Globe,
  Shield,
  BarChart3,
  Layers,
  Workflow,
  Users,
  MessageSquare,
  Building2,
  Lightbulb,
  Code2,
  Rocket,
  UserPlus,
  UserCheck,
  LifeBuoy,
  FileText,
  Bell,
  ClipboardCheck,
  ChevronRight,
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

const WORKFLOW_AUTOMATION_SEO = {
  title: 'Workflow Automation Services for Smarter Business Operations',
  description:
    'Automate repetitive tasks, streamline business processes, eliminate manual work, and improve operational efficiency with AI-powered Workflow Automation solutions from Tekmorise.',
  canonical: '/workflow-automation',
}

export const metadata: Metadata = constructMetadata(WORKFLOW_AUTOMATION_SEO)

// ─── Types ────────────────────────────────────────────────────────────────────

type Card = { Icon: LucideIcon; title: string; description: string }
type Step = { Icon: LucideIcon; number: number; title: string; description: string }
type UseCase = { Icon: LucideIcon; title: string; description: string; flow: string[] }

// ─── Data ─────────────────────────────────────────────────────────────────────

const BENEFITS: Card[] = [
  {
    Icon: Zap,
    title: 'Save Time',
    description:
      'Eliminate hours of manual data entry, approvals, and follow-ups. Automated workflows execute tasks in seconds, freeing your team for high-value work.',
  },
  {
    Icon: Shield,
    title: 'Reduce Human Errors',
    description:
      'Automation follows rules precisely every time. Remove costly mistakes caused by manual data handling, missed steps, or inconsistent processes.',
  },
  {
    Icon: BarChart3,
    title: 'Improve Productivity',
    description:
      'Accomplish more without extra headcount. Automation handles repetitive work so your people focus on strategy, creativity, and customer relationships.',
  },
  {
    Icon: Sparkles,
    title: 'Faster Approvals',
    description:
      'Replace slow email chains with instant, rule-based approval workflows. Decisions that took days now complete in minutes.',
  },
  {
    Icon: Users,
    title: 'Better Collaboration',
    description:
      'Keep every team aligned with automated notifications, task assignments, and status updates flowing seamlessly across departments and tools.',
  },
  {
    Icon: Layers,
    title: 'AI-Powered Decisions',
    description:
      'Leverage AI to route tasks, flag exceptions, and make data-driven decisions inside your workflows without human intervention.',
  },
]

const SOLUTIONS: Card[] = [
  {
    Icon: Users,
    title: 'HR Workflow Automation',
    description:
      'Automate employee onboarding, leave approvals, document collection, and payroll processes. Reduce HR admin workload and deliver a seamless employee experience from day one.',
  },
  {
    Icon: BarChart3,
    title: 'Sales Workflow Automation',
    description:
      'Streamline your sales pipeline with automated follow-ups, proposal generation, CRM updates, and deal tracking. Help your sales team close more deals in less time.',
  },
  {
    Icon: MessageSquare,
    title: 'Customer Support Automation',
    description:
      'Automate ticket routing, status updates, escalations, and customer notifications. Deliver faster support responses and improve customer satisfaction at scale.',
  },
  {
    Icon: Globe,
    title: 'Lead Management Automation',
    description:
      'Capture, qualify, and nurture leads automatically. Route prospects to the right sales rep, trigger personalized follow-up sequences, and eliminate manual lead handling.',
  },
  {
    Icon: Workflow,
    title: 'Approval Workflows',
    description:
      'Digitize and automate multi-step approval processes for budgets, contracts, purchase orders, and more. Enforce accountability with full audit trails and instant notifications.',
  },
  {
    Icon: Building2,
    title: 'Custom Business Workflows',
    description:
      'Every business is unique. We design and build fully custom workflow automation solutions tailored to your specific operations, systems, and business logic.',
  },
]

const PLATFORMS = [
  'n8n',
  'Make',
  'Zapier',
  'Power Automate',
  'Google Workspace',
  'Slack',
  'Shopify',
  'Zoho CRM',
  'HubSpot',
  'Salesforce',
]

const STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Consultation',
    description:
      'We start with a discovery call to understand your business processes, identify automation opportunities, and define clear goals for your workflow project.',
  },
  {
    Icon: Code2,
    number: 2,
    title: 'Workflow Design',
    description:
      'Our team maps your ideal automated workflow, selecting the right tools and integration points to create a seamless, efficient process tailored to your needs.',
  },
  {
    Icon: Zap,
    number: 3,
    title: 'Development & Integration',
    description:
      'We build and connect your workflows using industry-leading platforms, ensuring seamless integration with your existing business systems and applications.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Launch & Continuous Support',
    description:
      'Your workflows go live with full testing and monitoring. We provide ongoing support, optimizations, and enhancements as your business needs evolve.',
  },
]

const USE_CASES: UseCase[] = [
  {
    Icon: UserPlus,
    title: 'Lead Management Automation',
    description:
      'Capture leads from any channel, assign them to the right sales rep automatically, notify your team instantly, and trigger personalised follow-up sequences — so no opportunity slips through the cracks.',
    flow: ['Website', 'CRM', 'Sales Team'],
  },
  {
    Icon: UserCheck,
    title: 'HR & Employee Onboarding',
    description:
      'Automate every step of employee onboarding — from approval chains and document collection to welcome emails and system access — so HR teams spend less time on admin and more time on people.',
    flow: ['HR', 'Approval', 'Employee'],
  },
  {
    Icon: LifeBuoy,
    title: 'Customer Support Automation',
    description:
      'Route incoming support tickets to the right agent, send instant acknowledgements to customers, escalate unresolved issues automatically, and keep your team focused on delivering fast resolutions.',
    flow: ['Customer', 'Support', 'Resolution'],
  },
  {
    Icon: FileText,
    title: 'Invoice & Finance Approval',
    description:
      'Eliminate manual invoice chasing and multi-step email approvals. Automated routing ensures invoices reach the right manager, get approved quickly, and are processed without delays.',
    flow: ['Invoice', 'Manager', 'Finance'],
  },
  {
    Icon: Bell,
    title: 'Sales Follow-up Automation',
    description:
      'Never miss a lead again. Automatically send follow-up emails and WhatsApp messages, update your CRM, and schedule reminders — keeping your sales pipeline active without manual effort.',
    flow: ['Lead', 'CRM', 'Follow-up'],
  },
  {
    Icon: ClipboardCheck,
    title: 'Internal Approval Workflow',
    description:
      'Digitise leave requests, purchase approvals, reimbursements, and other internal processes. Requests are routed to the right approver automatically, with notifications at every step.',
    flow: ['Request', 'Approval', 'Completed'],
  },
]

// ─── Shared button styles ──────────────────────────────────────────────────────

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-blue-600 to-indigo-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_6px_20px_rgba(37,99,235,0.40)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-[border-color,box-shadow,color] duration-200',
  'hover:border-blue-300 hover:text-blue-700 hover:shadow-[0_4px_14px_rgba(0,0,0,0.09)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
].join(' ')

// ─── Hero Illustration — "Workflow Automation Engine" Ecosystem Diagram ───────
//
// Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("Workflow Automation
// Engine") connected to 6 satellites (CRM, Website, AI, WhatsApp, Email,
// Analytics). The longer business journey from the sprint brief (trigger →
// lead → CRM → engine → AI decision → channel → task → customer update →
// analytics) is told implicitly — same pattern as the homepage hero — via
// the 3 stat widgets (entry/mid/outcome) and outward-pointing connector
// pulses, rather than as a literal 9-box flowchart.

const WF_DIAGRAM_CSS = `
  .wf-n1,.wf-n2,.wf-n3,.wf-n4,.wf-n5,.wf-n6,.wf-hub,.wf-w1,.wf-w2,.wf-w3,.wf-ring,.wf-bolt{will-change:transform}
  .wf-n1{animation:wf-float 4.2s ease-in-out infinite 0s}
  .wf-n2{animation:wf-float 4.5s ease-in-out infinite .5s}
  .wf-n3{animation:wf-float 4.7s ease-in-out infinite 1s}
  .wf-n4{animation:wf-float 4.1s ease-in-out infinite 1.5s}
  .wf-n5{animation:wf-float 4.6s ease-in-out infinite 2s}
  .wf-n6{animation:wf-float 4.3s ease-in-out infinite 2.5s}
  @keyframes wf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .wf-hub{animation:wf-hub-float 5.2s ease-in-out infinite}
  @keyframes wf-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .wf-w1{animation:wf-float 4.4s ease-in-out infinite 0s}
  .wf-w2{animation:wf-float 4.6s ease-in-out infinite .7s}
  .wf-w3{animation:wf-float 4.8s ease-in-out infinite 1.4s}
  .wf-ring{transform-origin:240px 280px;animation:wf-ring-spin 20s linear infinite}
  @keyframes wf-ring-spin{to{transform:rotate(360deg)}}
  .wf-ln{stroke-dasharray:5 7;animation:wf-march 1.7s linear infinite}
  @keyframes wf-march{to{stroke-dashoffset:-16}}
  .wf-glow{animation:wf-glow-pulse 3.2s ease-in-out infinite}
  @keyframes wf-glow-pulse{0%,100%{opacity:0.16}50%{opacity:0.46}}
  .wf-bolt{transform-origin:center;animation:wf-bolt-pulse 2.2s ease-in-out infinite}
  @keyframes wf-bolt-pulse{0%,100%{opacity:0.55;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
  .wf-p1{offset-path:path('M 240,251 L 240,125');animation:wf-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .wf-p2{offset-path:path('M 300,255 Q 330,220 337,190');animation:wf-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .42s}
  .wf-p3{offset-path:path('M 300,305 Q 330,340 337,370');animation:wf-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .84s}
  .wf-p4{offset-path:path('M 240,309 L 240,435');animation:wf-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.26s}
  .wf-p5{offset-path:path('M 180,305 Q 150,340 143,370');animation:wf-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.68s}
  .wf-p6{offset-path:path('M 180,255 Q 150,220 143,190');animation:wf-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 2.1s}
  @keyframes wf-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media(prefers-reduced-motion:reduce){
    .wf-n1,.wf-n2,.wf-n3,.wf-n4,.wf-n5,.wf-n6,.wf-hub,.wf-w1,.wf-w2,.wf-w3,.wf-ring,.wf-bolt{animation:none;will-change:auto}
    .wf-ln{animation:none;stroke-dasharray:none}
    .wf-glow{animation:none;opacity:0.24}
    .wf-p1,.wf-p2,.wf-p3,.wf-p4,.wf-p5,.wf-p6{display:none}
  }
`

type WfNode = {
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

const WF_NODE_W = 118
const WF_NODE_H = 50

function WfSatelliteNode({ node }: { node: WfNode }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 22
  const iconCy = y + WF_NODE_H / 2
  return (
    <g className={node.className}>
      <rect x={x} y={y} width={WF_NODE_W} height={WF_NODE_H} rx="12" fill="white" fillOpacity="0.95" filter="url(#wf-node-shadow)" />
      <rect x={x} y={y} width={WF_NODE_W} height={WF_NODE_H} rx="12" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1.5" />
      <rect x={x} y={y + 7} width="3" height={WF_NODE_H - 14} rx="1.5" fill={accent} />
      <circle cx={iconCx} cy={iconCy} r="10" fill={iconBg} />
      <g transform={`translate(${iconCx}, ${iconCy})`}>{glyph}</g>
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

function BoltBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`} className="wf-bolt">
      <circle r="9" fill="white" filter="url(#wf-widget-shadow)" />
      <circle r="9" fill="none" stroke="#f59e0b" strokeOpacity="0.2" strokeWidth="1" />
      <polygon points="0.5,-4.5 -2,0.5 0,0.5 -0.5,4.5 3,-0.5 1,-0.5" fill="#f59e0b" />
    </g>
  )
}

function CheckBadgeWf({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wf-widget-shadow)" />
      <circle r="9" fill="none" stroke="#16a34a" strokeOpacity="0.2" strokeWidth="1" />
      <circle r="6" fill="#f0fdf4" />
      <polyline points="-2.8,0.2 -0.9,2.2 3.2,-2.4" fill="none" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function BellBadgeWf({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wf-widget-shadow)" />
      <circle r="9" fill="none" stroke="#22c55e" strokeOpacity="0.2" strokeWidth="1" />
      <path d="M -2.4,1.4 C -2.4,-1.4 -1.4,-2.8 0,-2.8 C 1.4,-2.8 2.4,-1.4 2.4,1.4 L 3.1,2.5 L -3.1,2.5 Z" fill="none" stroke="#16a34a" strokeWidth="1" strokeLinejoin="round" />
      <path d="M -0.8,3.2 C -0.8,3.7 -0.35,4 0,4 C 0.35,4 0.8,3.7 0.8,3.2" fill="none" stroke="#16a34a" strokeWidth="1" strokeLinecap="round" />
    </g>
  )
}

// ─── Node glyphs — simple line-art matching each satellite's real product color ─

const CrmGlyphWf = (
  <g fill="none" stroke="#4f46e5" strokeWidth="1.1">
    <circle cx="0" cy="-2.6" r="2.3" />
    <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
  </g>
)

const AiGlyphWf = (
  <g fill="#7c3aed" stroke="#7c3aed">
    <circle cx="0" cy="0" r="1.3" strokeWidth="0" />
    <circle cx="0" cy="-4.2" r="1.1" strokeWidth="0" />
    <circle cx="3.6" cy="2.1" r="1.1" strokeWidth="0" />
    <circle cx="-3.6" cy="2.1" r="1.1" strokeWidth="0" />
    <line x1="0" y1="0" x2="0" y2="-4.2" strokeWidth="0.9" />
    <line x1="0" y1="0" x2="3.6" y2="2.1" strokeWidth="0.9" />
    <line x1="0" y1="0" x2="-3.6" y2="2.1" strokeWidth="0.9" />
  </g>
)

const AnalyticsGlyphWf = (
  <g fill="#d97706">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

const EmailGlyphWf = (
  <g fill="none" stroke="#2563eb" strokeWidth="1.1">
    <rect x="-5" y="-3.5" width="10" height="7" rx="1.5" />
    <polyline points="-5,-3 0,0.8 5,-3" strokeLinejoin="round" />
  </g>
)

const WhatsAppGlyphWf = (
  <path d="M -5,-5 h10 a3,3 0 0 1 3,3 v6 a3,3 0 0 1 -3,3 h-6 l-4,3 v-3 h0 a3,3 0 0 1 -3,-3 v-6 a3,3 0 0 1 3,-3 z" fill="none" stroke="#16a34a" strokeWidth="1.1" />
)

const WebsiteGlyphWf = (
  <g fill="none" stroke="#0284c7" strokeWidth="1.1">
    <rect x="-5.5" y="-4.5" width="11" height="9" rx="1.5" />
    <line x1="-5.5" y1="-1.8" x2="5.5" y2="-1.8" />
    <circle cx="-3.8" cy="-3.1" r="0.5" fill="#0284c7" strokeWidth="0" />
  </g>
)

// ─── Satellite node definitions (hexagon around the hub, clockwise from top) ──

const WF_NODES: WfNode[] = [
  {
    className: 'wf-n1',
    x: 181, y: 75,
    title: 'CRM',
    subtitle: 'Contact synced',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: CrmGlyphWf,
  },
  {
    className: 'wf-n2',
    x: 337, y: 165,
    title: 'AI',
    subtitle: 'Decision routing',
    accent: '#7c3aed',
    iconBg: '#ede9fe',
    glyph: AiGlyphWf,
  },
  {
    className: 'wf-n3',
    x: 337, y: 345,
    title: 'Analytics',
    subtitle: 'Outcome tracked',
    accent: '#d97706',
    iconBg: '#fef3c7',
    glyph: AnalyticsGlyphWf,
    badge: <CheckBadgeWf cx={445} cy={343} />,
  },
  {
    className: 'wf-n4',
    x: 181, y: 435,
    title: 'Email',
    subtitle: 'Follow-up sent',
    accent: '#2563eb',
    iconBg: '#dbeafe',
    glyph: EmailGlyphWf,
  },
  {
    className: 'wf-n5',
    x: 25, y: 345,
    title: 'WhatsApp',
    subtitle: 'Message delivered',
    accent: '#16a34a',
    iconBg: '#dcfce7',
    glyph: WhatsAppGlyphWf,
    badge: <BellBadgeWf cx={17} cy={343} />,
  },
  {
    className: 'wf-n6',
    x: 25, y: 165,
    title: 'Website',
    subtitle: 'Lead captured',
    accent: '#0284c7',
    iconBg: '#e0f2fe',
    glyph: WebsiteGlyphWf,
  },
]

const WF_CONNECTORS = [
  'M 240,251 L 240,125',
  'M 300,255 Q 330,220 337,190',
  'M 300,305 Q 330,340 337,370',
  'M 240,309 L 240,435',
  'M 180,305 Q 150,340 143,370',
  'M 180,255 Q 150,220 143,190',
]

// ─── Floating stat widgets — implicit trigger → analytics journey ─────────────

function WfStatWidget({
  className, x, y, w, accent, label, value, trend,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; trend: string
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="50" rx="11" fill="white" fillOpacity="0.97" filter="url(#wf-widget-shadow)" />
      <rect x={x} y={y} width={w} height="50" rx="11" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
      <rect x={x} y={y} width="3" height="50" rx="1.5" fill={accent} />
      <text x={x + 14} y={y + 20} fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8" fontWeight="500">
        {label}
      </text>
      <text x={x + 14} y={y + 38} fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize="16" fontWeight="800">
        {value}
      </text>
      <text x={x + w - 8} y={y + 38} textAnchor="end" fill={accent} fontFamily="Inter, system-ui, sans-serif" fontSize="8" fontWeight="600">
        {trend}
      </text>
    </g>
  )
}

function HeroIllustration() {
  return (
    <figure
      role="img"
      aria-label="Workflow Automation Engine ecosystem diagram: the automation engine at the center, connected to CRM, AI, Analytics, Email, WhatsApp, and Website, with live stats for new triggers, tasks automated, and time saved"
      className="relative mx-auto w-full max-w-[480px] select-none"
    >
      <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{WF_DIAGRAM_CSS}</style>

          <linearGradient id="wf-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="wf-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="wf-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="wf-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <filter id="wf-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="wf-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="wf-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>

          <pattern id="wf-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="wf-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#818cf8" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect width="480" height="560" fill="url(#wf-dt)" opacity="0.4" />
        <ellipse cx="240" cy="280" rx="135" ry="135" fill="#4f46e5" className="wf-glow" filter="url(#wf-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="wf-ring" cx="240" cy="280" r="112" fill="none" stroke="#a5b4fc" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="7 16" />

        {/* Connector spokes — colored per satellite, arrow points outward from the engine */}
        {WF_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={WF_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="wf-ln" markerEnd="url(#wf-arr)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered */}
        {WF_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`wf-p${i + 1}`} filter="url(#wf-dg)" />
        ))}

        {/* Satellite nodes */}
        {WF_NODES.map((node) => (
          <WfSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "Workflow Automation Engine" */}
        <g className="wf-hub">
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#wf-hub-grad)" filter="url(#wf-hub-shadow)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#wf-hub-shine)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <circle cx="188" cy="269" r="9" fill="rgba(255,255,255,0.2)" />
          <polygon points="189.6,262.5 186.4,269.5 188.4,269.5 187.4,275.5 191.6,268 189.6,268" fill="white" />
          <text x="248" y="277" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">
            Automation
          </text>
          <text x="248" y="294" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="0.5">
            ENGINE
          </text>
          <BoltBadge cx={303} cy={259} />
        </g>

        {/* Floating stat widgets — implicit trigger → analytics journey */}
        <WfStatWidget className="wf-w1" x={2} y={4} w={104} accent="#4f46e5" label="New Triggers" value="3.2K+" trend="Monthly" />
        <WfStatWidget className="wf-w2" x={374} y={4} w={104} accent="#16a34a" label="Tasks Automated" value="18.6K" trend="Monthly" />
        <WfStatWidget className="wf-w3" x={150} y={503} w={180} accent="#d97706" label="Time Saved" value="420 hrs/mo" trend="Estimated" />
      </svg>
    </figure>
  )
}

// ─── "What Is" Visual — simplified concept diagram ────────────────────────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a "What Is X" split-layout section uses
// a simplified single-concept Ecosystem Diagram — one hub, max 3–4
// satellites, no corner widgets. Ties directly to the adjacent copy's three
// examples (moving data, sending approvals, updating records) plus a trigger.

const WHATIS_DIAGRAM_CSS = `
  .wi-n1,.wi-n2,.wi-n3,.wi-n4,.wi-hub{will-change:transform}
  .wi-n1{animation:wi-float 4.3s ease-in-out infinite 0s}
  .wi-n2{animation:wi-float 4.6s ease-in-out infinite .5s}
  .wi-n3{animation:wi-float 4.4s ease-in-out infinite 1s}
  .wi-n4{animation:wi-float 4.7s ease-in-out infinite 1.5s}
  @keyframes wi-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .wi-hub{animation:wi-hub-float 5s ease-in-out infinite}
  @keyframes wi-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .wi-ln{stroke-dasharray:4 6;animation:wi-march 1.6s linear infinite}
  @keyframes wi-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .wi-n1,.wi-n2,.wi-n3,.wi-n4,.wi-hub{animation:none;will-change:auto}
    .wi-ln{animation:none;stroke-dasharray:none}
  }
`

function WhatIsVisual() {
  return (
    <figure
      role="img"
      aria-label="Simplified workflow engine diagram: the workflow engine connected to Trigger, Approval, Data Sync, and Notification"
      className="flex min-h-[340px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6"
    >
      <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[380px]" aria-hidden="true">
        <defs>
          <style>{WHATIS_DIAGRAM_CSS}</style>
          <linearGradient id="wi-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <filter id="wi-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id="wi-hub-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#4f46e5" floodOpacity="0.25" />
          </filter>
        </defs>

        <ellipse cx="200" cy="170" rx="95" ry="95" fill="#eef2ff" opacity="0.6" />

        {/* Connectors */}
        <path d="M 200,147 L 200,67" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wi-ln" />
        <path d="M 255,170 L 273,170" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wi-ln" />
        <path d="M 200,193 L 200,273" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wi-ln" />
        <path d="M 145,170 L 127,170" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wi-ln" />

        {/* Node — Trigger (top) */}
        <g className="wi-n1">
          <rect x="148" y="23" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wi-shadow)" />
          <rect x="148" y="23" width="104" height="44" rx="12" fill="none" stroke="#f59e0b" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="30" width="3" height="30" rx="1.5" fill="#f59e0b" />
          <circle cx="169" cy="45" r="10" fill="#fef3c7" />
          <polygon points="170,38.5 166.5,45.5 169,45.5 168,52 172.5,44.5 170,44.5" fill="#d97706" />
          <text x="205" y="42" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Trigger</text>
          <text x="205" y="55" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Process starts</text>
        </g>

        {/* Node — Approval (right) */}
        <g className="wi-n2">
          <rect x="273" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wi-shadow)" />
          <rect x="273" y="148" width="104" height="44" rx="12" fill="none" stroke="#16a34a" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="273" y="155" width="3" height="30" rx="1.5" fill="#16a34a" />
          <circle cx="294" cy="170" r="10" fill="#dcfce7" />
          <rect x="289" y="164" width="10" height="12" rx="1.5" fill="none" stroke="#16a34a" strokeWidth="1.1" />
          <polyline points="291,170 293.5,172.5 297.5,167" fill="none" stroke="#16a34a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="330" y="167" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Approval</text>
          <text x="330" y="180" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Instant sign-off</text>
        </g>

        {/* Node — Notification (bottom) */}
        <g className="wi-n3">
          <rect x="148" y="273" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wi-shadow)" />
          <rect x="148" y="273" width="104" height="44" rx="12" fill="none" stroke="#2563eb" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="280" width="3" height="30" rx="1.5" fill="#2563eb" />
          <circle cx="169" cy="295" r="10" fill="#dbeafe" />
          <path d="M 165.5,293 C 165.5,289.5 167,287.5 169,287.5 C 171,287.5 172.5,289.5 172.5,293 L 174,295.5 L 164,295.5 Z" fill="none" stroke="#2563eb" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M 167.7,297.5 C 167.7,298.3 168.3,298.8 169,298.8 C 169.7,298.8 170.3,298.3 170.3,297.5" fill="none" stroke="#2563eb" strokeWidth="1.1" strokeLinecap="round" />
          <text x="205" y="292" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Notification</text>
          <text x="205" y="305" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Team informed</text>
        </g>

        {/* Node — Data Sync (left) */}
        <g className="wi-n4">
          <rect x="23" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wi-shadow)" />
          <rect x="23" y="148" width="104" height="44" rx="12" fill="none" stroke="#7c3aed" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="23" y="155" width="3" height="30" rx="1.5" fill="#7c3aed" />
          <circle cx="44" cy="170" r="10" fill="#ede9fe" />
          <path d="M 40,166 A 5,5 0 1 1 39,175" fill="none" stroke="#7c3aed" strokeWidth="1.2" strokeLinecap="round" />
          <polyline points="41.5,173 39,175 36.5,172.5" fill="none" stroke="#7c3aed" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="80" y="167" textAnchor="middle" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Data Sync</text>
          <text x="80" y="180" textAnchor="middle" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Records updated</text>
        </g>

        {/* Hub — "Workflow Engine" */}
        <g className="wi-hub">
          <rect x="145" y="147" width="110" height="46" rx="14" fill="url(#wi-hub-grad)" filter="url(#wi-hub-shadow)" />
          <rect x="145" y="147" width="110" height="46" rx="14" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
          <text x="200" y="167" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="700" letterSpacing="-0.1">
            Workflow
          </text>
          <text x="200" y="181" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" letterSpacing="0.4">
            ENGINE
          </text>
        </g>
      </svg>
    </figure>
  )
}

// ─── Solution card visuals — one simplified mini-diagram per solution ─────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a supporting section illustration stays
// lighter than the hero — one hub, max 3 satellites, no corner widgets. All 6
// share one component + a shared glyph library so the page isn't shipping 6
// bespoke hand-drawn SVGs; only the config (labels/colors/glyphs) differs.

const SOL_GLYPHS: Record<string, React.ReactNode> = {
  users: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle cx="0" cy="-2.6" r="2.3" />
      <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
    </g>
  ),
  userPlus: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle cx="-1.5" cy="-2.6" r="2" />
      <path d="M -5,4.8 C -5,1.8 -3.4,0.2 -1.5,0.2 C 0.4,0.2 2,1.8 2,4.8" strokeLinecap="round" />
      <line x1="4" y1="-2" x2="4" y2="2" strokeLinecap="round" />
      <line x1="2" y1="0" x2="6" y2="0" strokeLinecap="round" />
    </g>
  ),
  clipboardCheck: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-5" y="-6" width="10" height="12" rx="1.5" />
      <polyline points="-2.7,0 -0.8,2 3,-2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  fileText: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-4.5" y="-6" width="9" height="12" rx="1.2" />
      <line x1="-2.5" y1="-2.5" x2="2.5" y2="-2.5" />
      <line x1="-2.5" y1="0" x2="2.5" y2="0" />
      <line x1="-2.5" y1="2.5" x2="0.5" y2="2.5" />
    </g>
  ),
  bell: (
    <path
      d="M -2.4,1.4 C -2.4,-1.4 -1.4,-2.8 0,-2.8 C 1.4,-2.8 2.4,-1.4 2.4,1.4 L 3.1,2.5 L -3.1,2.5 Z M -0.8,3.2 C -0.8,3.7 -0.35,4 0,4 C 0.35,4 0.8,3.7 0.8,3.2"
      fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"
    />
  ),
  barChart: (
    <g fill="currentColor">
      <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
      <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
      <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
    </g>
  ),
  lifeBuoy: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle r="5" />
      <circle r="2" />
      <line x1="-3.5" y1="-3.5" x2="-1.4" y2="-1.4" />
      <line x1="3.5" y1="-3.5" x2="1.4" y2="-1.4" />
      <line x1="-3.5" y1="3.5" x2="-1.4" y2="1.4" />
      <line x1="3.5" y1="3.5" x2="1.4" y2="1.4" />
    </g>
  ),
  checkCircle: (
    <g>
      <circle r="5.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <polyline points="-2.6,0.2 -0.8,2.2 3,-2.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  globe: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle r="5.5" />
      <ellipse rx="2.2" ry="5.5" />
      <line x1="-5.5" y1="0" x2="5.5" y2="0" />
    </g>
  ),
  sparkles: <path d="M0,-4.5 L1.1,-1.1 L4.5,0 L1.1,1.1 L0,4.5 L-1.1,1.1 L-4.5,0 L-1.1,-1.1 Z" fill="currentColor" />,
  workflow: (
    <g fill="currentColor">
      <circle cx="0" cy="-4.5" r="1.5" />
      <circle cx="-4.3" cy="3" r="1.5" />
      <circle cx="4.3" cy="3" r="1.5" />
      <g stroke="currentColor" strokeWidth="1">
        <line x1="0" y1="-4.5" x2="-4.3" y2="3" />
        <line x1="0" y1="-4.5" x2="4.3" y2="3" />
        <line x1="-4.3" y1="3" x2="4.3" y2="3" />
      </g>
    </g>
  ),
  building: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-4" y="-6" width="8" height="12" rx="1" />
      <line x1="-2.2" y1="-3.5" x2="-0.8" y2="-3.5" />
      <line x1="0.8" y1="-3.5" x2="2.2" y2="-3.5" />
      <line x1="-2.2" y1="-0.5" x2="-0.8" y2="-0.5" />
      <line x1="0.8" y1="-0.5" x2="2.2" y2="-0.5" />
      <line x1="-1.5" y1="3" x2="1.5" y2="3" />
    </g>
  ),
  messageSquare: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-5.5" y="-4" width="8" height="6.5" rx="1.8" />
      <rect x="-1.5" y="-1" width="8" height="6.5" rx="1.8" fill="white" />
    </g>
  ),
  zap: <polygon points="1.5,-6 -4,1.5 -0.5,1.5 -1.5,6 4,-1.5 0.5,-1.5" fill="currentColor" />,
  layers: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round">
      <path d="M 0,-5 L 5,-2 L 0,1 L -5,-2 Z" />
      <path d="M -5,1.2 L 0,4 L 5,1.2" />
    </g>
  ),
}

type SolNode = { label: string; glyphKey: keyof typeof SOL_GLYPHS; color: string }
type SolutionIllustrationConfig = { hubLabel: string; hubGlyphKey: keyof typeof SOL_GLYPHS; hubColor: string; satellites: [SolNode, SolNode, SolNode] }

// One config per SOLUTIONS entry, in the same order (HR, Sales, Support, Leads, Approvals, Custom).
const SOLUTION_ILLUSTRATIONS: SolutionIllustrationConfig[] = [
  {
    hubLabel: 'HR',
    hubGlyphKey: 'users',
    hubColor: '#4f46e5',
    satellites: [
      { label: 'Onboarding', glyphKey: 'userPlus', color: '#2563eb' },
      { label: 'Leave Approval', glyphKey: 'clipboardCheck', color: '#16a34a' },
      { label: 'Payroll', glyphKey: 'fileText', color: '#d97706' },
    ],
  },
  {
    hubLabel: 'Sales',
    hubGlyphKey: 'barChart',
    hubColor: '#2563eb',
    satellites: [
      { label: 'Follow-up', glyphKey: 'bell', color: '#d97706' },
      { label: 'Proposal', glyphKey: 'fileText', color: '#4f46e5' },
      { label: 'CRM Update', glyphKey: 'users', color: '#16a34a' },
    ],
  },
  {
    hubLabel: 'Support',
    hubGlyphKey: 'messageSquare',
    hubColor: '#7c3aed',
    satellites: [
      { label: 'Ticket Routing', glyphKey: 'lifeBuoy', color: '#2563eb' },
      { label: 'Escalation', glyphKey: 'bell', color: '#dc2626' },
      { label: 'Resolution', glyphKey: 'checkCircle', color: '#16a34a' },
    ],
  },
  {
    hubLabel: 'Leads',
    hubGlyphKey: 'globe',
    hubColor: '#0284c7',
    satellites: [
      { label: 'Capture', glyphKey: 'userPlus', color: '#4f46e5' },
      { label: 'Qualify', glyphKey: 'sparkles', color: '#7c3aed' },
      { label: 'Route to Sales', glyphKey: 'users', color: '#16a34a' },
    ],
  },
  {
    hubLabel: 'Approvals',
    hubGlyphKey: 'workflow',
    hubColor: '#059669',
    satellites: [
      { label: 'Request', glyphKey: 'fileText', color: '#2563eb' },
      { label: 'Review', glyphKey: 'clipboardCheck', color: '#d97706' },
      { label: 'Notify', glyphKey: 'bell', color: '#4f46e5' },
    ],
  },
  {
    hubLabel: 'Custom',
    hubGlyphKey: 'building',
    hubColor: '#4338ca',
    satellites: [
      { label: 'Your Process', glyphKey: 'layers', color: '#2563eb' },
      { label: 'Integration', glyphKey: 'workflow', color: '#7c3aed' },
      { label: 'Automation', glyphKey: 'zap', color: '#d97706' },
    ],
  },
]

const SOL_DIAGRAM_CSS = `
  .sol-n1,.sol-n2,.sol-n3,.sol-hub{will-change:transform}
  .sol-n1{animation:sol-float 4.2s ease-in-out infinite 0s}
  .sol-n2{animation:sol-float 4.5s ease-in-out infinite .5s}
  .sol-n3{animation:sol-float 4.4s ease-in-out infinite 1s}
  @keyframes sol-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .sol-hub{animation:sol-hub-float 5s ease-in-out infinite}
  @keyframes sol-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .sol-ln{stroke-dasharray:4 6;animation:sol-march 1.6s linear infinite}
  @keyframes sol-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .sol-n1,.sol-n2,.sol-n3,.sol-hub{animation:none;will-change:auto}
    .sol-ln{animation:none;stroke-dasharray:none}
  }
`

const SOL_NODE_POS = [
  { x: 130, y: 29 },   // top
  { x: 217, y: 179 },  // lower-right
  { x: 43, y: 179 },   // lower-left
] as const

const SOL_CONNECTORS = [
  'M 180,153 L 180,66',
  'M 215,193 Q 230,205 243,219',
  'M 145,193 Q 130,205 117,219',
]

function SolutionVisual({ index }: { index: number }) {
  const config = SOLUTION_ILLUSTRATIONS[index % SOLUTION_ILLUSTRATIONS.length]!
  const uid = `sol${index}`

  return (
    <figure
      role="img"
      aria-label={`${config.hubLabel} automation diagram: ${config.hubLabel} connected to ${config.satellites.map((s) => s.label).join(', ')}`}
      className="flex min-h-[300px] w-full items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 lg:min-h-[340px]"
    >
      <svg viewBox="0 0 360 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[340px]" aria-hidden="true">
        <defs>
          <style>{SOL_DIAGRAM_CSS}</style>
          <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id={`${uid}-hub-shadow`} x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor={config.hubColor} floodOpacity="0.28" />
          </filter>
        </defs>

        <ellipse cx="180" cy="175" rx="85" ry="85" fill={config.hubColor} opacity="0.06" />

        {SOL_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={config.satellites[i]!.color} strokeOpacity="0.5" strokeWidth="1.4" className="sol-ln" />
        ))}

        {config.satellites.map((sat, i) => {
          const pos = SOL_NODE_POS[i]!
          return (
            <g key={sat.label} className={`sol-n${i + 1}`}>
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="white" fillOpacity="0.96" filter={`url(#${uid}-shadow)`} />
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="none" stroke={sat.color} strokeOpacity="0.15" strokeWidth="1.1" />
              <rect x={pos.x} y={pos.y + 6} width="2.5" height="30" rx="1.25" fill={sat.color} />
              <circle cx={pos.x + 20} cy={pos.y + 21} r="9.5" fill={sat.color} fillOpacity="0.12" />
              <g transform={`translate(${pos.x + 20}, ${pos.y + 21})`} style={{ color: sat.color }}>
                {SOL_GLYPHS[sat.glyphKey]}
              </g>
              <text x={pos.x + 38} y={pos.y + 24} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="600">
                {sat.label}
              </text>
            </g>
          )
        })}

        <g className="sol-hub">
          <rect x="130" y="153" width="100" height="44" rx="13" fill={config.hubColor} filter={`url(#${uid}-hub-shadow)`} />
          <rect x="130" y="153" width="100" height="44" rx="13" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <g transform="translate(150, 175)" style={{ color: 'white' }}>
            {SOL_GLYPHS[config.hubGlyphKey]}
          </g>
          <text x="190" y="180" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="11.5" fontWeight="700">
            {config.hubLabel}
          </text>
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

// ─── Benefit card ─────────────────────────────────────────────────────────────

function ServiceCard({ card }: { card: Card }) {
  const { Icon } = card
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.11)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-blue-50 ring-1 ring-blue-100',
          'transition-transform duration-200 group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {card.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{card.description}</p>
    </div>
  )
}

// ─── Solution block (alternating layout) ─────────────────────────────────────

function SolutionBlock({ solution, index }: { solution: Card; index: number }) {
  const { Icon } = solution
  const isTextLeft = index % 2 === 0

  return (
    <div
      className={[
        'grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20',
        index > 0 ? 'mt-20 border-t border-slate-100 pt-20 lg:mt-24 lg:pt-24' : '',
      ].join(' ')}
    >
      {/* Text content */}
      <div className={isTextLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-blue-50 ring-1 ring-blue-100',
          ].join(' ')}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5 text-blue-600" />
        </div>
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          {solution.title}
        </h3>
        <p className="max-w-[52ch] text-base leading-[1.75] text-slate-600">
          {solution.description}
        </p>
      </div>

      {/* Illustration */}
      <div className={`self-stretch ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}>
        <SolutionVisual index={index} />
      </div>
    </div>
  )
}

// ─── Step card ────────────────────────────────────────────────────────────────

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
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-slate-200 lg:hidden"
        />
      )}

      {/* Step number bubble */}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-md ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>

      {/* Step content card */}
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out',
          'hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-blue-50 ring-1 ring-blue-100',
            'transition-transform duration-200 group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-blue-600" />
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

// ─── Mini flow preview ────────────────────────────────────────────────────────

function MiniFlow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
      {steps.map((step, i) => (
        <Fragment key={step}>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[0.6875rem] font-medium text-slate-600">
            {step}
          </span>
          {i < steps.length - 1 && (
            <ChevronRight className="h-3 w-3 shrink-0 text-slate-500" />
          )}
        </Fragment>
      ))}
    </div>
  )
}

// ─── Use case card ────────────────────────────────────────────────────────────

function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const { Icon } = useCase
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.11)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-blue-50 ring-1 ring-blue-100',
          'transition-transform duration-200 group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" />
      </div>

      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {useCase.title}
      </h3>

      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{useCase.description}</p>

      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-500">
          Workflow Preview
        </p>
        <MiniFlow steps={useCase.flow} />
      </div>
    </div>
  )
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function WfHeroSection() {
  return (
    <section
      aria-labelledby="wf-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-blue-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-indigo-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — content */}
          <div className="py-20 lg:py-28">
            {/* Eyebrow badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5">
              <Workflow className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Workflow Automation
              </span>
            </div>

            {/* H1 — one per page */}
            <h1
              id="wf-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Workflow Automation Services for Smarter Business Operations
            </h1>

            <p className="mb-10 max-w-[52ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Automate repetitive tasks, streamline business processes, eliminate manual work,
              and improve operational efficiency with AI-powered Workflow Automation solutions
              from Tekmorise.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link href="#wf-how" className={btnSecondary}>
                See How It Works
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

          {/* Right — illustration (hidden on mobile) */}
          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-20">
            <HeroIllustration />
          </div>

        </div>
      </div>
    </section>
  )
}

function WhatIsSection() {
  return (
    <section
      id="wf-what-is"
      aria-labelledby="wf-what-is-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — text */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Overview
              </span>
            </div>

            <h2
              id="wf-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What Is Workflow Automation?
            </h2>

            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.75]">
                Workflow automation replaces repetitive, time-consuming manual tasks with
                intelligent, rule-based digital processes. Instead of your team manually moving
                data, sending approvals, or updating records across systems, automation handles
                it instantly — without errors or delays.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.75]">
                From HR onboarding and sales follow-ups to customer support and invoice
                processing, every department benefits when manual work gives way to smart,
                connected workflows. Faster approvals, fewer errors, and better process
                visibility mean your team can focus on high-value work that grows your business.
                Tekmorise builds custom business process automation solutions that connect your
                existing tools and deliver measurable productivity gains from day one.
              </p>
            </div>
          </div>

          {/* Right — visual placeholder */}
          <div className="self-stretch">
            <WhatIsVisual />
          </div>

        </div>
      </div>
    </section>
  )
}

function KeyBenefitsSection() {
  return (
    <section
      aria-labelledby="wf-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Key Benefits"
          headingId="wf-benefits-heading"
          heading="Why Businesses Choose Workflow Automation"
          description="Workflow automation delivers measurable results across every team — from reduced operational costs to faster decision-making and happier customers."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {BENEFITS.map((card, i) => (
            <ServiceCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BusinessUseCasesSection() {
  return (
    <section
      aria-labelledby="wf-use-cases-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Business Use Cases"
          headingId="wf-use-cases-heading"
          heading="Business Use Cases"
          description="Discover how Workflow Automation helps businesses eliminate repetitive tasks, improve operational efficiency, and deliver better customer experiences."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {USE_CASES.map((useCase, i) => (
            <UseCaseCard key={i} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WfSolutionsSection() {
  return (
    <section
      aria-labelledby="wf-solutions-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Solutions"
          headingId="wf-solutions-heading"
          heading="Our Workflow Automation Solutions"
          description="We build tailored AI workflow automation solutions that fit every department — from HR and sales to customer support and beyond."
        />

        <div>
          {SOLUTIONS.map((solution, i) => (
            <SolutionBlock key={i} solution={solution} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PlatformsSection() {
  return (
    <section
      aria-labelledby="wf-platforms-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Integrations"
          headingId="wf-platforms-heading"
          heading="Platforms We Integrate With"
          description="Connect your workflows with the business tools you already use."
        />

        {/* Logo grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
          {PLATFORMS.map((name) => (
            <div
              key={name}
              className={[
                'flex min-h-[80px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-4',
                'text-center text-[0.8125rem] font-semibold leading-tight text-slate-600',
                'shadow-[0_1px_4px_rgba(0,0,0,0.06)]',
                'transition-[transform,border-color,box-shadow] duration-200 ease-out',
                'hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_8px_24px_rgba(79,70,229,0.12)]',
              ].join(' ')}
            >
              {name}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

function WfHowItWorksSection() {
  return (
    <section
      id="wf-how"
      aria-labelledby="wf-how-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          headingId="wf-how-heading"
          heading="From Setup to Automation in 4 Simple Steps"
          description="We make getting started with workflow automation straightforward — from initial discovery through to a live, fully supported system."
        />

        {/* Steps — vertical on mobile, horizontal on desktop */}
        <div className="relative">
          {/* Horizontal connector line — desktop only, threads through center of number bubbles */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-slate-200 lg:block"
          />

          <ol className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:items-stretch lg:gap-8">
            {STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} isLast={i === STEPS.length - 1} />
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
      id="wf-cta"
      headingId="wf-cta-heading"
      eyebrow="Workflow Automation"
      heading="Ready to Automate Your Business Processes?"
      description="Let's simplify your operations with intelligent workflow automation built around your specific requirements — so your team can focus on work that actually moves the business forward."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'See How It Works', href: '#wf-how' }}
      footnote={
        <Link href="/solutions/logistics" className="font-medium text-white underline-offset-2 hover:underline">
          Workflow automation for logistics &rarr;
        </Link>
      }
    />
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function WorkflowAutomationPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'Workflow Automation', url: WORKFLOW_AUTOMATION_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'Workflow Automation',
          description: WORKFLOW_AUTOMATION_SEO.description,
          url: WORKFLOW_AUTOMATION_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'Workflow Automation' }]} />
        <WfHeroSection />
        <RevealSection>
          <WhatIsSection />
        </RevealSection>
        <RevealSection>
          <KeyBenefitsSection />
        </RevealSection>
        <RevealSection>
          <BusinessUseCasesSection />
        </RevealSection>
        <RevealSection>
          <WfSolutionsSection />
        </RevealSection>
        <RevealSection>
          <PlatformsSection />
        </RevealSection>
        <RevealSection>
          <WfHowItWorksSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={['ai-solutions', 'website-development', 'cloud-telephony', 'crm']} />
        </RevealSection>
        <RevealSection>
          <CTASection />
        </RevealSection>
      </main>
    </>
  )
}
