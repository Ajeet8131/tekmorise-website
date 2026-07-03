import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Users,
  TrendingUp,
  BarChart3,
  Target,
  Bell,
  Zap,
  MessageCircle,
  FileText,
  PieChart,
  Activity,
  Rocket,
  Lightbulb,
  Shield,
  Link2,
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

const CRM_SEO = {
  title: 'CRM Solution — Convert More Leads into Customers',
  description:
    'Manage your sales pipeline, contacts, and follow-ups with Tekmorise CRM — built for growing businesses that need to close more deals, faster.',
  canonical: '/crm',
}

export const metadata: Metadata = constructMetadata(CRM_SEO)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Card = { Icon: LucideIcon; title: string; description: string }
type SolutionItem = {
  Icon: LucideIcon
  title: string
  tagline: string
  description: string
  points: string[]
  panelColor: string
  stat: { value: string; label: string }
}
type UseCase = {
  Icon: LucideIcon
  title: string
  description: string
  pipeline: string[]
}
type Feature = { Icon: LucideIcon; title: string; description: string }
type Step = { Icon: LucideIcon; number: number; title: string; description: string }

/* ─── Data ───────────────────────────────────────────────────────────────── */

const CRM_BENEFITS: Card[] = [
  {
    Icon: Bell,
    title: 'Never Miss a Follow-up',
    description:
      'Set automatic reminders for every lead and deal. Your team always knows who to contact next — so no hot lead ever goes cold.',
  },
  {
    Icon: Target,
    title: 'Manage Every Lead',
    description:
      'Capture leads from your website, WhatsApp, calls, and emails in one place. No business opportunity ever slips through the cracks.',
  },
  {
    Icon: TrendingUp,
    title: 'Track Your Sales Pipeline',
    description:
      'See exactly where every deal stands at a glance. Move opportunities through stages and know which ones need your attention right now.',
  },
  {
    Icon: Users,
    title: 'Improve Team Collaboration',
    description:
      'Give your whole team shared visibility into customer history, deal status, and next steps — so everyone stays aligned and nothing gets missed.',
  },
  {
    Icon: MessageCircle,
    title: 'Better Customer Relationships',
    description:
      'Know your customers better with a complete history of every call, message, and meeting — so every conversation feels personal and informed.',
  },
  {
    Icon: BarChart3,
    title: 'Actionable Business Reports',
    description:
      'Get clear, real-time reports on your sales performance, pipeline health, and team activity — and make better business decisions faster.',
  },
]

const CRM_SOLUTIONS: SolutionItem[] = [
  {
    Icon: Target,
    title: 'Lead Management',
    tagline: 'Every lead captured. None left behind.',
    description:
      'Capture leads from every channel — your website, WhatsApp, phone calls, and marketing campaigns — and centralise them in one organised pipeline. Assign each lead to the right team member automatically, track who contacted whom and when, and never let a business opportunity fall through the cracks again.',
    points: [
      'Capture leads from all channels automatically',
      'Auto-assign leads to the right salesperson by rules',
      'Track every lead\'s status, owner, and last activity',
    ],
    panelColor: 'bg-gradient-to-br from-indigo-500 to-violet-700',
    stat: { value: 'Instant', label: 'lead routing to the right rep' },
  },
  {
    Icon: Users,
    title: 'Contact Management',
    tagline: 'Know every customer. Build every relationship.',
    description:
      'Store a complete profile for every contact — their company, role, phone number, email, communication history, and linked deals — in one unified record. Your sales team always has the full picture before they pick up the phone or walk into a meeting. No more hunting for information across different tools.',
    points: [
      'Complete contact profiles with custom fields and tags',
      'Full communication history linked to every contact record',
      'Segment and filter contacts for targeted follow-up outreach',
    ],
    panelColor: 'bg-gradient-to-br from-blue-500 to-indigo-700',
    stat: { value: 'Unified', label: 'customer history in one record' },
  },
  {
    Icon: TrendingUp,
    title: 'Sales Pipeline',
    tagline: 'See every deal. Close more.',
    description:
      'Visualise your entire sales pipeline across clearly defined stages — from first contact to closed won. Move deals forward with drag-and-drop simplicity, set expected close dates, track deal values, and get automatic alerts when a deal has sat in a stage too long. Your pipeline always tells you exactly where your revenue is coming from.',
    points: [
      'Drag-and-drop deal management across pipeline stages',
      'Deal value tracking and expected close date visibility',
      'Automatic alerts for stale deals that need action',
    ],
    panelColor: 'bg-gradient-to-br from-violet-500 to-purple-700',
    stat: { value: 'Organized', label: 'pipeline, stage by stage' },
  },
  {
    Icon: Bell,
    title: 'Task & Follow-up Management',
    tagline: 'Never let a hot lead go cold.',
    description:
      'Schedule follow-up tasks directly against contacts and deals so your team always knows what to do next. Set reminder dates, assign tasks to specific team members, and receive automatic notifications when a follow-up is due. Whether it\'s a call, a demo, or a proposal — every next step is tracked and nothing is missed.',
    points: [
      'Schedule tasks and follow-ups against any deal or contact',
      'Automated reminders to keep your team on track every day',
      'Assign tasks to team members with due dates and priorities',
    ],
    panelColor: 'bg-gradient-to-br from-amber-500 to-orange-600',
    stat: { value: 'On Track', label: 'automated follow-up reminders' },
  },
  {
    Icon: MessageCircle,
    title: 'Customer Communication History',
    tagline: 'Every conversation. One place.',
    description:
      'Log every customer interaction — WhatsApp messages, phone calls, emails, and meetings — automatically against the right contact and deal. Your entire team has instant access to the full conversation history, so handoffs between team members are smooth, customers never have to repeat themselves, and context is never lost.',
    points: [
      'All conversations logged automatically under the right contact',
      'WhatsApp, calls, and emails in one unified communication record',
      'Instant context for every team member before any conversation',
    ],
    panelColor: 'bg-gradient-to-br from-sky-500 to-blue-700',
    stat: { value: 'No Gaps', label: 'context preserved across handoffs' },
  },
  {
    Icon: BarChart3,
    title: 'Reports & Analytics',
    tagline: 'Data that drives better decisions.',
    description:
      'Track your team\'s performance, monitor your pipeline value, and measure conversion rates with real-time CRM dashboards. Generate reports by salesperson, region, product, or time period. Know exactly which lead sources are working, which deals are at risk, and where your team needs to focus to hit their targets.',
    points: [
      'Real-time pipeline and revenue performance dashboards',
      'Team performance reports by individual, region, or product',
      'Lead source analysis to focus effort on what drives results',
    ],
    panelColor: 'bg-gradient-to-br from-emerald-500 to-teal-700',
    stat: { value: 'Data-Driven', label: 'decisions backed by real-time reports' },
  },
]

