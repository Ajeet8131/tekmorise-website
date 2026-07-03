import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Phone,
  PhoneMissed,
  Headphones,
  Users,
  BarChart3,
  GitBranch,
  Globe,
  Mic,
  Activity,
  Shield,
  Zap,
  TrendingUp,
  Calendar,
  ChevronRight,
  Lightbulb,
  Rocket,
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

const CLOUD_TELEPHONY_SEO = {
  title: 'Cloud Telephony Solutions — Modern Business Communication',
  description:
    'Manage every business call with intelligent cloud telephony. IVR routing, virtual numbers, call recording, and real-time analytics designed for sales, support, and business growth.',
  canonical: '/cloud-telephony',
}

export const metadata: Metadata = constructMetadata(CLOUD_TELEPHONY_SEO)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Card = { Icon: LucideIcon; title: string; description: string }
type FlowStep = string
type UseCase = { Icon: LucideIcon; title: string; description: string; flow: FlowStep[] }
type SolutionItem = {
  Icon: LucideIcon
  title: string
  tagline: string
  description: string
  points: string[]
  panelColor: string
  stat: { value: string; label: string }
}
type Step = { Icon: LucideIcon; number: number; title: string; description: string }

/* ─── Data ───────────────────────────────────────────────────────────────── */

const CT_BENEFITS: Card[] = [
  {
    Icon: Phone,
    title: 'Never Miss Customer Calls',
    description:
      'Every inbound call is automatically queued, logged, and tracked with missed call alerts — so your team never loses a business opportunity.',
  },
  {
    Icon: GitBranch,
    title: 'Smart IVR Call Routing',
    description:
      'Route every caller to the right team, agent, or department instantly with multi-level IVR menus — reducing wait times and improving resolution.',
  },
  {
    Icon: Users,
    title: 'Better Team Collaboration',
    description:
      'Connect your entire team on a single cloud phone system with call transfer, conferencing, and shared call logs across every location.',
  },
  {
    Icon: Mic,
    title: 'Call Recording & Monitoring',
    description:
      'Automatically record every business call for compliance, quality assurance, dispute resolution, and agent training to improve customer service.',
  },
  {
    Icon: Globe,
    title: 'Work From Anywhere',
    description:
      'Your team can take and make business calls from any device, any location, using your single professional business number — full flexibility.',
  },
  {
    Icon: BarChart3,
    title: 'Business Call Analytics',
    description:
      'Monitor call volumes, peak hours, agent performance, and response times with real-time dashboards and detailed call reports.',
  },
]

const CT_SOLUTIONS: SolutionItem[] = [
  {
    Icon: Phone,
    title: 'Virtual Number',
    tagline: 'One professional number. Every city.',
    description:
      'Get a dedicated virtual business number for any city, state, or country without a physical office. Route inbound calls to your team anywhere in the world — while customers always see your professional local or toll-free number.',
    points: [
      'Local, toll-free & mobile numbers available',
      'Works with any device or location',
      'One number across your entire team',
    ],
    panelColor: 'bg-gradient-to-br from-blue-500 to-indigo-700',
    stat: { value: 'Nationwide', label: 'wide number coverage across cities' },
  },
  {
    Icon: GitBranch,
    title: 'Multi-Level IVR',
    tagline: 'Guide every caller. No confusion.',
    description:
      'Design a professional multi-level IVR phone menu that greets callers, presents the right options, and routes them to the correct team instantly — day or night. Reduce agent workload and improve caller experience with intelligent self-service flows.',
    points: [
      'Professional custom caller greeting',
      'Multi-level menu configuration',
      '24/7 automatic call handling',
    ],
    panelColor: 'bg-gradient-to-br from-violet-500 to-purple-700',
    stat: { value: 'Smart IVR', label: 'self-service call routing' },
  },
  {
    Icon: Activity,
    title: 'Intelligent Call Routing',
    tagline: 'Right caller. Right agent. Every time.',
    description:
      'Automatically route every inbound call based on time of day, caller location, agent skill set, or team availability — ensuring the most qualified agent handles every conversation. Overflow rules and fallback routing prevent missed calls during peak hours.',
    points: [
      'Time-based & skill-based routing rules',
      'Overflow & fallback configuration',
      'Priority routing for VIP callers',
    ],
    panelColor: 'bg-gradient-to-br from-emerald-500 to-green-700',
    stat: { value: 'Auto-Routed', label: 'to the right agent every time' },
  },
  {
    Icon: Zap,
    title: 'Click-to-Call',
    tagline: 'One click. Instant connection.',
    description:
      'Let website visitors, app users, and leads call your business instantly with a single click — no manual dialling, no copy-pasting numbers. Embed a click-to-call button on your website, landing pages, or CRM and increase inbound call conversions.',
    points: [
      'Website & landing page integration',
      'CRM and app embeds supported',
      'Real-time call tracking per source',
    ],
    panelColor: 'bg-gradient-to-br from-amber-400 to-orange-600',
    stat: { value: 'One-Click', label: 'instant call connection' },
  },
  {
    Icon: PhoneMissed,
    title: 'Missed Call Services',
    tagline: 'Every missed call. A new opportunity.',
    description:
      'Turn every missed call into a business lead with automated missed call alerts, instant callback triggers, and missed-call-to-WhatsApp campaign workflows. Never lose a potential customer because no agent was available at the right moment.',
    points: [
      'Instant missed call alerts for your team',
      'Auto callback trigger on missed calls',
      'Missed call to WhatsApp campaigns',
    ],
    panelColor: 'bg-gradient-to-br from-rose-500 to-pink-700',
    stat: { value: 'Auto-Alerts', label: 'missed call recovery' },
  },
  {
    Icon: Mic,
    title: 'Call Recording & Analytics',
    tagline: 'Every conversation. Every insight.',
    description:
      'Automatically record every business call with cloud storage and instant playback. Use call analytics to measure agent performance, identify training opportunities, track peak hours, and make data-driven decisions to improve customer experience.',
    points: [
      'Every call recorded automatically',
      'Cloud-stored with easy playback',
      'Performance analytics & coaching reports',
    ],
    panelColor: 'bg-gradient-to-br from-teal-500 to-cyan-700',
    stat: { value: 'Every Call', label: 'recorded and analyzed automatically' },
  },
]

