import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  MessageCircle,
  Users,
  Bot,
  Headphones,
  Megaphone,
  BarChart3,
  Shield,
  TrendingUp,
  Calendar,
  ShoppingCart,
  Bell,
  Activity,
  Sparkles,
  Lightbulb,
  Code2,
  Rocket,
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

const WHATSAPP_API_SEO = {
  title: 'WhatsApp Business API — Automate Customer Conversations',
  description:
    'Transform customer communication with WhatsApp Business API — AI chatbots, broadcast campaigns, and live agent support on the world\'s top messaging platform.',
  canonical: '/whatsapp-business-api',
}

export const metadata: Metadata = constructMetadata(WHATSAPP_API_SEO)

// ─── Types ────────────────────────────────────────────────────────────────────

type Card = { Icon: LucideIcon; title: string; description: string }
type ChatMsg = { msg: string; outgoing?: boolean }
type UseCase = { Icon: LucideIcon; title: string; description: string; chat: ChatMsg[] }
type BuildItem = {
  Icon: LucideIcon
  title: string
  tagline: string
  description: string
  points: string[]
  panelColor: string
  stat: { value: string; label: string }
}
type Step = { Icon: LucideIcon; number: number; title: string; description: string }

// ─── Data ─────────────────────────────────────────────────────────────────────

const WB_BENEFITS: Card[] = [
  {
    Icon: MessageCircle,
    title: 'Instant Customer Communication',
    description:
      'Reach customers instantly on the messaging app they use every day. WhatsApp delivers messages in seconds — faster than email or SMS.',
  },
  {
    Icon: TrendingUp,
    title: 'Higher Customer Engagement',
    description:
      'WhatsApp messages are opened within minutes. Engage customers where they are most active and drive meaningful business conversations.',
  },
  {
    Icon: Bell,
    title: 'Automated Notifications',
    description:
      'Send order confirmations, shipping updates, payment reminders, and appointment alerts automatically — keeping customers informed without adding to your team\'s workload.',
  },
  {
    Icon: Headphones,
    title: 'Faster Customer Support',
    description:
      'Resolve customer queries in real time with AI-powered automation and live agent handoff. Reduce wait times and deliver faster support across your entire customer base.',
  },
  {
    Icon: Megaphone,
    title: 'Marketing Campaigns',
    description:
      'Run broadcast campaigns that reach thousands of opted-in customers at once. Send promotions, product launches, and exclusive offers with personalised messaging at scale.',
  },
  {
    Icon: Users,
    title: 'Centralised Team Inbox',
    description:
      'Manage all customer conversations in a single, shared team inbox. Route queries to the right agent, track response times, and never miss a customer message.',
  },
]

const WB_BUILD: BuildItem[] = [
  {
    Icon: Bot,
    title: 'AI Customer Support',
    tagline: 'Always-on support. Zero wait times.',
    description:
      'Deploy an AI chatbot that handles customer queries around the clock — answering FAQs, checking order status, processing returns, and qualifying leads automatically. When a query needs human attention, the bot instantly hands off to a live agent with full conversation history.',
    points: ['24/7 automated query resolution', 'Instant live agent handoff', 'Lower support costs through automation'],
    panelColor: 'bg-gradient-to-br from-emerald-500 to-green-700',
    stat: { value: 'Always-On', label: 'automated query resolution' },
  },
  {
    Icon: Megaphone,
    title: 'Broadcast Campaigns',
    tagline: 'Reach thousands. Stay personal.',
    description:
      'Send targeted broadcast messages to segmented customer lists with personalised content, product recommendations, and direct call-to-action buttons. WhatsApp campaigns consistently outperform email and SMS — with strong open rates and click rates that drive real revenue.',
    points: ['Personalised mass messaging', 'Strong open rates on WhatsApp', 'Segment by behaviour and location'],
    panelColor: 'bg-gradient-to-br from-blue-500 to-indigo-700',
    stat: { value: 'High-Reach', label: 'personalized mass messaging' },
  },
  {
    Icon: ShoppingCart,
    title: 'Order & Delivery Updates',
    tagline: 'Customers informed. Support tickets reduced.',
    description:
      'Automate every step of the order journey — from confirmation and payment receipts to dispatch notifications, live tracking links, and delivery confirmation. Customers stay informed in real time, dramatically reducing inbound support queries and calls.',
    points: ['Full order lifecycle automation', 'Live tracking link delivery', 'Fewer inbound support queries'],
    panelColor: 'bg-gradient-to-br from-violet-500 to-purple-700',
    stat: { value: 'Automated', label: 'fewer inbound support queries' },
  },
  {
    Icon: Calendar,
    title: 'Appointment Booking',
    tagline: 'Book, confirm, remind. All on WhatsApp.',
    description:
      'Let customers schedule, confirm, and reschedule appointments through a natural WhatsApp conversation — no forms to fill, no apps to download, no calls to make. Automated reminders before each appointment reduce no-shows and keep your calendar full.',
    points: ['Conversational booking flow', 'Automated appointment reminders', 'Seamless reschedule and cancel'],
    panelColor: 'bg-gradient-to-br from-amber-400 to-orange-600',
    stat: { value: 'On-Time', label: 'fewer missed appointments' },
  },
  {
    Icon: TrendingUp,
    title: 'Lead Generation',
    tagline: 'Turn conversations into customers.',
    description:
      'Capture and qualify leads directly through WhatsApp. An AI-powered bot collects contact details, understands buyer requirements, scores leads automatically, and routes hot prospects to your sales team — so your team only speaks to the most valuable opportunities.',
    points: ['Automated lead capture', 'AI-powered lead scoring', 'Direct sales team routing'],
    panelColor: 'bg-gradient-to-br from-rose-500 to-pink-700',
    stat: { value: 'Hot Leads', label: 'routed to sales automatically' },
  },
  {
    Icon: MessageCircle,
    title: 'Customer Feedback Collection',
    tagline: 'Listen to every customer. Act on insights.',
    description:
      'Collect post-purchase reviews, service ratings, and detailed customer feedback through simple WhatsApp conversations. Response rates are significantly higher than email surveys — giving you the voice-of-customer data you need to improve your products and services.',
    points: ['Post-purchase feedback flows', 'Higher survey completion rates', 'Actionable customer insights'],
    panelColor: 'bg-gradient-to-br from-teal-500 to-cyan-700',
    stat: { value: 'Feedback', label: 'collected via WhatsApp' },
  },
]