const CRM_USE_CASES: UseCase[] = [
  {
    Icon: Target,
    title: 'Lead Assignment',
    description:
      'Automatically assign incoming leads to the right salesperson by source, location, or product. Track who owns each lead, when they were last contacted, and what the next action is.',
    pipeline: ['New Lead', 'Assigned', 'Contacted', 'Qualified', 'Closed'],
  },
  {
    Icon: Bell,
    title: 'Sales Follow-up',
    description:
      'Set automatic follow-up reminders for every deal so your sales team always knows who to call next. Never lose a warm lead because a follow-up was forgotten.',
    pipeline: ['Lead', 'First Call', 'Follow-up', 'Proposal', 'Won'],
  },
  {
    Icon: TrendingUp,
    title: 'Customer Lifecycle Management',
    description:
      'Track every customer from their first enquiry through to a long-term business relationship. Keep a complete history of every interaction, purchase, and service request in one place.',
    pipeline: ['Prospect', 'Active', 'Onboarded', 'Retained', 'Advocate'],
  },
  {
    Icon: PieChart,
    title: 'Opportunity Tracking',
    description:
      'Keep every open sales opportunity visible in your pipeline. Know the deal value, stage, next action, and expected close date for every single opportunity — at a glance.',
    pipeline: ['Identified', 'Qualified', 'Proposal', 'Negotiation', 'Closed'],
  },
  {
    Icon: FileText,
    title: 'Service Request Management',
    description:
      'Log and track every customer service request from creation to resolution. Assign to team members, set priorities, and make sure no request goes unresolved or unanswered.',
    pipeline: ['Raised', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
  },
  {
    Icon: BarChart3,
    title: 'Team Performance Monitoring',
    description:
      'See exactly how your sales team is performing. Monitor leads assigned, calls made, demos completed, and deals closed — per person, per week, and per region.',
    pipeline: ['Assign', 'Activity', 'Progress', 'Review', 'Report'],
  },
]

const CRM_FEATURES: Feature[] = [
  {
    Icon: Target,
    title: 'Lead Management',
    description: 'Capture and organise every lead in one central pipeline — assign and track in seconds.',
  },
  {
    Icon: TrendingUp,
    title: 'Sales Pipeline',
    description: 'Manage deals across stages with clear visibility from first contact to close.',
  },
  {
    Icon: Users,
    title: 'Contact Management',
    description: 'Complete customer profiles with full interaction history and custom fields.',
  },
  {
    Icon: Zap,
    title: 'Task Automation',
    description: 'Automate follow-up reminders, task creation, and deal stage updates by rule.',
  },
  {
    Icon: Activity,
    title: 'Activity Timeline',
    description: 'Every call, message, and meeting logged and linked to the right contact.',
  },
  {
    Icon: BarChart3,
    title: 'Reports & Analytics',
    description: 'Real-time dashboards for pipeline health, revenue, and team performance.',
  },
  {
    Icon: Shield,
    title: 'Role-Based Access',
    description: 'Control what each team member can view and edit inside the CRM.',
  },
  {
    Icon: Link2,
    title: 'Third-Party Integrations',
    description: 'Connect WhatsApp, telephony, email, and web forms to your CRM seamlessly.',
  },
]

const CRM_STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Business Requirement Analysis',
    description:
      'We understand your sales process, team structure, and business goals — then design a CRM setup that fits exactly how your business works and sells.',
  },
  {
    Icon: Zap,
    number: 2,
    title: 'CRM Configuration',
    description:
      'We build your pipeline stages, custom fields, lead sources, and automation rules — all configured to match your specific sales workflow from day one.',
  },
  {
    Icon: Users,
    number: 3,
    title: 'Data Migration & Team Setup',
    description:
      'We migrate your existing contacts and leads into the CRM, connect your communication tools, and set up every team member with the right access and permissions.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Go Live & User Training',
    description:
      'We launch your CRM, train your team with hands-on sessions, and provide ongoing support to ensure confident adoption from day one.',
  },
]