const CT_USE_CASES: UseCase[] = [
  {
    Icon: Headphones,
    title: 'Customer Support',
    description:
      'Handle inbound support calls with intelligent IVR menus that route customers to the right agent — reducing wait times and improving first-call resolution.',
    flow: ['Inbound Call', 'IVR Menu', 'Support Agent'],
  },
  {
    Icon: TrendingUp,
    title: 'Sales Call Management',
    description:
      'Manage your entire sales team\'s inbound and outbound calls with smart routing, call queuing, and detailed call records that help close more deals.',
    flow: ['Sales Enquiry', 'Smart Queue', 'Sales Rep'],
  },
  {
    Icon: Users,
    title: 'Lead Qualification',
    description:
      'Qualify inbound leads automatically with IVR-based screening — and route only the highest-intent prospects directly to your senior sales team.',
    flow: ['Enquiry Call', 'IVR Screen', 'Senior Rep'],
  },
  {
    Icon: PhoneMissed,
    title: 'Missed Call Campaigns',
    description:
      'Capture missed call leads automatically and trigger instant WhatsApp or SMS follow-ups — converting missed calls into qualified business opportunities.',
    flow: ['Missed Call', 'Auto Alert', 'Follow-up'],
  },
  {
    Icon: Calendar,
    title: 'Appointment Confirmation',
    description:
      'Send automated outbound confirmation calls for appointments, reservations, and bookings — reducing no-shows and keeping your schedule consistently full.',
    flow: ['Outbound Call', 'IVR Confirm', 'Confirmed'],
  },
  {
    Icon: Globe,
    title: 'Multi-Branch Communication',
    description:
      'Connect all your branches and field teams under a single virtual number with department-level routing — making multi-location communication seamless.',
    flow: ['Main Number', 'IVR Branch', 'Department'],
  },
]

const CT_FEATURES: Card[] = [
  {
    Icon: Phone,
    title: 'Virtual Numbers',
    description:
      'Create a professional business identity without revealing personal numbers — local, mobile, or toll-free.',
  },
  {
    Icon: GitBranch,
    title: 'IVR System',
    description:
      'Automatically direct callers to the right department without any manual intervention, day or night.',
  },
  {
    Icon: Activity,
    title: 'Call Routing',
    description:
      'Route every call intelligently based on time, team availability, and agent skills to maximise resolution.',
  },
  {
    Icon: Mic,
    title: 'Call Recording',
    description:
      'Review every conversation to improve customer service quality and accelerate team performance.',
  },
  {
    Icon: Zap,
    title: 'Click-to-Call',
    description:
      'Let website visitors connect with your sales team instantly with one click — no manual dialling.',
  },
  {
    Icon: Shield,
    title: 'Live Call Monitoring',
    description:
      'Supervisors monitor and support agents in real time to maintain consistent service quality.',
  },
  {
    Icon: BarChart3,
    title: 'Call Analytics',
    description:
      'Track call performance with actionable business insights, detailed reports, and real-time dashboards.',
  },
  {
    Icon: Users,
    title: 'Multi-Agent Dashboard',
    description:
      'Manage business calls efficiently across multiple team members from a single unified view.',
  },
]

const CT_STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Requirement Discussion',
    description:
      'We start with a consultation to understand your call volumes, team structure, IVR requirements, and business communication goals.',
  },
  {
    Icon: Phone,
    number: 2,
    title: 'Number Provisioning',
    description:
      'We procure and activate your virtual business numbers — local, toll-free, or IVR numbers — configured and ready within 24 hours.',
  },
  {
    Icon: GitBranch,
    number: 3,
    title: 'IVR & Call Flow Configuration',
    description:
      'We design and build your IVR menus, call routing flows, and agent queues — fully tested and optimised before go-live.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Go Live & Ongoing Support',
    description:
      'We launch your cloud telephony system, monitor call quality from day one, and provide continuous optimisation and support.',
  },
]

/* ─── Flow chip styles ───────────────────────────────────────────────────── */