const WB_USE_CASES: UseCase[] = [
  {
    Icon: Headphones,
    title: 'Customer Support',
    description:
      'Instantly resolve product queries, order issues, and service complaints on WhatsApp — so customers get help without calls, queues, or long email threads.',
    chat: [
      { msg: 'Hi, I haven\'t received my order yet', outgoing: false },
      { msg: 'Let me check! Delivery is confirmed for tomorrow by 6pm 📦', outgoing: true },
      { msg: 'That\'s a relief, thank you!', outgoing: false },
    ],
  },
  {
    Icon: ShoppingCart,
    title: 'E-commerce Order Updates',
    description:
      'Keep customers informed at every stage — from order confirmed to delivered — with automated WhatsApp notifications they actually read and appreciate.',
    chat: [
      { msg: 'Your order has been confirmed! ✅', outgoing: true },
      { msg: 'Your parcel is out for delivery today 🚚', outgoing: true },
      { msg: 'Received it! Great service, thanks 😊', outgoing: false },
    ],
  },
  {
    Icon: Calendar,
    title: 'Appointment Reminders',
    description:
      'Send automated appointment reminders that reduce no-shows, allow easy rescheduling, and keep your booking schedule consistently full.',
    chat: [
      { msg: 'Reminder: Your appointment is tomorrow at 10am', outgoing: true },
      { msg: 'Can I reschedule to 2pm instead?', outgoing: false },
      { msg: 'Done! Confirmed for 2pm tomorrow ✅', outgoing: true },
    ],
  },
  {
    Icon: Bell,
    title: 'Payment Reminders',
    description:
      'Send timely, polite payment reminders on WhatsApp — improving cash flow and reducing overdue accounts without awkward follow-up calls.',
    chat: [
      { msg: 'Invoice #2024 is due in 2 days', outgoing: true },
      { msg: 'Can you send me the payment link?', outgoing: false },
      { msg: 'Here you go → [Pay Now] Done in one tap! ✅', outgoing: true },
    ],
  },
  {
    Icon: Megaphone,
    title: 'Marketing Campaigns',
    description:
      'Run high-converting WhatsApp broadcast campaigns to opted-in customers — promotions, flash sales, product launches, and exclusive member offers.',
    chat: [
      { msg: '🎉 Flash Sale: 40% off — today only!', outgoing: true },
      { msg: '[Shop Now] → Valid till midnight tonight', outgoing: true },
      { msg: 'Just ordered 2 items! Amazing deal 😊', outgoing: false },
    ],
  },
  {
    Icon: TrendingUp,
    title: 'Lead Qualification',
    description:
      'Automate first-touch lead conversations on WhatsApp — collect requirements, qualify intent, and pass warm prospects directly to your sales team.',
    chat: [
      { msg: 'Hi! What kind of property are you looking for?', outgoing: true },
      { msg: '3BHK apartment, budget ₹80L, Whitefield', outgoing: false },
      { msg: 'Our agent will call you in 5 minutes 🤝', outgoing: true },
    ],
  },
]

const WB_FEATURES: Card[] = [
  {
    Icon: MessageCircle,
    title: 'Official WhatsApp Business API',
    description:
      'Connect your business to 2B+ customers via Meta\'s official, enterprise-grade WhatsApp messaging platform.',
  },
  {
    Icon: Shield,
    title: 'Verified Business Profile',
    description:
      'Build instant customer trust with a verified badge displayed on every WhatsApp conversation.',
  },
  {
    Icon: Users,
    title: 'Shared Team Inbox',
    description:
      'Enable multiple agents to manage all customer conversations efficiently from a single shared inbox.',
  },
  {
    Icon: Megaphone,
    title: 'Broadcast Messaging',
    description:
      'Reach thousands of customers instantly with personalised, high-converting WhatsApp campaigns.',
  },
  {
    Icon: Bot,
    title: 'AI Chatbot Integration',
    description:
      'Provide automated customer support 24/7 — without adding to headcount or increasing support costs.',
  },
  {
    Icon: Activity,
    title: 'CRM Integration',
    description:
      'Sync customer data for a seamless sales and support experience across your entire team.',
  },
  {
    Icon: Sparkles,
    title: 'Rich Media Messages',
    description:
      'Engage customers with images, videos, product cards, and interactive buttons that drive action.',
  },
  {
    Icon: BarChart3,
    title: 'Analytics & Reporting',
    description:
      'Track conversations and improve customer engagement with real-time performance dashboards.',
  },
]

const WB_STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Business Consultation',
    description:
      'We start with a deep-dive consultation to understand your business goals, customer communication needs, and the right WhatsApp automation strategy for you.',
  },
  {
    Icon: Shield,
    number: 2,
    title: 'Meta Verification & Setup',
    description:
      'We handle your Meta Business Verification, WhatsApp Business Account setup, and official phone number registration — end to end, without the paperwork headache.',
  },
  {
    Icon: Code2,
    number: 3,
    title: 'API Configuration & Integration',
    description:
      'We configure your WhatsApp Business API, build chatbot flows and team inbox, and integrate everything with your existing CRM, helpdesk, or business tools.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Go Live & Ongoing Support',
    description:
      'We launch your WhatsApp solution, monitor performance from day one, and provide continuous optimisation and support to ensure your business grows on WhatsApp.',
  },
]

// ─── Shared button styles ──────────────────────────────────────────────────────

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-emerald-500 to-green-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-emerald-600 hover:to-green-700 hover:shadow-[0_6px_20px_rgba(16,185,129,0.38)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-[border-color,box-shadow,color] duration-200',
  'hover:border-emerald-300 hover:text-emerald-700 hover:shadow-[0_4px_14px_rgba(0,0,0,0.09)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2',
].join(' ')