/* ─── Button styles ──────────────────────────────────────────────────────── */

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-indigo-600 to-violet-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-indigo-700 hover:to-violet-700 hover:shadow-[0_6px_20px_rgba(99,102,241,0.40)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'inline-flex items-center gap-2 rounded-xl border border-slate-200',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-all duration-200',
  'hover:border-indigo-300 hover:text-indigo-700',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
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

/* ─── Hero Illustration — "CRM Platform" Ecosystem Diagram ─────────────────
 *
 * Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("CRM Platform")
 * connected to 6 satellites (Lead Management, Sales Pipeline, Customer
 * Profile, Workflow Automation, WhatsApp Communication, Analytics
 * Dashboard). The brief's 8-step lifecycle (lead captured → CRM →
 * qualification → pipeline → communication → deal closed → retention →
 * insights) is told implicitly via 3 value-prop widgets (Organized,
 * Closing, Growing) — content only, no invented usage numbers (Sprint
 * 35.4A). Geometry, glyph style, and CSS structure reuse the same formula
 * established across the homepage/Workflow Automation/Website
 * Development/WhatsApp/Cloud Telephony heroes rather than inventing a new
 * one — see [[project_illustration_system]].
 */

const CRM_DIAGRAM_CSS = `
  .crm-n1,.crm-n2,.crm-n3,.crm-n4,.crm-n5,.crm-n6,.crm-hub,.crm-w1,.crm-w2,.crm-w3,.crm-ring{will-change:transform}
  .crm-n1{animation:crm-float 4.2s ease-in-out infinite 0s}
  .crm-n2{animation:crm-float 4.5s ease-in-out infinite .5s}
  .crm-n3{animation:crm-float 4.7s ease-in-out infinite 1s}
  .crm-n4{animation:crm-float 4.1s ease-in-out infinite 1.5s}
  .crm-n5{animation:crm-float 4.6s ease-in-out infinite 2s}
  .crm-n6{animation:crm-float 4.3s ease-in-out infinite 2.5s}
  @keyframes crm-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .crm-hub{animation:crm-hub-float 5.2s ease-in-out infinite}
  @keyframes crm-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .crm-w1{animation:crm-float 4.4s ease-in-out infinite 0s}
  .crm-w2{animation:crm-float 4.6s ease-in-out infinite .7s}
  .crm-w3{animation:crm-float 4.8s ease-in-out infinite 1.4s}
  .crm-ring{transform-origin:240px 280px;animation:crm-ring-spin 20s linear infinite}
  @keyframes crm-ring-spin{to{transform:rotate(360deg)}}
  .crm-ln{stroke-dasharray:5 7;animation:crm-march 1.7s linear infinite}
  @keyframes crm-march{to{stroke-dashoffset:-16}}
  .crm-glow{animation:crm-glow-pulse 3.2s ease-in-out infinite}
  @keyframes crm-glow-pulse{0%,100%{opacity:0.18}50%{opacity:0.46}}
  .crm-p1{offset-path:path('M 240,251 L 240,125');animation:crm-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .crm-p2{offset-path:path('M 300,255 Q 330,220 337,190');animation:crm-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .42s}
  .crm-p3{offset-path:path('M 300,305 Q 330,340 337,370');animation:crm-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .84s}
  .crm-p4{offset-path:path('M 240,309 L 240,435');animation:crm-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.26s}
  .crm-p5{offset-path:path('M 180,305 Q 150,340 143,370');animation:crm-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.68s}
  .crm-p6{offset-path:path('M 180,255 Q 150,220 143,190');animation:crm-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 2.1s}
  @keyframes crm-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media(prefers-reduced-motion:reduce){
    .crm-n1,.crm-n2,.crm-n3,.crm-n4,.crm-n5,.crm-n6,.crm-hub,.crm-w1,.crm-w2,.crm-w3,.crm-ring{animation:none;will-change:auto}
    .crm-ln{animation:none;stroke-dasharray:none}
    .crm-glow{animation:none;opacity:0.24}
    .crm-p1,.crm-p2,.crm-p3,.crm-p4,.crm-p5,.crm-p6{display:none}
  }
`

type CrmNode = {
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

function CrmSatelliteNode({ node }: { node: CrmNode }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 22
  const iconCy = y + 25
  return (
    <g className={node.className}>
      <rect x={x} y={y} width="118" height="50" rx="12" fill="white" fillOpacity="0.95" filter="url(#crm-node-shadow)" />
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

function ScoreBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#crm-widget-shadow)" />
      <circle r="9" fill="none" stroke="#6366f1" strokeOpacity="0.2" strokeWidth="1" />
      <polygon points="0,-4.5 1.1,-1.1 4.5,0 1.1,1.1 0,4.5 -1.1,1.1 -4.5,0 -1.1,-1.1" fill="#6366f1" />
    </g>
  )
}

function CalendarBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#crm-widget-shadow)" />
      <circle r="9" fill="none" stroke="#8b5cf6" strokeOpacity="0.2" strokeWidth="1" />
      <g fill="none" stroke="#8b5cf6" strokeWidth="1">
        <rect x="-4" y="-3" width="8" height="7" rx="1" />
        <line x1="-4" y1="-1" x2="4" y2="-1" />
        <line x1="-1.8" y1="-4.5" x2="-1.8" y2="-2.3" />
        <line x1="1.8" y1="-4.5" x2="1.8" y2="-2.3" />
      </g>
    </g>
  )
}

function NotifyBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#crm-widget-shadow)" />
      <circle r="9" fill="none" stroke="#25D366" strokeOpacity="0.2" strokeWidth="1" />
      <path
        d="M -2.4,1.4 C -2.4,-1.4 -1.4,-2.8 0,-2.8 C 1.4,-2.8 2.4,-1.4 2.4,1.4 L 3.1,2.5 L -3.1,2.5 Z M -0.8,3.2 C -0.8,3.7 -0.35,4 0,4 C 0.35,4 0.8,3.7 0.8,3.2"
        fill="none" stroke="#16a34a" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"
      />
    </g>
  )
}