const CT_FLOW_STYLES = [
  { chip: 'bg-blue-50 text-blue-700 ring-1 ring-blue-100', dot: 'bg-blue-500' },
  { chip: 'bg-violet-50 text-violet-700 ring-1 ring-violet-100', dot: 'bg-violet-500' },
  { chip: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100', dot: 'bg-emerald-500' },
  { chip: 'bg-amber-50 text-amber-700 ring-1 ring-amber-100', dot: 'bg-amber-500' },
] as const

/* ─── Button styles ──────────────────────────────────────────────────────── */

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

/* ─── Hero Illustration — "Cloud Telephony Platform" Ecosystem Diagram ─────
 *
 * Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("Cloud Telephony
 * Platform") connected to 6 satellites (Customer, IVR, Agent Dashboard,
 * CRM, AI Voice Assistant, Analytics). The brief's 8-step call journey
 * (incoming call → IVR → routing → agent → CRM → AI assist → analytics →
 * satisfaction) is told implicitly via 3 stat widgets — reusing this page's
 * own already-established figures (47 live calls, 312 calls today, 3.2 min
 * handle time) for continuity rather than inventing new numbers.
 */

const CT_DIAGRAM_CSS = `
  .ct-n1,.ct-n2,.ct-n3,.ct-n4,.ct-n5,.ct-n6,.ct-hub,.ct-w1,.ct-w2,.ct-w3,.ct-ring{will-change:transform}
  .ct-n1{animation:ct-float 4.2s ease-in-out infinite 0s}
  .ct-n2{animation:ct-float 4.5s ease-in-out infinite .5s}
  .ct-n3{animation:ct-float 4.7s ease-in-out infinite 1s}
  .ct-n4{animation:ct-float 4.1s ease-in-out infinite 1.5s}
  .ct-n5{animation:ct-float 4.6s ease-in-out infinite 2s}
  .ct-n6{animation:ct-float 4.3s ease-in-out infinite 2.5s}
  @keyframes ct-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .ct-hub{animation:ct-hub-float 5.2s ease-in-out infinite}
  @keyframes ct-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .ct-w1{animation:ct-float 4.4s ease-in-out infinite 0s}
  .ct-w2{animation:ct-float 4.6s ease-in-out infinite .7s}
  .ct-w3{animation:ct-float 4.8s ease-in-out infinite 1.4s}
  .ct-ring{transform-origin:240px 280px;animation:ct-ring-spin 20s linear infinite}
  @keyframes ct-ring-spin{to{transform:rotate(360deg)}}
  .ct-ln{stroke-dasharray:5 7;animation:ct-march 1.7s linear infinite}
  @keyframes ct-march{to{stroke-dashoffset:-16}}
  .ct-glow{animation:ct-glow-pulse 3.2s ease-in-out infinite}
  @keyframes ct-glow-pulse{0%,100%{opacity:0.18}50%{opacity:0.46}}
  .ct-live{animation:ct-live-blink 2s ease-in-out infinite}
  @keyframes ct-live-blink{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:1;transform:scale(1.2)}}
  .ct-wave1,.ct-wave2,.ct-wave3{transform-origin:center;animation:ct-wave 1.2s ease-in-out infinite}
  .ct-wave2{animation-delay:.15s}
  .ct-wave3{animation-delay:.3s}
  @keyframes ct-wave{0%,100%{transform:scaleY(0.4)}50%{transform:scaleY(1)}}
  .ct-p1{offset-path:path('M 240,251 L 240,125');animation:ct-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .ct-p2{offset-path:path('M 300,255 Q 330,220 337,190');animation:ct-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .42s}
  .ct-p3{offset-path:path('M 300,305 Q 330,340 337,370');animation:ct-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .84s}
  .ct-p4{offset-path:path('M 240,309 L 240,435');animation:ct-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.26s}
  .ct-p5{offset-path:path('M 180,305 Q 150,340 143,370');animation:ct-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.68s}
  .ct-p6{offset-path:path('M 180,255 Q 150,220 143,190');animation:ct-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 2.1s}
  @keyframes ct-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media(prefers-reduced-motion:reduce){
    .ct-n1,.ct-n2,.ct-n3,.ct-n4,.ct-n5,.ct-n6,.ct-hub,.ct-w1,.ct-w2,.ct-w3,.ct-ring,.ct-live{animation:none;will-change:auto}
    .ct-ln{animation:none;stroke-dasharray:none}
    .ct-glow{animation:none;opacity:0.24}
    .ct-wave1,.ct-wave2,.ct-wave3{animation:none;transform:scaleY(0.7)}
    .ct-p1,.ct-p2,.ct-p3,.ct-p4,.ct-p5,.ct-p6{display:none}
  }
`

type CtNode = {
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

function CtSatelliteNode({ node }: { node: CtNode }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 22
  const iconCy = y + 25
  return (
    <g className={node.className}>
      <rect x={x} y={y} width="118" height="50" rx="12" fill="white" fillOpacity="0.95" filter="url(#ct-node-shadow)" />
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

function LiveCallBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#ct-widget-shadow)" />
      <circle r="9" fill="none" stroke="#16a34a" strokeOpacity="0.2" strokeWidth="1" />
      <circle r="3.2" fill="#16a34a" className="ct-live" />
    </g>
  )
}

function WaveformBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#ct-widget-shadow)" />
      <circle r="9" fill="none" stroke="#d97706" strokeOpacity="0.2" strokeWidth="1" />
      <g fill="#d97706">
        <rect x="-3.5" y="-1.5" width="1.6" height="3" rx="0.8" className="ct-wave1" />
        <rect x="-0.8" y="-3" width="1.6" height="6" rx="0.8" className="ct-wave2" />
        <rect x="1.9" y="-2" width="1.6" height="4" rx="0.8" className="ct-wave3" />
      </g>
    </g>
  )
}

function CloudBadgeCt({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#ct-widget-shadow)" />
      <circle r="9" fill="none" stroke="#2563eb" strokeOpacity="0.2" strokeWidth="1" />
      <g fill="#2563eb">
        <circle cx="-2" cy="0.5" r="2" />
        <circle cx="1" cy="-0.8" r="2.4" />
        <circle cx="3" cy="0.5" r="1.8" />
        <rect x="-4" y="0.5" width="9" height="2.2" rx="1.1" />
      </g>
    </g>
  )
}

/* ─── Node glyphs — simple line-art, currentColor so one glyph serves every accent ─ */

const CustomerGlyphCt = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="0" cy="-2.6" r="2.3" />
    <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
  </g>
)

const IvrGlyphCt = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="0" cy="-4" r="1.6" fill="currentColor" strokeWidth="0" />
    <line x1="0" y1="-2.6" x2="0" y2="0" />
    <line x1="0" y1="0" x2="-3.4" y2="3.5" />
    <line x1="0" y1="0" x2="3.4" y2="3.5" />
    <circle cx="-3.4" cy="4.6" r="1.2" fill="currentColor" strokeWidth="0" />
    <circle cx="3.4" cy="4.6" r="1.2" fill="currentColor" strokeWidth="0" />
  </g>
)

const AgentGlyphCt = (
  <g fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M -4,0 Q -4,-5.2 0,-5.2 Q 4,-5.2 4,0" strokeLinecap="round" />
    <rect x="-5" y="0" width="2.8" height="4.4" rx="1.3" fill="currentColor" strokeWidth="0" />
    <rect x="2.2" y="0" width="2.8" height="4.4" rx="1.3" fill="currentColor" strokeWidth="0" />
  </g>
)

const CrmGlyphCt = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <ellipse cx="0" cy="-3" rx="4.2" ry="1.6" />
    <path d="M -4.2,-3 L -4.2,3 A 4.2,1.6 0 0 0 4.2,3 L 4.2,-3" />
    <path d="M -4.2,0 A 4.2,1.6 0 0 0 4.2,0" />
  </g>
)

const AiVoiceGlyphCt = (
  <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <rect x="-2" y="-5.5" width="4" height="7" rx="2" fill="currentColor" strokeWidth="0" />
    <path d="M -4.3,-1.5 Q -4.3,3.5 0,3.5 Q 4.3,3.5 4.3,-1.5" />
    <line x1="0" y1="3.5" x2="0" y2="5.8" />
  </g>
)