// ─── Hero Illustration — "WhatsApp Business Platform" Ecosystem Diagram ──────
//
// Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("WhatsApp Business
// Platform") connected to 6 satellites (Customer, AI Assistant, CRM,
// Workflow Automation, Order Management, Analytics). The brief's 8-step
// journey (inquiry → AI → CRM → workflow → WhatsApp → order update → support
// → analytics) is told implicitly via 3 value-prop widgets (Live, Delivered,
// Loved) — content only, no invented usage numbers (Sprint 35.4A).

const WB_DIAGRAM_CSS = `
  .wb-n1,.wb-n2,.wb-n3,.wb-n4,.wb-n5,.wb-n6,.wb-hub,.wb-w1,.wb-w2,.wb-w3,.wb-ring{will-change:transform}
  .wb-n1{animation:wb-float 4.2s ease-in-out infinite 0s}
  .wb-n2{animation:wb-float 4.5s ease-in-out infinite .5s}
  .wb-n3{animation:wb-float 4.7s ease-in-out infinite 1s}
  .wb-n4{animation:wb-float 4.1s ease-in-out infinite 1.5s}
  .wb-n5{animation:wb-float 4.6s ease-in-out infinite 2s}
  .wb-n6{animation:wb-float 4.3s ease-in-out infinite 2.5s}
  @keyframes wb-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .wb-hub{animation:wb-hub-float 5.2s ease-in-out infinite}
  @keyframes wb-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .wb-w1{animation:wb-float 4.4s ease-in-out infinite 0s}
  .wb-w2{animation:wb-float 4.6s ease-in-out infinite .7s}
  .wb-w3{animation:wb-float 4.8s ease-in-out infinite 1.4s}
  .wb-ring{transform-origin:240px 280px;animation:wb-ring-spin 20s linear infinite}
  @keyframes wb-ring-spin{to{transform:rotate(360deg)}}
  .wb-ln{stroke-dasharray:5 7;animation:wb-march 1.7s linear infinite}
  @keyframes wb-march{to{stroke-dashoffset:-16}}
  .wb-glow{animation:wb-glow-pulse 3.2s ease-in-out infinite}
  @keyframes wb-glow-pulse{0%,100%{opacity:0.18}50%{opacity:0.46}}
  .wb-p1{offset-path:path('M 240,251 L 240,125');animation:wb-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .wb-p2{offset-path:path('M 300,255 Q 330,220 337,190');animation:wb-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .42s}
  .wb-p3{offset-path:path('M 300,305 Q 330,340 337,370');animation:wb-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .84s}
  .wb-p4{offset-path:path('M 240,309 L 240,435');animation:wb-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.26s}
  .wb-p5{offset-path:path('M 180,305 Q 150,340 143,370');animation:wb-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.68s}
  .wb-p6{offset-path:path('M 180,255 Q 150,220 143,190');animation:wb-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 2.1s}
  @keyframes wb-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media(prefers-reduced-motion:reduce){
    .wb-n1,.wb-n2,.wb-n3,.wb-n4,.wb-n5,.wb-n6,.wb-hub,.wb-w1,.wb-w2,.wb-w3,.wb-ring{animation:none;will-change:auto}
    .wb-ln{animation:none;stroke-dasharray:none}
    .wb-glow{animation:none;opacity:0.24}
    .wb-p1,.wb-p2,.wb-p3,.wb-p4,.wb-p5,.wb-p6{display:none}
  }
`

type WbNode = {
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

function WbSatelliteNode({ node }: { node: WbNode }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 22
  const iconCy = y + 25
  return (
    <g className={node.className}>
      <rect x={x} y={y} width="118" height="50" rx="12" fill="white" fillOpacity="0.95" filter="url(#wb-node-shadow)" />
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

function ChatBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wb-widget-shadow)" />
      <circle r="9" fill="none" stroke="#2563eb" strokeOpacity="0.2" strokeWidth="1" />
      <path d="M -5,-3.5 h10 a2.5,2.5 0 0 1 2.5,2.5 v3.5 a2.5,2.5 0 0 1 -2.5,2.5 h-5.5 l-3,2.3 v-2.3 h-1.5 a2.5,2.5 0 0 1 -2.5,-2.5 v-3.5 a2.5,2.5 0 0 1 2.5,-2.5 z" fill="#2563eb" />
    </g>
  )
}

function TicksBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wb-widget-shadow)" />
      <circle r="9" fill="none" stroke="#0ea5e9" strokeOpacity="0.2" strokeWidth="1" />
      <polyline points="-4,0 -2,2 2,-2.5" fill="none" stroke="#0ea5e9" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="-1.5,0 0.5,2 4.5,-2.5" fill="none" stroke="#0ea5e9" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function GearBadgeWb({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wb-widget-shadow)" />
      <circle r="9" fill="none" stroke="#d97706" strokeOpacity="0.2" strokeWidth="1" />
      <circle r="2.6" fill="none" stroke="#d97706" strokeWidth="1.2" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line key={deg} x1="0" y1="-4.3" x2="0" y2="-5.6" stroke="#d97706" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${deg})`} />
      ))}
    </g>
  )
}

// ─── Node glyphs — simple line-art, currentColor so one glyph serves every accent ─

const CustomerGlyphWb = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="0" cy="-2.6" r="2.3" />
    <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
  </g>
)

const AiGlyphWb = (
  <g fill="currentColor" stroke="currentColor">
    <circle cx="0" cy="0" r="1.3" strokeWidth="0" />
    <circle cx="0" cy="-4.2" r="1.1" strokeWidth="0" />
    <circle cx="3.6" cy="2.1" r="1.1" strokeWidth="0" />
    <circle cx="-3.6" cy="2.1" r="1.1" strokeWidth="0" />
    <line x1="0" y1="0" x2="0" y2="-4.2" strokeWidth="0.9" />
    <line x1="0" y1="0" x2="3.6" y2="2.1" strokeWidth="0.9" />
    <line x1="0" y1="0" x2="-3.6" y2="2.1" strokeWidth="0.9" />
  </g>
)

const CrmGlyphWb = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <ellipse cx="0" cy="-3" rx="4.2" ry="1.6" />
    <path d="M -4.2,-3 L -4.2,3 A 4.2,1.6 0 0 0 4.2,3 L 4.2,-3" />
    <path d="M -4.2,0 A 4.2,1.6 0 0 0 4.2,0" />
  </g>
)

const WorkflowGlyphWb = (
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

const OrderGlyphWb = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
    <path d="M 0,-5.5 L 5,-2.8 L 5,2.8 L 0,5.5 L -5,2.8 L -5,-2.8 Z" />
    <path d="M -5,-2.8 L 0,0 L 5,-2.8 M 0,0 L 0,5.5" />
  </g>
)

const AnalyticsGlyphWb = (
  <g fill="currentColor">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

// ─── Satellite node definitions (hexagon around the hub, clockwise from top) ──

const WB_NODES: WbNode[] = [
  {
    className: 'wb-n1',
    x: 181, y: 75,
    title: 'Customer',
    subtitle: 'Conversation start',
    accent: '#2563eb',
    iconBg: '#dbeafe',
    glyph: CustomerGlyphWb,
    badge: <ChatBadge cx={289} cy={73} />,
  },
  {
    className: 'wb-n2',
    x: 337, y: 165,
    title: 'AI Assistant',
    subtitle: '24/7 automation',
    accent: '#7c3aed',
    iconBg: '#ede9fe',
    glyph: AiGlyphWb,
  },
  {
    className: 'wb-n3',
    x: 337, y: 345,
    title: 'CRM',
    subtitle: 'Contact synced',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: CrmGlyphWb,
  },
  {
    className: 'wb-n4',
    x: 181, y: 435,
    title: 'Workflow',
    subtitle: 'Automated routing',
    accent: '#d97706',
    iconBg: '#fef3c7',
    glyph: WorkflowGlyphWb,
    badge: <GearBadgeWb cx={289} cy={433} />,
  },
  {
    className: 'wb-n5',
    x: 25, y: 345,
    title: 'Order Mgmt',
    subtitle: 'Status updates',
    accent: '#0ea5e9',
    iconBg: '#e0f2fe',
    glyph: OrderGlyphWb,
    badge: <TicksBadge cx={17} cy={343} />,
  },
  {
    className: 'wb-n6',
    x: 25, y: 165,
    title: 'Analytics',
    subtitle: 'Growth tracked',
    accent: '#0d9488',
    iconBg: '#ccfbf1',
    glyph: AnalyticsGlyphWb,
  },
]

const WB_CONNECTORS = [
  'M 240,251 L 240,125',
  'M 300,255 Q 330,220 337,190',
  'M 300,305 Q 330,340 337,370',
  'M 240,309 L 240,435',
  'M 180,305 Q 150,340 143,370',
  'M 180,255 Q 150,220 143,190',
]

function WbStatWidget({
  className, x, y, w, accent, label, value, valueSize = 16,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; valueSize?: number
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="50" rx="11" fill="white" fillOpacity="0.97" filter="url(#wb-widget-shadow)" />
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

function HeroIllustration() {
  return (
    <figure
      role="img"
      aria-label="WhatsApp Business Platform ecosystem diagram: the platform at the center, connected to Customer, AI Assistant, CRM, Workflow Automation, Order Management, and Analytics, with live stats for conversations, messages delivered, and customer satisfaction"
      className="relative mx-auto w-full max-w-[480px] select-none"
    >
      <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{WB_DIAGRAM_CSS}</style>

          <linearGradient id="wb-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="wb-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="wb-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="wb-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#15803d" floodOpacity="0.28" />
          </filter>
          <filter id="wb-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="wb-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="wb-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>

          <pattern id="wb-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="wb-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#25D366" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect width="480" height="560" fill="url(#wb-dt)" opacity="0.4" />
        <ellipse cx="240" cy="280" rx="135" ry="135" fill="#16a34a" className="wb-glow" filter="url(#wb-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="wb-ring" cx="240" cy="280" r="112" fill="none" stroke="#86efac" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="7 16" />

        {/* Connector spokes — colored per satellite, arrow points outward from the platform */}
        {WB_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={WB_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="wb-ln" markerEnd="url(#wb-arr)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered */}
        {WB_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`wb-p${i + 1}`} filter="url(#wb-dg)" />
        ))}

        {/* Satellite nodes */}
        {WB_NODES.map((node) => (
          <WbSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "WhatsApp Business Platform" */}
        <g className="wb-hub">
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#wb-hub-grad)" filter="url(#wb-hub-shadow)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#wb-hub-shine)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <path d="M 180,264 h9 a2.5,2.5 0 0 1 2.5,2.5 v5 a2.5,2.5 0 0 1 -2.5,2.5 h-5 l-2.5,2 v-2 h-1.5 a2.5,2.5 0 0 1 -2.5,-2.5 v-5 a2.5,2.5 0 0 1 2.5,-2.5 z" fill="white" />
          <text x="253" y="277" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">
            WhatsApp Biz
          </text>
          <text x="253" y="294" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="0.5">
            PLATFORM
          </text>
          {/* Verified badge */}
          <g transform="translate(303, 259)">
            <circle r="9" fill="white" />
            <circle r="7" fill="#3b82f6" />
            <polyline points="-3.2,0.2 -1.1,2.3 3.4,-2.6" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* Floating stat widgets — reuses this page's own established conversation/delivery/CSAT stats */}
        <WbStatWidget className="wb-w1" x={2} y={4} w={104} accent="#16a34a" label="Conversations" value="Live" valueSize={18} />
        <WbStatWidget className="wb-w2" x={374} y={4} w={104} accent="#0d9488" label="Messages" value="Delivered" valueSize={14} />
        <WbStatWidget className="wb-w3" x={150} y={503} w={180} accent="#d97706" label="Customer Satisfaction" value="Loved" valueSize={18} />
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

// ─── Card (benefits, features) ────────────────────────────────────────────────

function WbCard({ card }: { card: Card }) {
  const { Icon } = card
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100/80',
        'bg-gradient-to-b from-white to-slate-50/40 p-7',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-emerald-100 hover:shadow-[0_20px_48px_rgba(16,185,129,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-emerald-50 ring-1 ring-emerald-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-emerald-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {card.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500 [min-height:3rem]">{card.description}</p>
    </div>
  )
}

// ─── WhatsApp chat preview ────────────────────────────────────────────────────

function WbChatPreview({ messages }: { messages: ChatMsg[] }) {
  return (
    <div className="space-y-2 rounded-xl border border-slate-100 bg-[#ECE5DD] px-3 py-3" aria-hidden="true">
      {messages.map((m, i) => (
        <div key={i} className={`flex ${m.outgoing ? 'justify-end' : 'justify-start'}`}>
          <div
            className={[
              'max-w-[90%] rounded-xl px-3 py-2 text-xs leading-snug text-slate-700 shadow-sm',
              m.outgoing ? 'rounded-br-none bg-[#DCF8C6]' : 'rounded-bl-none bg-white',
            ].join(' ')}
          >
            {m.msg}
          </div>
        </div>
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
        'group flex h-full flex-col rounded-2xl border border-slate-100/80',
        'bg-gradient-to-b from-white to-slate-50/40 p-7',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-emerald-100 hover:shadow-[0_20px_48px_rgba(16,185,129,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-emerald-50 ring-1 ring-emerald-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-emerald-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {useCase.title}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{useCase.description}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2.5 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
          Conversation Preview
        </p>
        <WbChatPreview messages={useCase.chat} />
      </div>
    </div>
  )
}

// ─── Build panel visuals — one simplified mini-diagram per build item ─────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a supporting section illustration stays
// lighter than the hero — one hub, max 3 satellites, no corner widgets. Each
// satellite is drawn straight from that item's own `points` array, and the
// item's existing `stat` is kept as a small pill above the hub, so no
// content from the original panel is lost — only the visual treatment changes.

const BUILD_GLYPHS = {
  megaphone: (
    <g fill="currentColor">
      <polygon points="-4,3 -4,-3 4,-7 4,7" />
      <rect x="4" y="-4" width="2.5" height="8" rx="1" />
    </g>
  ),
  pin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M 0,-5.5 C 2.4,-5.5 4.2,-3.7 4.2,-1.3 C 4.2,1.7 0,5.5 0,5.5 C 0,5.5 -4.2,1.7 -4.2,-1.3 C -4.2,-3.7 -2.4,-5.5 0,-5.5 Z" />
      <circle cx="0" cy="-1.3" r="1.5" />
    </g>
  ),
  check: <polyline points="-3.5,0 -1,2.8 4,-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />,
  calendar: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-5" y="-4" width="10" height="9" rx="1.3" />
      <line x1="-5" y1="-1.3" x2="5" y2="-1.3" />
      <line x1="-2.3" y1="-5.5" x2="-2.3" y2="-3" />
      <line x1="2.3" y1="-5.5" x2="2.3" y2="-3" />
    </g>
  ),
  bell: (
    <path
      d="M -2.4,1.4 C -2.4,-1.4 -1.4,-2.8 0,-2.8 C 1.4,-2.8 2.4,-1.4 2.4,1.4 L 3.1,2.5 L -3.1,2.5 Z M -0.8,3.2 C -0.8,3.7 -0.35,4 0,4 C 0.35,4 0.8,3.7 0.8,3.2"
      fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"
    />
  ),
  refresh: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M -4,0 A 4,4 0 1 1 -2.6,2.9" />
      <polyline points="-4.3,-2.2 -4,0.3 -1.5,0" />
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
  chat: (
    <path
      d="M -5,-3.5 h10 a2.5,2.5 0 0 1 2.5,2.5 v3.5 a2.5,2.5 0 0 1 -2.5,2.5 h-5.5 l-3,2.3 v-2.3 h-1.5 a2.5,2.5 0 0 1 -2.5,-2.5 v-3.5 a2.5,2.5 0 0 1 2.5,-2.5 z"
      fill="currentColor"
    />
  ),
  checklist: (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <rect x="-5" y="-6" width="9" height="12" rx="1.2" />
      <polyline points="-3.3,-3 -2.5,-2.2 -0.8,-4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="0.5" y1="-3" x2="2.5" y2="-3" />
      <polyline points="-3.3,0.5 -2.5,1.3 -0.8,-0.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="0.5" y1="0.5" x2="2.5" y2="0.5" />
    </g>
  ),
  ai: AiGlyphWb,
  customer: CustomerGlyphWb,
  analytics: AnalyticsGlyphWb,
  order: OrderGlyphWb,
  workflow: WorkflowGlyphWb,
} satisfies Record<string, React.ReactNode>

type BuildSatellite = { label: string; glyph: keyof typeof BUILD_GLYPHS; color: string }

// One entry per WB_BUILD item, in the same order — hub colors mirror each
// item's original panelColor gradient family for visual continuity. hubStat
// is a shortened caption echoing that item's own stat.label (some originals,
// e.g. "fewer inbound support queries", are far too wide for a 100px hub at
// this scale).
const BUILD_DIAGRAMS: { hubFrom: string; hubTo: string; hubStat: string; satellites: [BuildSatellite, BuildSatellite, BuildSatellite] }[] = [
  {
    hubFrom: '#10b981', hubTo: '#15803d', hubStat: 'Query Resolution',
    satellites: [
      { label: '24/7 Resolution', glyph: 'ai', color: '#7c3aed' },
      { label: 'Agent Handoff', glyph: 'customer', color: '#2563eb' },
      { label: 'Cost Savings', glyph: 'analytics', color: '#d97706' },
    ],
  },
  {
    hubFrom: '#3b82f6', hubTo: '#4338ca', hubStat: 'Personalized Reach',
    satellites: [
      { label: 'Mass Messaging', glyph: 'megaphone', color: '#db2777' },
      { label: 'High Open Rate', glyph: 'analytics', color: '#059669' },
      { label: 'Smart Segments', glyph: 'customer', color: '#7c3aed' },
    ],
  },
  {
    hubFrom: '#8b5cf6', hubTo: '#7e22ce', hubStat: 'Fewer Support Tickets',
    satellites: [
      { label: 'Order Lifecycle', glyph: 'order', color: '#2563eb' },
      { label: 'Live Tracking', glyph: 'pin', color: '#059669' },
      { label: 'Fewer Tickets', glyph: 'check', color: '#16a34a' },
    ],
  },
  {
    hubFrom: '#fbbf24', hubTo: '#ea580c', hubStat: 'Fewer No-Shows',
    satellites: [
      { label: 'Booking Flow', glyph: 'calendar', color: '#2563eb' },
      { label: 'Reminders', glyph: 'bell', color: '#7c3aed' },
      { label: 'Reschedule', glyph: 'refresh', color: '#059669' },
    ],
  },
  {
    hubFrom: '#f43f5e', hubTo: '#be185d', hubStat: 'Qualified Leads',
    satellites: [
      { label: 'Lead Capture', glyph: 'userPlus', color: '#2563eb' },
      { label: 'Lead Scoring', glyph: 'analytics', color: '#d97706' },
      { label: 'Sales Routing', glyph: 'workflow', color: '#059669' },
    ],
  },
  {
    hubFrom: '#14b8a6', hubTo: '#0e7490', hubStat: 'Real Feedback',
    satellites: [
      { label: 'Feedback Flows', glyph: 'chat', color: '#2563eb' },
      { label: 'Survey Response', glyph: 'checklist', color: '#7c3aed' },
      { label: 'Insights', glyph: 'analytics', color: '#d97706' },
    ],
  },
]

const BUILD_DIAGRAM_CSS = `
  .bld-n1,.bld-n2,.bld-n3,.bld-hub{will-change:transform}
  .bld-n1{animation:bld-float 4.2s ease-in-out infinite 0s}
  .bld-n2{animation:bld-float 4.5s ease-in-out infinite .5s}
  .bld-n3{animation:bld-float 4.4s ease-in-out infinite 1s}
  @keyframes bld-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .bld-hub{animation:bld-hub-float 5s ease-in-out infinite}
  @keyframes bld-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .bld-ln{stroke-dasharray:4 6;animation:bld-march 1.6s linear infinite}
  @keyframes bld-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .bld-n1,.bld-n2,.bld-n3,.bld-hub{animation:none;will-change:auto}
    .bld-ln{animation:none;stroke-dasharray:none}
  }