/* ─── Node glyphs — simple line-art, currentColor so one glyph serves every accent ─ */

const LeadGlyphCrm = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="-1.5" cy="-2.6" r="2" />
    <path d="M -5,4.8 C -5,1.8 -3.4,0.2 -1.5,0.2 C 0.4,0.2 2,1.8 2,4.8" strokeLinecap="round" />
    <line x1="4" y1="-2" x2="4" y2="2" strokeLinecap="round" />
    <line x1="2" y1="0" x2="6" y2="0" strokeLinecap="round" />
  </g>
)

const PipelineGlyphCrm = (
  <g fill="currentColor">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

const ProfileGlyphCrm = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="0" cy="-2.6" r="2.3" />
    <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
  </g>
)

const WorkflowGlyphCrm = (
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
)

const WhatsAppGlyphCrm = (
  <path d="M -5,-5 h10 a3,3 0 0 1 3,3 v6 a3,3 0 0 1 -3,3 h-6 l-4,3 v-3 h0 a3,3 0 0 1 -3,-3 v-6 a3,3 0 0 1 3,-3 z" fill="none" stroke="currentColor" strokeWidth="1.1" />
)

const AnalyticsGlyphCrm = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle r="5.5" />
    <polyline points="-2.6,0.2 -0.8,2.2 3,-2.4" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

/* ─── Satellite node definitions (hexagon around the hub, clockwise from top) ─ */

const CRM_NODES: CrmNode[] = [
  {
    className: 'crm-n1',
    x: 181, y: 75,
    title: 'Lead Management',
    subtitle: 'Every lead tracked',
    accent: '#6366f1',
    iconBg: '#e0e7ff',
    glyph: LeadGlyphCrm,
    badge: <ScoreBadge cx={289} cy={73} />,
  },
  {
    className: 'crm-n2',
    x: 337, y: 165,
    title: 'Sales Pipeline',
    subtitle: 'Deal tracking',
    accent: '#10b981',
    iconBg: '#d1fae5',
    glyph: PipelineGlyphCrm,
  },
  {
    className: 'crm-n3',
    x: 337, y: 345,
    title: 'Customer Profile',
    subtitle: 'Full history',
    accent: '#3b82f6',
    iconBg: '#dbeafe',
    glyph: ProfileGlyphCrm,
  },
  {
    className: 'crm-n4',
    x: 181, y: 435,
    title: 'Workflow',
    subtitle: 'Auto follow-ups',
    accent: '#8b5cf6',
    iconBg: '#ede9fe',
    glyph: WorkflowGlyphCrm,
    badge: <CalendarBadge cx={289} cy={433} />,
  },
  {
    className: 'crm-n5',
    x: 25, y: 345,
    title: 'WhatsApp',
    subtitle: 'Connected',
    accent: '#16a34a',
    iconBg: '#dcfce7',
    glyph: WhatsAppGlyphCrm,
    badge: <NotifyBadge cx={17} cy={343} />,
  },
  {
    className: 'crm-n6',
    x: 25, y: 165,
    title: 'Analytics',
    subtitle: 'Revenue insights',
    accent: '#f59e0b',
    iconBg: '#fef3c7',
    glyph: AnalyticsGlyphCrm,
  },
]

const CRM_CONNECTORS = [
  'M 240,251 L 240,125',
  'M 300,255 Q 330,220 337,190',
  'M 300,305 Q 330,340 337,370',
  'M 240,309 L 240,435',
  'M 180,305 Q 150,340 143,370',
  'M 180,255 Q 150,220 143,190',
]