const AnalyticsGlyphCt = (
  <g fill="currentColor">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

/* ─── Satellite node definitions (hexagon around the hub, clockwise from top) ─ */

const CT_NODES: CtNode[] = [
  {
    className: 'ct-n1',
    x: 181, y: 75,
    title: 'Customer',
    subtitle: 'Incoming call',
    accent: '#2563eb',
    iconBg: '#dbeafe',
    glyph: CustomerGlyphCt,
    badge: <LiveCallBadge cx={289} cy={73} />,
  },
  {
    className: 'ct-n2',
    x: 337, y: 165,
    title: 'IVR',
    subtitle: 'Menu & routing',
    accent: '#7c3aed',
    iconBg: '#ede9fe',
    glyph: IvrGlyphCt,
  },
  {
    className: 'ct-n3',
    x: 337, y: 345,
    title: 'Agent Dashboard',
    subtitle: 'Live handling',
    accent: '#16a34a',
    iconBg: '#dcfce7',
    glyph: AgentGlyphCt,
  },
  {
    className: 'ct-n4',
    x: 181, y: 435,
    title: 'CRM',
    subtitle: 'Caller history',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: CrmGlyphCt,
  },
  {
    className: 'ct-n5',
    x: 25, y: 345,
    title: 'AI Voice Assistant',
    subtitle: 'Smart assistance',
    accent: '#d97706',
    iconBg: '#fef3c7',
    glyph: AiVoiceGlyphCt,
    badge: <WaveformBadge cx={17} cy={343} />,
  },
  {
    className: 'ct-n6',
    x: 25, y: 165,
    title: 'Analytics',
    subtitle: 'Call insights',
    accent: '#0d9488',
    iconBg: '#ccfbf1',
    glyph: AnalyticsGlyphCt,
  },
]

const CT_CONNECTORS = [
  'M 240,251 L 240,125',
  'M 300,255 Q 330,220 337,190',
  'M 300,305 Q 330,340 337,370',
  'M 240,309 L 240,435',
  'M 180,305 Q 150,340 143,370',
  'M 180,255 Q 150,220 143,190',
]

function CtStatWidget({
  className, x, y, w, accent, label, value, trend,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; trend: string
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="50" rx="11" fill="white" fillOpacity="0.97" filter="url(#ct-widget-shadow)" />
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

function CtHeroIllustration() {
  return (
    <figure
      role="img"
      aria-label="Cloud Telephony Platform ecosystem diagram: the platform at the center, connected to Customer, IVR, Agent Dashboard, CRM, AI Voice Assistant, and Analytics, with live stats for active calls, calls today, and average handle time"
      className="relative mx-auto w-full max-w-[480px] select-none"
    >
      <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{CT_DIAGRAM_CSS}</style>
          <linearGradient id="ct-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="ct-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="ct-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="ct-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#1e3a8a" floodOpacity="0.28" />
          </filter>
          <filter id="ct-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="ct-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="ct-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>

          <pattern id="ct-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="ct-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#93c5fd" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect width="480" height="560" fill="url(#ct-dt)" opacity="0.4" />
        <ellipse cx="240" cy="280" rx="135" ry="135" fill="#1d4ed8" className="ct-glow" filter="url(#ct-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="ct-ring" cx="240" cy="280" r="112" fill="none" stroke="#93c5fd" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="7 16" />

        {/* Connector spokes — colored per satellite, arrow points outward from the platform */}
        {CT_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={CT_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="ct-ln" markerEnd="url(#ct-arr)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered */}
        {CT_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`ct-p${i + 1}`} filter="url(#ct-dg)" />
        ))}

        {/* Satellite nodes */}
        {CT_NODES.map((node) => (
          <CtSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "Cloud Telephony Platform" */}
        <g className="ct-hub">
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#ct-hub-grad)" filter="url(#ct-hub-shadow)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#ct-hub-shine)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <rect x="180" y="264" width="12" height="16" rx="3" fill="none" stroke="white" strokeWidth="1.4" />
          <rect x="182" y="266" width="8" height="4" rx="1" fill="white" fillOpacity="0.3" />
          <circle cx="186" cy="278" r="1.6" fill="white" />
          <text x="253" y="277" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">
            Cloud Telephony
          </text>
          <text x="253" y="294" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="0.5">
            PLATFORM
          </text>
          <CloudBadgeCt cx={303} cy={259} />
        </g>

        {/* Floating stat widgets — reuses this page's own established call/handle-time stats */}
        <CtStatWidget className="ct-w1" x={2} y={4} w={104} accent="#16a34a" label="Live Calls" value="47" trend="Active" />
        <CtStatWidget className="ct-w2" x={374} y={4} w={104} accent="#0d9488" label="Calls Today" value="312" trend="Today" />
        <CtStatWidget className="ct-w3" x={150} y={503} w={180} accent="#2563eb" label="Avg Handle Time" value="3.2 min" trend="Optimal" />
      </svg>
    </figure>
  )
}

/* ─── Shared UI Components ───────────────────────────────────────────────── */

function SectionHeader({ eyebrow, heading, id }: { eyebrow: string; heading: string; id: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-600">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {heading}
      </h2>
    </div>
  )
}

function CtCard({ card }: { card: Card }) {
  const { Icon } = card
  return (
    <div className="group relative flex h-full flex-col gap-4 rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-slate-50/40 p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_20px_48px_rgba(59,130,246,0.09),0_6px_12px_rgba(0,0,0,0.05)]">
      <div
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" />
      </div>
      <div>
        <h3 className="mb-1.5 text-base font-semibold text-slate-900">{card.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-500 [min-height:3rem]">{card.description}</p>
      </div>
    </div>
  )
}

function CallFlowPreview({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
      {steps.map((step, i) => {
        const style = CT_FLOW_STYLES[Math.min(i, CT_FLOW_STYLES.length - 1)]!
        return (
          <Fragment key={step}>
            <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[0.6875rem] font-medium ${style.chip}`}>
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

function UseCaseCard({ uc }: { uc: UseCase }) {
  const { Icon } = uc
  return (
    <div className="group flex h-full flex-col gap-4 rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-slate-50/40 p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_20px_48px_rgba(59,130,246,0.09),0_6px_12px_rgba(0,0,0,0.05)]">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100 transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
        <Icon className="h-5 w-5 text-blue-600" />
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="mb-1.5 text-base font-semibold text-slate-900">{uc.title}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500">{uc.description}</p>
        <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5">
          <p className="mb-2 text-[0.625rem] font-semibold uppercase tracking-wider text-slate-500">Call Flow</p>
          <CallFlowPreview steps={uc.flow} />
        </div>
      </div>
    </div>
  )
}

// ─── Solution panel visuals — one simplified mini-diagram per solution ────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a supporting section illustration stays
// lighter than the hero — one hub, max 3 satellites, no corner widgets. Each
// satellite is drawn straight from that item's own `points` array, and the
// item's existing `stat` is kept as the hub's own display text, so no content
// from the original panel is lost — only the visual treatment changes.

const SOL_GLYPHS_CT = {
  phone: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-3.2" y="-6" width="6.4" height="12" rx="1.4" />
      <line x1="-3.2" y1="3.2" x2="3.2" y2="3.2" />
    </g>
  ),
  globe: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle r="5.2" />
      <ellipse rx="2.1" ry="5.2" />
      <line x1="-5.2" y1="0" x2="5.2" y2="0" />
    </g>
  ),
  team: CustomerGlyphCt,
  chat: (
    <path
      d="M -5,-3.5 h10 a2.5,2.5 0 0 1 2.5,2.5 v3.5 a2.5,2.5 0 0 1 -2.5,2.5 h-5.5 l-3,2.3 v-2.3 h-1.5 a2.5,2.5 0 0 1 -2.5,-2.5 v-3.5 a2.5,2.5 0 0 1 2.5,-2.5 z"
      fill="currentColor"
    />
  ),
  ivrBranch: IvrGlyphCt,
  headset: AgentGlyphCt,
  routing: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <line x1="-4.5" y1="-2.2" x2="3" y2="-2.2" />
      <polyline points="0.3,-4.5 3,-2.2 0.3,0.1" strokeLinejoin="round" />
      <line x1="-4.5" y1="2.6" x2="3" y2="2.6" />
      <polyline points="0.3,0.3 3,2.6 0.3,4.9" strokeLinejoin="round" />
    </g>
  ),
  refresh: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M -4,0 A 4,4 0 1 1 -2.6,2.9" />
      <polyline points="-4.3,-2.2 -4,0.3 -1.5,0" />
    </g>
  ),
  star: <polygon points="0,-5.5 1.5,-1.7 5.5,-1.7 2.2,1 3.4,5.5 0,3 -3.4,5.5 -2.2,1 -5.5,-1.7 -1.5,-1.7" fill="currentColor" />,
  browser: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-5.5" y="-4.5" width="11" height="9" rx="1.5" />
      <line x1="-5.5" y1="-1.8" x2="5.5" y2="-1.8" />
      <circle cx="-3.8" cy="-3.1" r="0.5" fill="currentColor" strokeWidth="0" />
    </g>
  ),
  crm: CrmGlyphCt,
  analytics: AnalyticsGlyphCt,
  bell: (
    <path
      d="M -2.4,1.4 C -2.4,-1.4 -1.4,-2.8 0,-2.8 C 1.4,-2.8 2.4,-1.4 2.4,1.4 L 3.1,2.5 L -3.1,2.5 Z M -0.8,3.2 C -0.8,3.7 -0.35,4 0,4 C 0.35,4 0.8,3.7 0.8,3.2"
      fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"
    />
  ),
  mic: AiVoiceGlyphCt,
  cloud: (
    <g fill="currentColor">
      <circle cx="-2" cy="0.5" r="2" />
      <circle cx="1" cy="-0.8" r="2.4" />
      <circle cx="3" cy="0.5" r="1.8" />
      <rect x="-4" y="0.5" width="9" height="2.2" rx="1.1" />
    </g>
  ),
} satisfies Record<string, React.ReactNode>

type SolSatelliteCt = { label: string; glyph: keyof typeof SOL_GLYPHS_CT; color: string }

// One entry per CT_SOLUTIONS item, in the same order — hub colors mirror each
// item's original panelColor gradient family for visual continuity. hubStat
// is a shortened caption echoing that item's own stat.label (some originals
// are too wide for a 100px hub at this scale).
const SOLUTION_DIAGRAMS_CT: { hubFrom: string; hubTo: string; hubStat: string; satellites: [SolSatelliteCt, SolSatelliteCt, SolSatelliteCt] }[] = [
  {
    hubFrom: '#3b82f6', hubTo: '#4338ca', hubStat: 'Number Coverage',
    satellites: [
      { label: 'Any Device', glyph: 'phone', color: '#2563eb' },
      { label: 'Any Location', glyph: 'globe', color: '#059669' },
      { label: 'Team Number', glyph: 'team', color: '#7c3aed' },
    ],
  },
  {
    hubFrom: '#8b5cf6', hubTo: '#7e22ce', hubStat: 'Self-Service Routing',
    satellites: [
      { label: 'Custom Greeting', glyph: 'chat', color: '#2563eb' },
      { label: 'Menu Levels', glyph: 'ivrBranch', color: '#059669' },
      { label: '24/7 Handling', glyph: 'headset', color: '#d97706' },
    ],
  },
  {
    hubFrom: '#10b981', hubTo: '#15803d', hubStat: 'Right Agent, Every Call',
    satellites: [
      { label: 'Skill Routing', glyph: 'routing', color: '#2563eb' },
      { label: 'Overflow Rules', glyph: 'refresh', color: '#7c3aed' },
      { label: 'VIP Priority', glyph: 'star', color: '#d97706' },
    ],
  },
  {
    hubFrom: '#fbbf24', hubTo: '#ea580c', hubStat: 'Instant Connect',
    satellites: [
      { label: 'Web Embed', glyph: 'browser', color: '#2563eb' },
      { label: 'CRM Embed', glyph: 'crm', color: '#7c3aed' },
      { label: 'Call Tracking', glyph: 'analytics', color: '#059669' },
    ],
  },
  {
    hubFrom: '#f43f5e', hubTo: '#be185d', hubStat: 'Never Miss a Lead',
    satellites: [
      { label: 'Instant Alerts', glyph: 'bell', color: '#2563eb' },
      { label: 'Auto Callback', glyph: 'refresh', color: '#059669' },
      { label: 'WA Follow-up', glyph: 'chat', color: '#16a34a' },
    ],
  },
  {
    hubFrom: '#14b8a6', hubTo: '#0e7490', hubStat: 'Recorded & Analyzed',
    satellites: [
      { label: 'Full Coverage', glyph: 'mic', color: '#2563eb' },
      { label: 'Cloud Playback', glyph: 'cloud', color: '#7c3aed' },
      { label: 'Coaching Reports', glyph: 'analytics', color: '#d97706' },
    ],
  },
]

const SOL_DIAGRAM_CSS_CT = `
  .solct-n1,.solct-n2,.solct-n3,.solct-hub{will-change:transform}
  .solct-n1{animation:solct-float 4.2s ease-in-out infinite 0s}
  .solct-n2{animation:solct-float 4.5s ease-in-out infinite .5s}
  .solct-n3{animation:solct-float 4.4s ease-in-out infinite 1s}
  @keyframes solct-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .solct-hub{animation:solct-hub-float 5s ease-in-out infinite}
  @keyframes solct-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .solct-ln{stroke-dasharray:4 6;animation:solct-march 1.6s linear infinite}
  @keyframes solct-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .solct-n1,.solct-n2,.solct-n3,.solct-hub{animation:none;will-change:auto}
    .solct-ln{animation:none;stroke-dasharray:none}
  }
`

const SOL_NODE_POS_CT = [
  { x: 130, y: 29 },   // top
  { x: 217, y: 179 },  // lower-right
  { x: 43, y: 179 },   // lower-left
] as const

const SOL_CONNECTORS_CT = [
  'M 180,153 L 180,66',
  'M 215,193 Q 230,205 243,219',
  'M 145,193 Q 130,205 117,219',
]

function SolutionPanel({ item, index }: { item: SolutionItem; index: number }) {
  const diagram = SOLUTION_DIAGRAMS_CT[index % SOLUTION_DIAGRAMS_CT.length]!
  const uid = `solct${index}`

  return (
    <figure
      role="img"
      aria-label={`${item.title} diagram: ${item.title} connected to ${diagram.satellites.map((s) => s.label).join(', ')}, highlighting ${item.stat.value} — ${item.stat.label}`}
      className="flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 lg:min-h-[340px]"
    >
      <svg viewBox="0 0 360 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[340px]" aria-hidden="true">
        <defs>
          <style>{SOL_DIAGRAM_CSS_CT}</style>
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

        {SOL_CONNECTORS_CT.map((d, i) => (
          <path key={d} d={d} stroke={diagram.satellites[i]!.color} strokeOpacity="0.5" strokeWidth="1.4" className="solct-ln" />
        ))}

        {diagram.satellites.map((sat, i) => {
          const pos = SOL_NODE_POS_CT[i]!
          return (
            <g key={sat.label} className={`solct-n${i + 1}`}>
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="white" fillOpacity="0.96" filter={`url(#${uid}-shadow)`} />
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="none" stroke={sat.color} strokeOpacity="0.15" strokeWidth="1.1" />
              <rect x={pos.x} y={pos.y + 6} width="2.5" height="30" rx="1.25" fill={sat.color} />
              <circle cx={pos.x + 20} cy={pos.y + 21} r="9.5" fill={sat.color} fillOpacity="0.12" />
              <g transform={`translate(${pos.x + 20}, ${pos.y + 21})`} style={{ color: sat.color }}>
                {SOL_GLYPHS_CT[sat.glyph]}
              </g>
              <text x={pos.x + 38} y={pos.y + 24} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="600">
                {sat.label}
              </text>
            </g>
          )
        })}

        <g className="solct-hub">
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
  const { Icon } = item
  const isEven = index % 2 === 0
  return (
    <div className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Text — natural order (first in DOM always, reordered via CSS on lg) */}
      <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100 transition-transform duration-200 group-hover:scale-105 [will-change:transform]"
          aria-hidden="true"
        >
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
        <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900">{item.title}</h3>
        <p className="mb-6 text-base leading-relaxed text-slate-500">{item.description}</p>
        <ul className="space-y-2.5">
          {item.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              </span>
              {pt}
            </li>
          ))}
        </ul>
      </div>
      {/* Panel */}
      <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
        <SolutionPanel item={item} index={index} />
      </div>
    </div>
  )
}

function StepCard({ step, isLast = false }: { step: Step; isLast?: boolean }) {
  const { Icon } = step
  return (
    <div className="group relative flex flex-col gap-5 rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-slate-50/40 p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_16px_40px_rgba(59,130,246,0.08),0_4px_8px_rgba(0,0,0,0.04)]">
      {/* Horizontal connector to next step (desktop only, hidden on last card) */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-[calc(1.5rem+2.5rem)] top-[3.25rem] hidden h-px -translate-y-1/2 bg-gradient-to-r from-blue-300 to-blue-100 lg:block"
          style={{ width: 'calc(100% - 2.5rem + 1.5rem)' }}
        />
      )}
      <div className="flex items-center gap-4">
        <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.35)]">
          {step.number}
        </span>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100 transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
          <Icon className="h-5 w-5 text-blue-600" />
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-base font-semibold text-slate-900">{step.title}</h3>
        <p className="text-sm leading-relaxed text-slate-500">{step.description}</p>
      </div>
    </div>
  )
}