`

const BUILD_NODE_POS = [
  { x: 130, y: 29 },   // top
  { x: 217, y: 179 },  // lower-right
  { x: 43, y: 179 },   // lower-left
] as const

const BUILD_CONNECTORS = [
  'M 180,153 L 180,66',
  'M 215,193 Q 230,205 243,219',
  'M 145,193 Q 130,205 117,219',
]

function BuildPanel({ item, index }: { item: BuildItem; index: number }) {
  const diagram = BUILD_DIAGRAMS[index % BUILD_DIAGRAMS.length]!
  const uid = `bld${index}`

  return (
    <figure
      role="img"
      aria-label={`${item.title} diagram: ${item.title} connected to ${diagram.satellites.map((s) => s.label).join(', ')}, highlighting ${item.stat.value} — ${item.stat.label}`}
      className="flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 lg:min-h-[340px]"
    >
      <svg viewBox="0 0 360 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[340px]" aria-hidden="true">
        <defs>
          <style>{BUILD_DIAGRAM_CSS}</style>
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

        {BUILD_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={diagram.satellites[i]!.color} strokeOpacity="0.5" strokeWidth="1.4" className="bld-ln" />
        ))}

        {diagram.satellites.map((sat, i) => {
          const pos = BUILD_NODE_POS[i]!
          return (
            <g key={sat.label} className={`bld-n${i + 1}`}>
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="white" fillOpacity="0.96" filter={`url(#${uid}-shadow)`} />
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="none" stroke={sat.color} strokeOpacity="0.15" strokeWidth="1.1" />
              <rect x={pos.x} y={pos.y + 6} width="2.5" height="30" rx="1.25" fill={sat.color} />
              <circle cx={pos.x + 20} cy={pos.y + 21} r="9.5" fill={sat.color} fillOpacity="0.12" />
              <g transform={`translate(${pos.x + 20}, ${pos.y + 21})`} style={{ color: sat.color }}>
                {BUILD_GLYPHS[sat.glyph]}
              </g>
              <text x={pos.x + 38} y={pos.y + 24} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="600">
                {sat.label}
              </text>
            </g>
          )
        })}

        <g className="bld-hub">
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