function CrmStatWidget({
  className, x, y, w, accent, label, value, valueSize = 16,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; valueSize?: number
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="50" rx="11" fill="white" fillOpacity="0.97" filter="url(#crm-widget-shadow)" />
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

function HeroDashboard() {
  return (
    <figure
      role="img"
      aria-label="CRM Platform ecosystem diagram: the platform at the center, connected to Lead Management, Sales Pipeline, Customer Profile, Workflow, WhatsApp, and Analytics — highlighting organized leads, closing deals, and growing revenue"
      className="relative mx-auto w-full max-w-[480px] select-none"
    >
      <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{CRM_DIAGRAM_CSS}</style>

          <linearGradient id="crm-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="crm-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="crm-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="crm-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <filter id="crm-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="crm-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="crm-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>

          <pattern id="crm-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="crm-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#a5b4fc" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect width="480" height="560" fill="url(#crm-dt)" opacity="0.4" />
        <ellipse cx="240" cy="280" rx="135" ry="135" fill="#7c3aed" className="crm-glow" filter="url(#crm-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="crm-ring" cx="240" cy="280" r="112" fill="none" stroke="#c4b5fd" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="7 16" />

        {/* Connector spokes — colored per satellite, arrow points outward from the platform */}
        {CRM_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={CRM_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="crm-ln" markerEnd="url(#crm-arr)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered */}
        {CRM_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`crm-p${i + 1}`} filter="url(#crm-dg)" />
        ))}

        {/* Satellite nodes */}
        {CRM_NODES.map((node) => (
          <CrmSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "CRM Platform" */}
        <g className="crm-hub">
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#crm-hub-grad)" filter="url(#crm-hub-shadow)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#crm-hub-shine)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <rect x="180" y="264" width="28" height="16" rx="8" fill="rgba(255,255,255,0.22)" />
          <text x="194" y="276" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" fontWeight="700" letterSpacing="0.4">CRM</text>
          <text x="253" y="288" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">
            Platform
          </text>
          <text x="253" y="302" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="8" letterSpacing="0.3">
            Your pipeline, unified
          </text>
        </g>

        {/* Floating value-prop widgets — content only, no invented usage numbers */}
        <CrmStatWidget className="crm-w1" x={2} y={4} w={104} accent="#6366f1" label="Leads" value="Organized" valueSize={14} />
        <CrmStatWidget className="crm-w2" x={374} y={4} w={104} accent="#10b981" label="Deals" value="Closing" valueSize={16} />
        <CrmStatWidget className="crm-w3" x={150} y={503} w={180} accent="#f59e0b" label="Revenue" value="Growing" valueSize={18} />
      </svg>
    </figure>
  )
}

/* ─── Benefit card ───────────────────────────────────────────────────────── */

function BenefitCard({ card }: { card: Card }) {
  const { Icon } = card
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100/80',
        'bg-gradient-to-b from-white to-slate-50/40 p-7',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_20px_48px_rgba(99,102,241,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-indigo-50 ring-1 ring-indigo-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-indigo-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {card.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{card.description}</p>
    </div>
  )
}

/* ─── Solution panel visuals — one simplified mini-diagram per solution ────────
 * Per .ai/ILLUSTRATION_SYSTEM.md §15: a supporting section illustration stays
 * lighter than the hero — one hub, max 3 satellites, no corner widgets. Each
 * satellite is drawn straight from that item's own `points` array, and the
 * item's existing `stat` is kept as the hub's own display text, so no content
 * from the original panel is lost — only the visual treatment changes. Same
 * shared-pattern approach as [[project_cloud_telephony_32_6]]'s Solution
 * panels and [[project_whatsapp_business_32_5]]'s Build panels.
 */

const SOL_GLYPHS_CRM = {
  inbox: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M -5,-1 L -2.4,-1 L -1.2,1.2 L 1.2,1.2 L 2.4,-1 L 5,-1 L 5,3.5 A 1,1 0 0 1 4,4.5 L -4,4.5 A 1,1 0 0 1 -5,3.5 Z" />
      <path d="M -4,-1 L -2.5,-4.5 L 2.5,-4.5 L 4,-1" />
    </g>
  ),
  assign: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="-2.5" cy="-2.5" r="1.8" fill="currentColor" strokeWidth="0" />
      <path d="M -5,4 C -5,1.6 -4,0.4 -2.5,0.4 C -1,0.4 0,1.6 0,4" />
      <line x1="1.5" y1="-1" x2="5" y2="-1" />
      <polyline points="3,-2.8 5,-1 3,0.8" />
    </g>
  ),
  status: <polyline points="-3.5,0.3 -1.2,2.6 4,-2.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />,
  profile: ProfileGlyphCrm,
  history: WhatsAppGlyphCrm,
  tag: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M -1,-4.5 L 4,-4.5 A 1,1 0 0 1 5,-3.5 L 5,1 A 1,1 0 0 1 4.7,1.7 L -3,9.2 A 1,1 0 0 1 -4.4,9.2 L -6.2,7.4 A 1,1 0 0 1 -6.2,6 L 1.3,-1.5 A 1,1 0 0 1 -1,-4.5 Z" transform="translate(1,-2) scale(0.55)" />
      <circle cx="1.7" cy="-3.2" r="0.7" fill="currentColor" strokeWidth="0" />
    </g>
  ),
  drag: (
    <g fill="currentColor">
      <circle cx="-2" cy="-3" r="1" />
      <circle cx="2" cy="-3" r="1" />
      <circle cx="-2" cy="0" r="1" />
      <circle cx="2" cy="0" r="1" />
      <circle cx="-2" cy="3" r="1" />
      <circle cx="2" cy="3" r="1" />
    </g>
  ),
  value: PipelineGlyphCrm,
  alert: (
    <path
      d="M -2.4,1.4 C -2.4,-1.4 -1.4,-2.8 0,-2.8 C 1.4,-2.8 2.4,-1.4 2.4,1.4 L 3.1,2.5 L -3.1,2.5 Z M -0.8,3.2 C -0.8,3.7 -0.35,4 0,4 C 0.35,4 0.8,3.7 0.8,3.2"
      fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"
    />
  ),
  calendar: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-5" y="-3.5" width="10" height="9" rx="1.3" />
      <line x1="-5" y1="-1" x2="5" y2="-1" />
      <line x1="-2.2" y1="-5.5" x2="-2.2" y2="-2.8" />
      <line x1="2.2" y1="-5.5" x2="2.2" y2="-2.8" />
    </g>
  ),
  team: LeadGlyphCrm,
  log: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
      <line x1="-4.5" y1="-3.5" x2="4.5" y2="-3.5" />
      <line x1="-4.5" y1="0" x2="4.5" y2="0" />
      <line x1="-4.5" y1="3.5" x2="2" y2="3.5" />
    </g>
  ),
  record: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-4.5" y="-5.5" width="9" height="11" rx="1.5" />
      <line x1="-2.3" y1="-2.5" x2="2.3" y2="-2.5" />
      <line x1="-2.3" y1="0" x2="2.3" y2="0" />
      <line x1="-2.3" y1="2.5" x2="0.5" y2="2.5" />
    </g>
  ),
  chat: WhatsAppGlyphCrm,
  dashboard: PipelineGlyphCrm,
  report: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-4.5" y="-5.5" width="9" height="11" rx="1.5" />
      <line x1="-2.3" y1="-2.5" x2="2.3" y2="-2.5" />
      <line x1="-2.3" y1="0" x2="2.3" y2="0" />
      <line x1="-2.3" y1="2.5" x2="0.5" y2="2.5" />
    </g>
  ),
  funnel: <path d="M -5,-4.5 L 5,-4.5 L 1.6,0.5 L 1.6,4.5 L -1.6,5.8 L -1.6,0.5 Z" fill="currentColor" />,
} satisfies Record<string, React.ReactNode>