// ─── "What Is" Visual — simplified concept diagram ────────────────────────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a "What Is X" split-layout section uses
// a simplified single-concept Ecosystem Diagram — one hub, max 3–4
// satellites, no corner widgets. Ties directly to the adjacent copy: a
// virtual number, an IVR menu, automatic call recording, and multi-location
// management.

const CT_WHATIS_CSS = `
  .ctwi-n1,.ctwi-n2,.ctwi-n3,.ctwi-n4,.ctwi-hub{will-change:transform}
  .ctwi-n1{animation:ctwi-float 4.3s ease-in-out infinite 0s}
  .ctwi-n2{animation:ctwi-float 4.6s ease-in-out infinite .5s}
  .ctwi-n3{animation:ctwi-float 4.4s ease-in-out infinite 1s}
  .ctwi-n4{animation:ctwi-float 4.7s ease-in-out infinite 1.5s}
  @keyframes ctwi-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .ctwi-hub{animation:ctwi-hub-float 5s ease-in-out infinite}
  @keyframes ctwi-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .ctwi-ln{stroke-dasharray:4 6;animation:ctwi-march 1.6s linear infinite}
  @keyframes ctwi-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .ctwi-n1,.ctwi-n2,.ctwi-n3,.ctwi-n4,.ctwi-hub{animation:none;will-change:auto}
    .ctwi-ln{animation:none;stroke-dasharray:none}
  }
`