function BuildBlock({ item, index }: { item: BuildItem; index: number }) {
  const isTextLeft = index % 2 === 0
  const { Icon } = item
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={isTextLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 ring-1 ring-emerald-100 [will-change:transform]"
          aria-hidden="true"
        >
          <Icon className="h-6 w-6 text-emerald-600" />
        </div>
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900">{item.title}</h3>
        <p className="mb-7 max-w-[48ch] text-base leading-[1.8] text-slate-600">
          {item.description}
        </p>
        <ul className="space-y-3">
          {item.points.map((point) => (
            <li key={point} className="flex items-center gap-3 text-sm text-slate-600">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={isTextLeft ? 'lg:order-2' : 'lg:order-1'}>
        <BuildPanel item={item} index={index} />
      </div>
    </div>
  )
}

// ─── Step card (onboarding timeline) ─────────────────────────────────────────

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
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-emerald-200 to-slate-100 lg:hidden"
        />
      )}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white shadow-md ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100/80',
          'bg-gradient-to-b from-white to-slate-50/40 p-7',
          'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
          'hover:-translate-y-1 hover:border-emerald-100 hover:shadow-[0_16px_40px_rgba(16,185,129,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-emerald-50 ring-1 ring-emerald-100',
            'transition-transform duration-200 ease-out group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-emerald-600" />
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

// ─── "What Is" Visual — simplified concept diagram ────────────────────────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a "What Is X" split-layout section uses
// a simplified single-concept Ecosystem Diagram — one hub, max 3–4
// satellites, no corner widgets. Ties directly to the adjacent copy: instant
// notifications, marketing campaigns, a shared inbox, and CRM/helpdesk sync.

const WB_WHATIS_CSS = `
  .wbwi-n1,.wbwi-n2,.wbwi-n3,.wbwi-n4,.wbwi-hub{will-change:transform}
  .wbwi-n1{animation:wbwi-float 4.3s ease-in-out infinite 0s}
  .wbwi-n2{animation:wbwi-float 4.6s ease-in-out infinite .5s}
  .wbwi-n3{animation:wbwi-float 4.4s ease-in-out infinite 1s}
  .wbwi-n4{animation:wbwi-float 4.7s ease-in-out infinite 1.5s}
  @keyframes wbwi-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .wbwi-hub{animation:wbwi-hub-float 5s ease-in-out infinite}
  @keyframes wbwi-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .wbwi-ln{stroke-dasharray:4 6;animation:wbwi-march 1.6s linear infinite}
  @keyframes wbwi-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .wbwi-n1,.wbwi-n2,.wbwi-n3,.wbwi-n4,.wbwi-hub{animation:none;will-change:auto}
    .wbwi-ln{animation:none;stroke-dasharray:none}
  }
`

function WbWhatIsVisual() {
  return (
    <figure
      role="img"
      aria-label="Simplified WhatsApp Business diagram: the verified WhatsApp Business number connected to Notifications, Campaigns, Shared Inbox, and CRM Sync"
      className="flex min-h-[320px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 lg:min-h-[360px]"
    >
      <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[380px]" aria-hidden="true">
        <defs>
          <style>{WB_WHATIS_CSS}</style>
          <linearGradient id="wbwi-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <filter id="wbwi-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id="wbwi-hub-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#15803d" floodOpacity="0.25" />
          </filter>
        </defs>

        <ellipse cx="200" cy="170" rx="95" ry="95" fill="#ecfdf5" opacity="0.8" />

        {/* Connectors */}
        <path d="M 200,147 L 200,67" stroke="#4ade80" strokeWidth="1.5" strokeOpacity="0.55" className="wbwi-ln" />
        <path d="M 255,170 L 273,170" stroke="#4ade80" strokeWidth="1.5" strokeOpacity="0.55" className="wbwi-ln" />
        <path d="M 200,193 L 200,273" stroke="#4ade80" strokeWidth="1.5" strokeOpacity="0.55" className="wbwi-ln" />
        <path d="M 145,170 L 127,170" stroke="#4ade80" strokeWidth="1.5" strokeOpacity="0.55" className="wbwi-ln" />

        {/* Node — Notifications (top) */}
        <g className="wbwi-n1">
          <rect x="148" y="23" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wbwi-shadow)" />
          <rect x="148" y="23" width="104" height="44" rx="12" fill="none" stroke="#2563eb" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="30" width="3" height="30" rx="1.5" fill="#2563eb" />
          <circle cx="169" cy="45" r="10" fill="#dbeafe" />
          <path d="M 166.6,43.6 C 166.6,40.8 167.6,39.2 169,39.2 C 170.4,39.2 171.4,40.8 171.4,43.6 L 172.2,44.8 L 165.8,44.8 Z" fill="none" stroke="#2563eb" strokeWidth="1" strokeLinejoin="round" />
          <path d="M 168.1,45.6 C 168.1,46.1 168.5,46.4 169,46.4 C 169.5,46.4 169.9,46.1 169.9,45.6" fill="none" stroke="#2563eb" strokeWidth="1" strokeLinecap="round" />
          <text x="187" y="42" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Notifications</text>
          <text x="187" y="55" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Order &amp; reminders</text>
        </g>

        {/* Node — Campaigns (right) */}
        <g className="wbwi-n2">
          <rect x="273" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wbwi-shadow)" />
          <rect x="273" y="148" width="104" height="44" rx="12" fill="none" stroke="#d97706" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="273" y="155" width="3" height="30" rx="1.5" fill="#d97706" />
          <circle cx="294" cy="170" r="10" fill="#fef3c7" />
          <polygon points="291,173 291,167 297,164 297,176" fill="#d97706" />
          <text x="312" y="167" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Campaigns</text>
          <text x="312" y="180" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Personalised reach</text>
        </g>

        {/* Node — Shared Inbox (bottom) */}
        <g className="wbwi-n3">
          <rect x="148" y="273" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wbwi-shadow)" />
          <rect x="148" y="273" width="104" height="44" rx="12" fill="none" stroke="#7c3aed" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="280" width="3" height="30" rx="1.5" fill="#7c3aed" />
          <circle cx="169" cy="295" r="10" fill="#ede9fe" />
          <rect x="163.5" y="291.5" width="9" height="7" rx="1.6" fill="none" stroke="#7c3aed" strokeWidth="1.1" />
          <rect x="165.5" y="289.5" width="9" height="7" rx="1.6" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.1" />
          <text x="187" y="292" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Shared Inbox</text>
          <text x="187" y="305" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Every agent, in sync</text>
        </g>

        {/* Node — CRM Sync (left) */}
        <g className="wbwi-n4">
          <rect x="23" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wbwi-shadow)" />
          <rect x="23" y="148" width="104" height="44" rx="12" fill="none" stroke="#4f46e5" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="23" y="155" width="3" height="30" rx="1.5" fill="#4f46e5" />
          <circle cx="44" cy="170" r="10" fill="#e0e7ff" />
          <ellipse cx="44" cy="167.4" rx="4.2" ry="1.6" fill="none" stroke="#4f46e5" strokeWidth="1" />
          <path d="M 39.8,167.4 L 39.8,172.6 A 4.2,1.6 0 0 0 48.2,172.6 L 48.2,167.4" fill="none" stroke="#4f46e5" strokeWidth="1" />
          <text x="62" y="167" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">CRM Sync</text>
          <text x="62" y="180" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Full context</text>
        </g>

        {/* Hub — verified WhatsApp Business number */}
        <g className="wbwi-hub">
          <rect x="145" y="147" width="110" height="46" rx="14" fill="url(#wbwi-hub-grad)" filter="url(#wbwi-hub-shadow)" />
          <rect x="145" y="147" width="110" height="46" rx="14" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
          <text x="200" y="167" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="700" letterSpacing="-0.1">
            WhatsApp
          </text>
          <text x="200" y="181" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" letterSpacing="0.4">
            BUSINESS
          </text>
        </g>
      </svg>
    </figure>
  )
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function WbHeroSection() {
  return (
    <section
      aria-labelledby="wb-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-emerald-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-green-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="py-20 lg:py-28">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5">
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                WhatsApp Business API
              </span>
            </div>

            <h1
              id="wb-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Transform Customer Communication with WhatsApp Business API
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Engage customers on the world&apos;s most popular messaging platform using
              automation, AI, campaigns, and real-time support — all from a single business
              communication platform.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="#wb-build" className={btnSecondary}>
                See What You Can Build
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

function WbWhatIsSection() {
  return (
    <section
      id="wb-what-is"
      aria-labelledby="wb-what-is-heading"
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
              id="wb-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What is WhatsApp Business API?
            </h2>
            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.8]">
                WhatsApp Business API gives your company a professional communication channel
                your customers already use and love. Send automated notifications, appointment
                reminders, and order updates instantly. Run personalised marketing campaigns
                that reach customers directly on their phones.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                Enable your support team to manage thousands of conversations from a single,
                shared inbox — with full history and context. Connect WhatsApp to your CRM,
                helpdesk, or business tools for seamless operations. As your business grows,
                your WhatsApp communication scales with it — one verified business number,
                every customer conversation in one place.
              </p>
            </div>
          </div>

          <div className="self-stretch">
            <WbWhatIsVisual />
          </div>
        </div>
      </div>
    </section>
  )
}

function WbBenefitsSection() {
  return (
    <section
      aria-labelledby="wb-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Business Benefits"
          headingId="wb-benefits-heading"
          heading="Why Businesses Choose WhatsApp"
          description="WhatsApp is where your customers already are. Reach them instantly, automate at scale, and build relationships that drive long-term business growth."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WB_BENEFITS.map((card, i) => (
            <WbCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WbBuildSection() {
  return (
    <section
      id="wb-build"
      aria-labelledby="wb-build-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="What You Can Build"
          headingId="wb-build-heading"
          heading="Powerful WhatsApp Solutions Built for Your Business"
          description="From AI-powered customer support to broadcast campaigns and lead generation, Tekmorise builds everything your business needs on WhatsApp Business API."
        />
        <div className="space-y-20 lg:space-y-28">
          {WB_BUILD.map((item, i) => (
            <BuildBlock key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WbUseCasesSection() {
  return (
    <section
      aria-labelledby="wb-use-cases-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Real Business Use Cases"
          headingId="wb-use-cases-heading"
          heading="How Businesses Use WhatsApp to Grow"
          description="Real-world examples of how companies across every industry are using WhatsApp Business API to automate customer communication, reduce costs, and drive revenue."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WB_USE_CASES.map((useCase, i) => (
            <UseCaseCard key={i} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WbFeaturesSection() {
  return (
    <section
      aria-labelledby="wb-features-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Platform Features"
          headingId="wb-features-heading"
          heading="Everything Your Business Needs on WhatsApp"
          description="A complete WhatsApp Business messaging platform — official API access, verified profile, shared team inbox, AI chatbots, broadcasts, CRM integration, and real-time analytics."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {WB_FEATURES.map((card, i) => (
            <WbCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WbHowWeOnboardSection() {
  return (
    <section
      id="wb-onboard"
      aria-labelledby="wb-onboard-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Onboard"
          headingId="wb-onboard-heading"
          heading="How We Onboard Your Business on WhatsApp"
          description="We manage the entire WhatsApp Business API setup — from consultation and Meta verification to full integration and go-live support."
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-slate-100 via-emerald-200 to-slate-100 lg:block"
          />
          <ol className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:items-stretch lg:gap-8">
            {WB_STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} isLast={i === WB_STEPS.length - 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function WbCtaSection() {
  return (
    <GradientCta
      id="wb-cta"
      headingId="wb-cta-heading"
      eyebrow="WhatsApp Business API"
      heading="Ready to Grow Your Business on WhatsApp?"
      description="Start meaningful customer conversations at scale with a WhatsApp Business solution designed for sales, support, and sustainable business growth."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'See What You Can Build', href: '#wb-build' }}
      footnote="Official WhatsApp Business API provider. Fast onboarding. Dedicated support."
      extraLinksLabel="Also explore:"
      extraLinks={[
        { label: 'AI Solutions', href: '/ai-solutions' },
        { label: 'Workflow Automation', href: '/workflow-automation' },
        { label: 'WhatsApp for Retail', href: '/solutions/retail' },
      ]}
    />
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function WhatsAppBusinessApiPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'WhatsApp Business API', url: WHATSAPP_API_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'WhatsApp Business API',
          description: WHATSAPP_API_SEO.description,
          url: WHATSAPP_API_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'WhatsApp Business API' }]} />
        <WbHeroSection />
        <RevealSection>
          <WbWhatIsSection />
        </RevealSection>
        <RevealSection>
          <WbBenefitsSection />
        </RevealSection>
        <RevealSection>
          <WbBuildSection />
        </RevealSection>
        <RevealSection>
          <WbUseCasesSection />
        </RevealSection>
        <RevealSection>
          <WbFeaturesSection />
        </RevealSection>
        <RevealSection>
          <WbHowWeOnboardSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={['ai-solutions', 'workflow-automation', 'cloud-telephony']} />
        </RevealSection>
        <RevealSection>
          <WbCtaSection />
        </RevealSection>
      </main>
    </>
  )
}