type SolSatelliteCrm = { label: string; glyph: keyof typeof SOL_GLYPHS_CRM; color: string }

// One entry per CRM_SOLUTIONS item, in the same order — hub colors mirror
// each item's original panelColor gradient family for visual continuity.
// hubStat is a shortened caption echoing that item's own stat.label
// (several originals run 30-45 characters, far too wide for a 100px hub
// at this scale).
const SOLUTION_DIAGRAMS_CRM: { hubFrom: string; hubTo: string; hubStat: string; satellites: [SolSatelliteCrm, SolSatelliteCrm, SolSatelliteCrm] }[] = [
  {
    hubFrom: '#6366f1', hubTo: '#6d28d9', hubStat: 'Instant Routing',
    satellites: [
      { label: 'All Channels', glyph: 'inbox', color: '#2563eb' },
      { label: 'Auto-Assign', glyph: 'assign', color: '#7c3aed' },
      { label: 'Status Tracking', glyph: 'status', color: '#059669' },
    ],
  },
  {
    hubFrom: '#3b82f6', hubTo: '#4338ca', hubStat: 'Unified History',
    satellites: [
      { label: 'Full Profiles', glyph: 'profile', color: '#2563eb' },
      { label: 'Comm. History', glyph: 'history', color: '#16a34a' },
      { label: 'Segmentation', glyph: 'tag', color: '#d97706' },
    ],
  },
  {
    hubFrom: '#8b5cf6', hubTo: '#7e22ce', hubStat: 'Deal Visibility',
    satellites: [
      { label: 'Drag & Drop', glyph: 'drag', color: '#2563eb' },
      { label: 'Deal Value', glyph: 'value', color: '#059669' },
      { label: 'Stale Alerts', glyph: 'alert', color: '#d97706' },
    ],
  },
  {
    hubFrom: '#f59e0b', hubTo: '#ea580c', hubStat: 'Stay On Track',
    satellites: [
      { label: 'Scheduled Tasks', glyph: 'calendar', color: '#2563eb' },
      { label: 'Auto Reminders', glyph: 'alert', color: '#7c3aed' },
      { label: 'Team Assign', glyph: 'team', color: '#059669' },
    ],
  },
  {
    hubFrom: '#0ea5e9', hubTo: '#1d4ed8', hubStat: 'Full Context',
    satellites: [
      { label: 'Auto-Logged', glyph: 'log', color: '#2563eb' },
      { label: 'Unified Record', glyph: 'record', color: '#7c3aed' },
      { label: 'Instant Context', glyph: 'chat', color: '#16a34a' },
    ],
  },
  {
    hubFrom: '#10b981', hubTo: '#0f766e', hubStat: 'Smarter Decisions',
    satellites: [
      { label: 'Live Dashboards', glyph: 'dashboard', color: '#2563eb' },
      { label: 'Team Reports', glyph: 'report', color: '#7c3aed' },
      { label: 'Lead Sources', glyph: 'funnel', color: '#d97706' },
    ],
  },
]

const SOL_DIAGRAM_CSS_CRM = `
  .solcrm-n1,.solcrm-n2,.solcrm-n3,.solcrm-hub{will-change:transform}
  .solcrm-n1{animation:solcrm-float 4.2s ease-in-out infinite 0s}
  .solcrm-n2{animation:solcrm-float 4.5s ease-in-out infinite .5s}
  .solcrm-n3{animation:solcrm-float 4.4s ease-in-out infinite 1s}
  @keyframes solcrm-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .solcrm-hub{animation:solcrm-hub-float 5s ease-in-out infinite}
  @keyframes solcrm-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .solcrm-ln{stroke-dasharray:4 6;animation:solcrm-march 1.6s linear infinite}
  @keyframes solcrm-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .solcrm-n1,.solcrm-n2,.solcrm-n3,.solcrm-hub{animation:none;will-change:auto}
    .solcrm-ln{animation:none;stroke-dasharray:none}
  }
`

const SOL_NODE_POS_CRM = [
  { x: 130, y: 29 },   // top
  { x: 217, y: 179 },  // lower-right
  { x: 43, y: 179 },   // lower-left
] as const

const SOL_CONNECTORS_CRM = [
  'M 180,153 L 180,66',
  'M 215,193 Q 230,205 243,219',
  'M 145,193 Q 130,205 117,219',
]