function CtWhatIsVisual() {
  return (
    <figure
      role="img"
      aria-label="Simplified cloud telephony diagram: the cloud platform connected to Virtual Number, IVR Menu, Call Recording, and Multi-Location"
      className="flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6"
    >
      <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[380px]" aria-hidden="true">
        <defs>
          <style>{CT_WHATIS_CSS}</style>
          <linearGradient id="ctwi-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <filter id="ctwi-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id="ctwi-hub-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#1e3a8a" floodOpacity="0.25" />
          </filter>
        </defs>

        <ellipse cx="200" cy="170" rx="95" ry="95" fill="#eff6ff" opacity="0.7" />

        {/* Connectors */}
        <path d="M 200,147 L 200,67" stroke="#93c5fd" strokeWidth="1.5" strokeOpacity="0.6" className="ctwi-ln" />
        <path d="M 255,170 L 273,170" stroke="#93c5fd" strokeWidth="1.5" strokeOpacity="0.6" className="ctwi-ln" />
        <path d="M 200,193 L 200,273" stroke="#93c5fd" strokeWidth="1.5" strokeOpacity="0.6" className="ctwi-ln" />
        <path d="M 145,170 L 127,170" stroke="#93c5fd" strokeWidth="1.5" strokeOpacity="0.6" className="ctwi-ln" />

        {/* Node — Virtual Number (top) */}
        <g className="ctwi-n1">
          <rect x="148" y="23" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#ctwi-shadow)" />
          <rect x="148" y="23" width="104" height="44" rx="12" fill="none" stroke="#2563eb" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="30" width="3" height="30" rx="1.5" fill="#2563eb" />
          <circle cx="169" cy="45" r="10" fill="#dbeafe" />
          <rect x="164" y="39" width="10" height="13" rx="2.5" fill="none" stroke="#2563eb" strokeWidth="1.1" />
          <circle cx="169" cy="49.2" r="1" fill="#2563eb" />
          <text x="187" y="42" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Virtual Number</text>
          <text x="187" y="55" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Any city, one line</text>
        </g>

        {/* Node — IVR Menu (right) */}
        <g className="ctwi-n2">
          <rect x="273" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#ctwi-shadow)" />
          <rect x="273" y="148" width="104" height="44" rx="12" fill="none" stroke="#7c3aed" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="273" y="155" width="3" height="30" rx="1.5" fill="#7c3aed" />
          <circle cx="294" cy="170" r="10" fill="#ede9fe" />
          <circle cx="294" cy="165.5" r="1.8" fill="#7c3aed" />
          <line x1="294" y1="167.3" x2="294" y2="170" stroke="#7c3aed" strokeWidth="1.1" />
          <line x1="294" y1="170" x2="290.5" y2="173.5" stroke="#7c3aed" strokeWidth="1.1" />
          <line x1="294" y1="170" x2="297.5" y2="173.5" stroke="#7c3aed" strokeWidth="1.1" />
          <text x="312" y="167" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">IVR Menu</text>
          <text x="312" y="180" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Routes every caller</text>
        </g>

        {/* Node — Call Recording (bottom) */}
        <g className="ctwi-n3">
          <rect x="148" y="273" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#ctwi-shadow)" />
          <rect x="148" y="273" width="104" height="44" rx="12" fill="none" stroke="#d97706" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="280" width="3" height="30" rx="1.5" fill="#d97706" />
          <circle cx="169" cy="295" r="10" fill="#fef3c7" />
          <rect x="166.5" y="289.5" width="5" height="7" rx="2.5" fill="none" stroke="#d97706" strokeWidth="1.1" />
          <path d="M 163.5,295 Q 163.5,299.5 169,299.5 Q 174.5,299.5 174.5,295" fill="none" stroke="#d97706" strokeWidth="1" strokeLinecap="round" />
          <text x="187" y="292" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Call Recording</text>
          <text x="187" y="305" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Every conversation</text>
        </g>

        {/* Node — Multi-Location (left) */}
        <g className="ctwi-n4">
          <rect x="23" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#ctwi-shadow)" />
          <rect x="23" y="148" width="104" height="44" rx="12" fill="none" stroke="#0d9488" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="23" y="155" width="3" height="30" rx="1.5" fill="#0d9488" />
          <circle cx="44" cy="170" r="10" fill="#ccfbf1" />
          <g fill="none" stroke="#0d9488" strokeWidth="1.1">
            <circle cx="44" cy="170" r="5.2" />
            <ellipse cx="44" cy="170" rx="2.1" ry="5.2" />
            <line x1="38.8" y1="170" x2="49.2" y2="170" />
          </g>
          <text x="62" y="167" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Multi-Location</text>
          <text x="62" y="180" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">One dashboard</text>
        </g>

        {/* Hub — "Cloud Telephony" */}
        <g className="ctwi-hub">
          <rect x="145" y="147" width="110" height="46" rx="14" fill="url(#ctwi-hub-grad)" filter="url(#ctwi-hub-shadow)" />
          <rect x="145" y="147" width="110" height="46" rx="14" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
          <text x="200" y="167" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="700" letterSpacing="-0.1">
            Cloud
          </text>
          <text x="200" y="181" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" letterSpacing="0.4">
            TELEPHONY
          </text>
        </g>
      </svg>
    </figure>
  )
}