function SolutionPanel({ item, index }: { item: SolutionItem; index: number }) {
  const diagram = SOLUTION_DIAGRAMS_CRM[index % SOLUTION_DIAGRAMS_CRM.length]!
  const uid = `solcrm${index}`

  return (
    <figure
      role="img"
      aria-label={`${item.title} diagram: ${item.title} connected to ${diagram.satellites.map((s) => s.label).join(', ')}, highlighting ${item.stat.value} — ${item.stat.label}`}
      className="flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 lg:min-h-[340px]"
    >
      <svg viewBox="0 0 360 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[340px]" aria-hidden="true">
        <defs>
          <style>{SOL_DIAGRAM_CSS_CRM}</style>
          <linearGradient id={`${uid}-hub-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={diagram.hubFrom} />
            <stop offset="100%" stopColor={diagram.hubTo} />
          </linearGradient>
          <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id={`${uid}-hub-shadow`} x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor={diagram.hubFrom} floodOpacity="0.28" />
          </filter>
        </defs>

        <ellipse cx="180" cy="175" rx="85" ry="85" fill={diagram.hubFrom} opacity="0.06" />

        {SOL_CONNECTORS_CRM.map((d, i) => (
          <path key={d} d={d} stroke={diagram.satellites[i]!.color} strokeOpacity="0.5" strokeWidth="1.4" className="solcrm-ln" />
        ))}

        {diagram.satellites.map((sat, i) => {
          const pos = SOL_NODE_POS_CRM[i]!
          return (
            <g key={sat.label} className={`solcrm-n${i + 1}`}>
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="white" fillOpacity="0.96" filter={`url(#${uid}-shadow)`} />
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="none" stroke={sat.color} strokeOpacity="0.15" strokeWidth="1.1" />
              <rect x={pos.x} y={pos.y + 6} width="2.5" height="30" rx="1.25" fill={sat.color} />
              <circle cx={pos.x + 20} cy={pos.y + 21} r="9.5" fill={sat.color} fillOpacity="0.12" />
              <g transform={`translate(${pos.x + 20}, ${pos.y + 21})`} style={{ color: sat.color }}>
                {SOL_GLYPHS_CRM[sat.glyph]}
              </g>
              <text x={pos.x + 38} y={pos.y + 24} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="600">
                {sat.label}
              </text>
            </g>
          )
        })}

        <g className="solcrm-hub">
          <rect x="130" y="153" width="100" height="44" rx="13" fill={`url(#${uid}-hub-grad)`} filter={`url(#${uid}-hub-shadow)`} />
          <rect x="130" y="153" width="100" height="44" rx="13" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <text x="180" y="171" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="700">
            {item.stat.value}
          </text>
          <text x="180" y="184" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontFamily="Inter, system-ui, sans-serif" fontSize="7">
            {diagram.hubStat}
          </text>
        </g>
      </svg>
    </figure>
  )
}

function SolutionBlock({ item, index }: { item: SolutionItem; index: number }) {
  const isTextLeft = index % 2 === 0
  const { Icon } = item
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={isTextLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100 [will-change:transform]"
          aria-hidden="true"
        >
          <Icon className="h-6 w-6 text-indigo-600" />
        </div>
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900">{item.title}</h3>
        <p className="mb-7 max-w-[48ch] text-base leading-[1.8] text-slate-600">
          {item.description}
        </p>
        <ul className="space-y-3">
          {item.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm text-slate-600">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 ring-1 ring-indigo-100">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={isTextLeft ? 'lg:order-2' : 'lg:order-1'}>
        <SolutionPanel item={item} index={index} />
      </div>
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
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_20px_48px_rgba(99,102,241,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-indigo-50 ring-1 ring-indigo-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-indigo-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {useCase.title}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{useCase.description}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-3 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
          Workflow Stages
        </p>
        <ol className="flex flex-wrap items-center gap-y-2" aria-label={`Workflow stages for ${useCase.title}`}>
          {useCase.pipeline.map((stage, i) => (
            <li key={stage} className="flex items-center gap-1">
              <div className="flex items-center gap-1.5">
                <span
                  className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-100">
                  {stage}
                </span>
              </div>
              {i < useCase.pipeline.length - 1 && (
                <svg
                  className="mx-1 h-3 w-3 shrink-0 text-indigo-300"
                  fill="none"
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                >
                  <path
                    d="M2 6h8M7 3l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/* ─── Feature card ───────────────────────────────────────────────────────── */

function FeatureCard({ feature }: { feature: Feature }) {
  const { Icon } = feature
  return (
    <div
      className={[
        'group flex items-start gap-4 rounded-2xl border border-slate-100/80 bg-white p-5',
        'shadow-[0_1px_4px_rgba(0,0,0,0.04)]',
        'transition-[border-color,box-shadow] duration-200',
        'hover:border-indigo-100 hover:shadow-[0_8px_24px_rgba(99,102,241,0.07)]',
      ].join(' ')}
    >
      <div
        className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 ring-1 ring-indigo-100 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <Icon className="h-4.5 w-4.5 h-[18px] w-[18px] text-indigo-600" />
      </div>
      <div>
        <h3 className="mb-1 text-sm font-semibold leading-snug text-slate-900">{feature.title}</h3>
        <p className="text-xs leading-relaxed text-slate-500">{feature.description}</p>
      </div>
    </div>
  )
}

/* ─── Step card ──────────────────────────────────────────────────────────── */

function StepCard({ step, isLast }: { step: Step; isLast: boolean }) {
  const { Icon } = step
  return (
    <li
      className={[
        'relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center',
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
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-md ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100/80',
          'bg-gradient-to-b from-white to-slate-50/40 p-7',
          'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
          'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(99,102,241,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-indigo-50 ring-1 ring-indigo-100',
            'transition-transform duration-200 ease-out group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-indigo-600" />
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

/* ─── Sections ───────────────────────────────────────────────────────────── */

function CrmHeroSection() {
  return (
    <section
      aria-labelledby="crm-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      {/* Background gradients */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-violet-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Copy */}
          <div className="py-20 lg:py-28">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
              <Users className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
                CRM Solution
              </span>
            </div>

            <h1
              id="crm-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              CRM Solutions That Help You Convert More Leads into Customers
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Organize customer data, manage your sales pipeline, automate follow-ups, and close
              more deals with a modern CRM solution designed for growing businesses.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="#crm-solutions" className={btnSecondary}>
                Explore Features
              </Link>
            </div>

            {/* Trust points */}
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: 'Organized', label: 'Every deal, one pipeline' },
                { value: 'Unified', label: 'Leads centralised' },
                { value: 'Data-Driven', label: 'Real-time revenue insights' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-indigo-600">{s.value}</p>
                  <p className="text-sm text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard visualization */}
          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-16">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}

function CrmWhatIsSection() {
  return (
    <section
      id="crm-what-is"
      aria-labelledby="crm-what-is-heading"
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
              id="crm-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What is CRM?
            </h2>
            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.8]">
                A CRM — Customer Relationship Management — is a system that helps your business keep
                track of every customer, every conversation, and every sales opportunity in one
                organised place.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                Instead of chasing leads in spreadsheets and losing track of follow-ups, your entire
                sales team gets a clear, shared view of every deal, every customer, and what needs
                to happen next. Tekmorise CRM helps you capture more leads, follow up faster, and
                close deals consistently — without complexity.
              </p>
            </div>
          </div>

          <div className="self-stretch">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="mb-4 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
                Integrates with
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { label: 'Workflow Automation', href: '/workflow-automation', color: 'text-blue-700', bg: 'bg-blue-50', ring: 'ring-blue-100' },
                  { label: 'AI Solutions', href: '/ai-solutions', color: 'text-violet-700', bg: 'bg-violet-50', ring: 'ring-violet-100' },
                  { label: 'WhatsApp Business API', href: '/whatsapp-business-api', color: 'text-emerald-700', bg: 'bg-emerald-50', ring: 'ring-emerald-100' },
                  { label: 'Cloud Telephony', href: '/cloud-telephony', color: 'text-amber-700', bg: 'bg-amber-50', ring: 'ring-amber-100' },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={[
                      'group flex items-center gap-2.5 rounded-xl ring-1 p-3.5',
                      item.bg, item.ring,
                      'transition-all duration-200 hover:shadow-md',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
                    ].join(' ')}
                  >
                    <span className={`flex-1 text-[13px] font-semibold leading-tight ${item.color}`}>
                      {item.label}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 ${item.color}`}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-500">
                Tekmorise CRM works alongside your communication and automation tools so your team has everything in one place.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CrmBenefitsSection() {
  return (
    <section
      aria-labelledby="crm-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Business Benefits"
          headingId="crm-benefits-heading"
          heading="Why Businesses Choose Tekmorise CRM"
          description="A CRM that your team actually uses is the one that drives results. Tekmorise CRM is simple enough for daily use and powerful enough to grow with your business."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CRM_BENEFITS.map((card, i) => (
            <BenefitCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CrmSolutionsSection() {
  return (
    <section
      id="crm-solutions"
      aria-labelledby="crm-solutions-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="CRM Solutions"
          headingId="crm-solutions-heading"
          heading="CRM Solutions We Offer"
          description="From capturing leads to reporting on revenue, Tekmorise CRM covers every step of your customer relationship and sales management process."
        />
        <div className="space-y-20 lg:space-y-28">
          {CRM_SOLUTIONS.map((item, i) => (
            <SolutionBlock key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CrmUseCasesSection() {
  return (
    <section
      aria-labelledby="crm-use-cases-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Real Business Use Cases"
          headingId="crm-use-cases-heading"
          heading="CRM Built for How Your Business Works"
          description="Every business manages customers differently. Tekmorise CRM adapts to your sales process — whether you run a small sales team or a large contact centre."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CRM_USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.title} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CrmFeaturesSection() {
  return (
    <section
      aria-labelledby="crm-features-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="CRM Features"
          headingId="crm-features-heading"
          heading="Everything Your Sales Team Needs"
          description="A complete set of tools to manage leads, contacts, pipelines, follow-ups, and reporting — in one straightforward CRM platform."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CRM_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CrmHowWeImplementSection() {
  return (
    <section
      aria-labelledby="crm-implement-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Implement CRM"
          headingId="crm-implement-heading"
          heading="From Requirement to Go Live in Weeks"
          description="We manage your entire CRM implementation so your team can focus on selling, not on setup. From discovery to training, we handle it all."
        />
        <div className="relative">
          {/* Desktop horizontal timeline connector — spans center of first to last step number */}
          <div
            aria-hidden="true"
            className="absolute hidden h-0.5 bg-gradient-to-r from-transparent via-indigo-200 to-transparent lg:block"
            style={{ top: '1.5rem', left: '12.5%', right: '12.5%' }}
          />
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-5">
            {CRM_STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} isLast={i === CRM_STEPS.length - 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function CrmCtaSection() {
  return (
    <GradientCta
      headingId="crm-cta-heading"
      eyebrow="CRM"
      heading="Ready to Close More Deals?"
      description="Empower your sales team with a CRM that tracks every lead, automates follow-ups, and keeps your pipeline moving — designed for growing businesses that need results."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'Learn More', href: '#crm-what-is' }}
      footnote={
        <>
          Quick implementation. Easy onboarding. Dedicated support for growing businesses.
          <br />
          <Link href="/solutions/real-estate" className="font-medium text-white underline-offset-2 hover:underline">
            CRM for Real Estate Businesses &rarr;
          </Link>
        </>
      }
    />
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function CrmPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'CRM', url: CRM_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'CRM',
          description: CRM_SEO.description,
          url: CRM_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'CRM' }]} />
        <CrmHeroSection />
        <RevealSection>
          <CrmWhatIsSection />
        </RevealSection>
        <RevealSection>
          <CrmBenefitsSection />
        </RevealSection>
        <RevealSection>
          <CrmSolutionsSection />
        </RevealSection>
        <RevealSection>
          <CrmUseCasesSection />
        </RevealSection>
        <RevealSection>
          <CrmFeaturesSection />
        </RevealSection>
        <RevealSection>
          <CrmHowWeImplementSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={['workflow-automation', 'ai-solutions', 'whatsapp-business-api', 'cloud-telephony']} />
        </RevealSection>
        <CrmCtaSection />
      </main>
    </>
  )
}