/* ─── Page Sections ──────────────────────────────────────────────────────── */

function CtHeroSection() {
  return (
    <section
      aria-labelledby="ct-hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pb-20 pt-28 md:pt-32"
    >
      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59,130,246,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.5) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — Copy */}
          <div>
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
              <Phone className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span className="text-xs font-semibold text-blue-700">Cloud Telephony Solutions</span>
            </div>
            <h1
              id="ct-hero-heading"
              className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Cloud Telephony Solutions for{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Modern Business Communication
              </span>
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-slate-500 lg:text-xl">
              Manage every business call with intelligent cloud telephony. Improve customer experience, automate call routing, monitor conversations, and never miss an important business opportunity.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link href="#ct-solutions-heading" className={btnSecondary}>
                Explore Solutions
              </Link>
            </div>
            {/* Trust chips */}
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {['High-Availability Infrastructure', 'Fast Onboarding', 'Dedicated Support'].map((t) => (
                <p key={t} className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                  {t}
                </p>
              ))}
            </div>
          </div>
          {/* Right — Illustration */}
          <div className="hidden lg:block">
            <CtHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}

function CtWhatIsSection() {
  return (
    <section aria-labelledby="ct-what-is-heading" className="bg-white py-20 md:py-24">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-600">Overview</p>
            <h2 id="ct-what-is-heading" className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What is Cloud Telephony?
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-500">
              <p>
                Cloud Telephony replaces your traditional phone system with a fully digital platform hosted in the cloud. Your team can make and receive business calls from any device, anywhere — with a professional virtual phone number that scales as your business grows.
              </p>
              <p>
                Route callers through a professional IVR menu, record every conversation automatically, monitor team performance in real time, and manage multiple locations on a single dashboard. Whether you have one office or fifty branches, Cloud Telephony unifies your entire business communication in one place.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { value: 'Reliable', label: 'High-availability infrastructure' },
                { value: 'Fast Setup', label: 'Rapid onboarding process' },
                { value: 'Nationwide', label: 'Broad number coverage' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-center">
                  <p className="text-2xl font-extrabold text-blue-600">{s.value}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <CtWhatIsVisual />
        </div>
      </div>
    </section>
  )
}

function CtBenefitsSection() {
  return (
    <section aria-labelledby="ct-benefits-heading" className="bg-slate-50/60 py-20 md:py-24">
      <div className="container">
        <SectionHeader eyebrow="Why Cloud Telephony" heading="Business Benefits" id="ct-benefits-heading" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CT_BENEFITS.map((c) => (
            <CtCard key={c.title} card={c} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CtSolutionsSection() {
  return (
    <section aria-labelledby="ct-solutions-heading" className="bg-white py-20 md:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="What We Offer"
          heading="Cloud Telephony Solutions"
          id="ct-solutions-heading"
        />
        <div className="space-y-20 lg:space-y-24">
          {CT_SOLUTIONS.map((item, i) => (
            <SolutionBlock key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CtUseCasesSection() {
  return (
    <section aria-labelledby="ct-use-cases-heading" className="bg-slate-50/60 py-20 md:py-24">
      <div className="container">
        <SectionHeader eyebrow="Use Cases" heading="Real Business Use Cases" id="ct-use-cases-heading" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CT_USE_CASES.map((uc) => (
            <UseCaseCard key={uc.title} uc={uc} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CtFeaturesSection() {
  return (
    <section aria-labelledby="ct-features-heading" className="bg-white py-20 md:py-24">
      <div className="container">
        <SectionHeader eyebrow="Platform Features" heading="Communication Features" id="ct-features-heading" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CT_FEATURES.map((f) => {
            const { Icon } = f
            return (
              <div
                key={f.title}
                className="group flex flex-col gap-3 rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-slate-50/40 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_16px_36px_rgba(59,130,246,0.08),0_4px_8px_rgba(0,0,0,0.05)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100 transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">{f.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 [min-height:3rem]">{f.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CtHowWeStartSection() {
  return (
    <section aria-labelledby="ct-onboard-heading" className="bg-slate-50/60 py-20 md:py-24">
      <div className="container">
        <SectionHeader eyebrow="Getting Started" heading="How We Get You Started" id="ct-onboard-heading" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CT_STEPS.map((step, i) => (
            <StepCard key={step.number} step={step} isLast={i === CT_STEPS.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CtCtaSection() {
  return (
    <GradientCta
      headingId="ct-cta-heading"
      eyebrow="Cloud Telephony"
      heading="Ready to Never Miss Another Business Call?"
      description="Modernize business communication with intelligent call routing, IVR, live monitoring, and real-time analytics — set up in 24 hours with no hardware required."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'Explore Features', href: '#ct-solutions-heading' }}
      footnote="Reliable infrastructure. Fast onboarding. Scales with your business."
      extraLinksLabel="Also explore:"
      extraLinks={[
        { label: 'WhatsApp Business API', href: '/whatsapp-business-api' },
        { label: 'AI Solutions', href: '/ai-solutions' },
        { label: 'Workflow Automation', href: '/workflow-automation' },
        { label: 'Cloud Telephony for Healthcare', href: '/solutions/healthcare' },
      ]}
    />
  )
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function CloudTelephonyPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'Cloud Telephony', url: CLOUD_TELEPHONY_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'Cloud Telephony',
          description: CLOUD_TELEPHONY_SEO.description,
          url: CLOUD_TELEPHONY_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'Cloud Telephony' }]} />
        <CtHeroSection />
        <RevealSection>
          <CtWhatIsSection />
        </RevealSection>
        <RevealSection>
          <CtBenefitsSection />
        </RevealSection>
        <RevealSection>
          <CtSolutionsSection />
        </RevealSection>
        <RevealSection>
          <CtUseCasesSection />
        </RevealSection>
        <RevealSection>
          <CtFeaturesSection />
        </RevealSection>
        <RevealSection>
          <CtHowWeStartSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={['whatsapp-business-api', 'ai-solutions', 'crm']} />
        </RevealSection>
        <RevealSection>
          <CtCtaSection />
        </RevealSection>
      </main>
    </>
  )
}
