import { Fragment } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Zap,
  Globe,
  TrendingUp,
  ThumbsUp,
  Layers,
  CheckCircle2,
  BarChart3,
  MessageCircle,
  Smartphone,
  Phone,
  Mail,
  Megaphone,
  Bell,
  Shield,
  Users,
  Package,
  Star,
  Lightbulb,
  Target,
  Settings,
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

const MESSAGING_SEO = {
  title: 'Omnichannel Messaging Solutions — WhatsApp, RCS, SMS & Email',
  description:
    'Reach customers on every channel with Tekmorise. Unify WhatsApp Business API, RCS Messaging, Bulk SMS, and Bulk Email into one intelligent platform.',
  canonical: '/messaging-solutions',
}

export const metadata: Metadata = constructMetadata(MESSAGING_SEO)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type Benefit = { Icon: LucideIcon; title: string; description: string }

type Channel = {
  Icon: LucideIcon
  title: string
  tagline: string
  description: string
  bullets: string[]
  panelColor: string
  ctaLabel: string
  ctaHref: string
  ctaVariant: 'primary' | 'outline'
}

type UseCase = { Icon: LucideIcon; title: string; description: string; flow: string[] }
type Step   = { Icon: LucideIcon; number: number; title: string; description: string }

type CompCard = {
  Icon: LucideIcon
  name: string
  channelColor: string
  badge: 'best' | 'recommended' | 'specific'
  badgeLabel: string
  bestFor: string
  engagement: 'Very High' | 'High' | 'Moderate'
  richMedia: string
  richMediaNote: string
  businessSize: string
  useCases: string[]
  href: string
  ctaLabel: string
  ctaVariant: 'primary' | 'outline'
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

const MSG_BENEFITS: Benefit[] = [
  {
    Icon: Globe,
    title: 'Reach Customers Everywhere',
    description:
      'Connect with your audience across WhatsApp, RCS, SMS, and Email — wherever they prefer to receive messages from your business.',
  },
  {
    Icon: TrendingUp,
    title: 'Better Campaign Performance',
    description:
      'Send the right message on the right channel and see open rates, engagement, and conversions improve significantly.',
  },
  {
    Icon: ThumbsUp,
    title: 'Higher Customer Engagement',
    description:
      'Rich media messages and interactive content drive more responses and keep customers engaged with your brand.',
  },
  {
    Icon: Layers,
    title: 'Centralized Communication',
    description:
      'Manage all your messaging channels from a single platform — no switching between tools, no fragmented customer data.',
  },
  {
    Icon: CheckCircle2,
    title: 'Improved Delivery Rates',
    description:
      'Enterprise-grade infrastructure ensures your messages reach customers reliably across every channel.',
  },
  {
    Icon: BarChart3,
    title: 'Smarter Customer Journeys',
    description:
      'Trigger the right message at the right moment based on customer behavior, preferences, and lifecycle stage.',
  },
]

const MSG_CHANNELS: Channel[] = [
  {
    Icon: MessageCircle,
    title: 'WhatsApp Business API',
    tagline: "The world's most popular channel for business messaging",
    description:
      'Connect with over 2 billion WhatsApp users through personalized, interactive, and media-rich business messages. Send promotional campaigns, transactional alerts, and customer support — all from one channel your customers already use every day.',
    bullets: [
      'Send promotional and transactional messages in one channel',
      'Share images, videos, documents, and location pins',
      'Use interactive buttons and quick-reply options',
      'Automate responses with AI chatbots and triggered workflows',
    ],
    panelColor: 'bg-gradient-to-br from-green-500 to-emerald-600',
    ctaLabel: 'Learn More',
    ctaHref: '/whatsapp-business-api',
    ctaVariant: 'primary',
  },
  {
    Icon: Smartphone,
    title: 'RCS Messaging',
    tagline: 'The next evolution of business messaging',
    description:
      'Upgrade your customer messaging with rich cards, image carousels, suggested replies, and call-to-action buttons — all delivered natively on Android. RCS gives businesses the look and feel of an app-like experience inside the default messaging app.',
    bullets: [
      'Send rich cards with images, videos, and action buttons',
      'Create product carousels for promotional campaigns',
      'Add branded sender identity with a verified logo',
      'Higher engagement than traditional SMS',
    ],
    panelColor: 'bg-gradient-to-br from-violet-500 to-purple-600',
    ctaLabel: 'Get Started',
    ctaHref: '/#contact',
    ctaVariant: 'outline',
  },
  {
    Icon: Phone,
    title: 'Bulk SMS',
    tagline: 'Universal reach — every phone, every network',
    description:
      'Deliver time-sensitive messages, OTPs, and transactional alerts to any mobile number worldwide. Bulk SMS works on every phone without an internet connection — making it the most reliable channel for critical business communication.',
    bullets: [
      'Instant OTP and verification code delivery',
      'Transactional alerts and appointment reminders',
      'Promotional campaigns with high open rates',
      'Fallback delivery channel for WhatsApp and RCS',
    ],
    panelColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    ctaLabel: 'Get Started',
    ctaHref: '/#contact',
    ctaVariant: 'outline',
  },
  {
    Icon: Mail,
    title: 'Bulk Email',
    tagline: 'Reliable inbox deliverability at any scale',
    description:
      'Send beautifully designed, personalized email campaigns and transactional messages to your entire customer base. With advanced segmentation, automated drip sequences, and detailed analytics, Bulk Email is your most cost-effective channel for detailed customer communication.',
    bullets: [
      'Full HTML email design with reusable templates',
      'Advanced list segmentation and dynamic personalization',
      'Automated drip campaigns and lifecycle workflows',
      'Detailed open rate, click rate, and conversion analytics',
    ],
    panelColor: 'bg-gradient-to-br from-sky-500 to-blue-600',
    ctaLabel: 'Get Started',
    ctaHref: '/#contact',
    ctaVariant: 'outline',
  },
]

const COMPARISON_CARDS: CompCard[] = [
  {
    Icon: MessageCircle,
    name: 'WhatsApp Business API',
    channelColor: 'bg-green-500',
    badge: 'best',
    badgeLabel: 'Best Choice',
    bestFor: 'Conversational marketing, customer support, and high-engagement campaigns',
    engagement: 'Very High',
    richMedia: 'Full Support',
    richMediaNote: 'Images, video, docs, buttons',
    businessSize: 'All business sizes',
    useCases: ['Customer Support', 'Campaigns', 'Lead Nurturing', 'Order Updates'],
    href: '/whatsapp-business-api',
    ctaLabel: 'Learn More',
    ctaVariant: 'primary',
  },
  {
    Icon: Smartphone,
    name: 'RCS Messaging',
    channelColor: 'bg-violet-600',
    badge: 'recommended',
    badgeLabel: 'Recommended',
    bestFor: 'Rich promotional campaigns and interactive product showcases',
    engagement: 'High',
    richMedia: 'Rich Cards',
    richMediaNote: 'Carousels, images, action buttons',
    businessSize: 'Mid-size to enterprise',
    useCases: ['Promotions', 'Product Launches', 'Booking Confirmations'],
    href: '/#contact',
    ctaLabel: 'Get Started',
    ctaVariant: 'outline',
  },
  {
    Icon: Phone,
    name: 'Bulk SMS',
    channelColor: 'bg-blue-500',
    badge: 'best',
    badgeLabel: 'Best Choice',
    bestFor: 'OTP delivery, transactional alerts, and time-sensitive notifications',
    engagement: 'High',
    richMedia: 'Text Only',
    richMediaNote: 'Universal — every phone',
    businessSize: 'All business sizes',
    useCases: ['OTP Delivery', 'Reminders', 'Payment Alerts', 'Notifications'],
    href: '/#contact',
    ctaLabel: 'Get Started',
    ctaVariant: 'outline',
  },
  {
    Icon: Mail,
    name: 'Bulk Email',
    channelColor: 'bg-sky-500',
    badge: 'specific',
    badgeLabel: 'Ideal for Campaigns',
    bestFor: 'Newsletters, detailed campaigns, and long-form customer communication',
    engagement: 'Moderate',
    richMedia: 'Full HTML',
    richMediaNote: 'Images, rich design, media',
    businessSize: 'All business sizes',
    useCases: ['Newsletters', 'Drip Campaigns', 'Onboarding', 'Offers'],
    href: '/#contact',
    ctaLabel: 'Get Started',
    ctaVariant: 'outline',
  },
]

const MSG_USE_CASES: UseCase[] = [
  {
    Icon: Megaphone,
    title: 'Promotional Campaigns',
    description:
      'Launch targeted campaigns across WhatsApp, RCS, SMS, and Email to reach customers with offers, product launches, and seasonal deals that drive real sales.',
    flow: ['Campaign', 'All Channels', 'Customer Engages'],
  },
  {
    Icon: Bell,
    title: 'Transactional Notifications',
    description:
      'Send instant order confirmations, payment receipts, booking notifications, and account updates — automated messages customers need and expect.',
    flow: ['Trigger', 'Message Sent', 'Confirmed'],
  },
  {
    Icon: Shield,
    title: 'OTP & Verification',
    description:
      'Deliver one-time passwords and account verification codes instantly via SMS — with industry-leading delivery speed and reliable worldwide coverage.',
    flow: ['Request', 'OTP via SMS', 'Verified'],
  },
  {
    Icon: Users,
    title: 'Customer Engagement',
    description:
      'Re-engage inactive customers, run loyalty programs, and send personalized content that keeps your brand top-of-mind and customers coming back.',
    flow: ['Segment', 'Message', 'Response'],
  },
  {
    Icon: Package,
    title: 'Order & Delivery Updates',
    description:
      'Keep customers informed at every step of their order journey — from confirmation to dispatch to delivery — without any manual effort from your team.',
    flow: ['Order', 'Update Sent', 'Delivered'],
  },
  {
    Icon: Star,
    title: 'Customer Feedback',
    description:
      'Collect post-purchase reviews and survey responses automatically through WhatsApp or SMS to improve your products and customer experience continuously.',
    flow: ['Post-purchase', 'Survey Sent', 'Captured'],
  },
]

const MSG_STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Business Consultation',
    description:
      'We start by understanding your business goals, customer base, and communication needs — so we recommend the right channels and strategy for your audience.',
  },
  {
    Icon: Target,
    number: 2,
    title: 'Channel Selection',
    description:
      'Based on your audience and use case, we guide you in selecting the messaging channels that deliver the best results — WhatsApp, RCS, SMS, Email, or a combination.',
  },
  {
    Icon: Settings,
    number: 3,
    title: 'Platform Setup & Integration',
    description:
      'Our team handles the technical setup, API integration, and platform configuration — getting your messaging infrastructure ready to send in a matter of days.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Campaign Launch & Optimization',
    description:
      'We help you send your first campaign, monitor delivery and engagement, and continuously optimize performance to improve results over time.',
  },
]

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
  'inline-flex items-center gap-2 rounded-xl border border-slate-200',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-all duration-200',
  'hover:border-blue-300 hover:text-blue-700',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
].join(' ')

/* ─── Comparison badge & engagement look-ups ─────────────────────────────── */

const BADGE_STYLES = {
  best:        { pill: 'border-emerald-200 bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  recommended: { pill: 'border-blue-200 bg-blue-50 text-blue-700',         dot: 'bg-blue-500'    },
  specific:    { pill: 'border-amber-200 bg-amber-50 text-amber-700',       dot: 'bg-amber-500'   },
} as const

const ENGAGEMENT_COLORS: Record<string, string> = {
  'Very High': 'bg-emerald-100 text-emerald-700',
  'High':      'bg-blue-100 text-blue-700',
  'Moderate':  'bg-amber-100 text-amber-700',
}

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

/* ─── Message flow preview ───────────────────────────────────────────────── */

const MSG_FLOW_STYLES = [
  { pill: 'border-slate-200 bg-slate-100 text-slate-700', dot: 'bg-slate-400' },
  { pill: 'border-blue-100 bg-blue-50 text-blue-700',     dot: 'bg-blue-500'  },
  { pill: 'border-emerald-100 bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
] as const

function MsgFlow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
      {steps.map((step, i) => {
        const style = MSG_FLOW_STYLES[Math.min(i, MSG_FLOW_STYLES.length - 1)]!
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
        'hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_20px_48px_rgba(37,99,235,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-blue-50 to-indigo-50 ring-1 ring-blue-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {benefit.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{benefit.description}</p>
    </div>
  )
}

/* ─── Channel components ─────────────────────────────────────────────────── */

function MsgChannelPanel({ channel }: { channel: Channel }) {
  const { Icon } = channel
  return (
    <div
      className={[
        'relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl p-10 lg:min-h-[360px]',
        channel.panelColor,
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
            'bg-white/15 ring-1 ring-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.14)]',
          ].join(' ')}
        >
          <Icon className="h-8 w-8 text-white" strokeWidth={1.5} />
        </div>
        <p className="text-base font-semibold text-white">{channel.title}</p>
        <p className="mt-1.5 text-sm text-white/60">{channel.tagline}</p>
      </div>
    </div>
  )
}

function MsgChannelBlock({ channel, index }: { channel: Channel; index: number }) {
  const { Icon } = channel
  const isTextLeft = index % 2 === 0

  const channelCtaPrimary = [
    'group inline-flex items-center gap-2 rounded-xl',
    'bg-gradient-to-r from-blue-600 to-indigo-600',
    'px-6 py-3 text-sm font-semibold text-white shadow-sm',
    'transition-all duration-200 hover:from-blue-700 hover:to-indigo-700',
    'hover:shadow-[0_6px_20px_rgba(37,99,235,0.35)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
  ].join(' ')

  const channelCtaOutline = [
    'group inline-flex items-center gap-2 rounded-xl border border-slate-200',
    'px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm',
    'transition-all duration-200 hover:border-blue-300 hover:text-blue-700',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
  ].join(' ')

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={isTextLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-gradient-to-br from-blue-50 to-indigo-50 ring-1 ring-blue-100',
          ].join(' ')}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
        </div>
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          {channel.title}
        </h3>
        <p className="mb-7 max-w-[44ch] text-base leading-[1.8] text-slate-600">
          {channel.description}
        </p>
        <ul className="mb-7 space-y-3">
          {channel.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-slate-600"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-500"
                aria-hidden="true"
                strokeWidth={2}
              />
              {bullet}
            </li>
          ))}
        </ul>
        <Link
          href={channel.ctaHref}
          className={channel.ctaVariant === 'primary' ? channelCtaPrimary : channelCtaOutline}
        >
          {channel.ctaLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
      <div className={`self-stretch ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}>
        <MsgChannelPanel channel={channel} />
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
        'hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_20px_48px_rgba(37,99,235,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-blue-50 to-indigo-50 ring-1 ring-blue-100',
          'transition-transform duration-200 ease-out group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {useCase.title}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{useCase.description}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="mb-2.5 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
          Message Journey
        </p>
        <MsgFlow steps={useCase.flow} />
      </div>
    </div>
  )
}

/* ─── Comparison card ────────────────────────────────────────────────────── */

function ComparisonCard({ card }: { card: CompCard }) {
  const { Icon } = card
  const badge     = BADGE_STYLES[card.badge]
  const engColor  = ENGAGEMENT_COLORS[card.engagement] ?? 'bg-slate-100 text-slate-700'

  const cardCtaPrimary = [
    'group/btn mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl',
    'bg-gradient-to-r from-blue-600 to-indigo-600',
    'px-4 py-2.5 text-sm font-semibold text-white shadow-sm',
    'transition-all duration-200 hover:from-blue-700 hover:to-indigo-700',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
  ].join(' ')

  const cardCtaOutline = [
    'group/btn mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl',
    'border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700',
    'transition-all duration-200 hover:border-blue-300 hover:text-blue-700',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
  ].join(' ')

  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_20px_48px_rgba(37,99,235,0.09),0_6px_12px_rgba(0,0,0,0.05)]',
      ].join(' ')}
    >
      {/* Header */}
      <div className="mb-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.channelColor} shadow-sm`}
            aria-hidden="true"
          >
            <Icon className="h-5 w-5 text-white" strokeWidth={2} />
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold ${badge.pill}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} aria-hidden="true" />
            {card.badgeLabel}
          </span>
        </div>
        <h3 className="mb-2 text-[0.9375rem] font-bold leading-snug text-slate-900">
          {card.name}
        </h3>
        <p className="text-sm leading-relaxed text-slate-500">{card.bestFor}</p>
      </div>

      {/* Details */}
      <div className="mb-5 flex-1 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500">Engagement</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${engColor}`}>
            {card.engagement}
          </span>
        </div>
        <div className="flex items-start justify-between gap-2">
          <span className="shrink-0 text-xs font-medium text-slate-500">Rich Media</span>
          <span className="text-right text-xs text-slate-700">
            <span className="font-semibold">{card.richMedia}</span>
            <span className="ml-1 text-slate-500">· {card.richMediaNote}</span>
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500">Business Size</span>
          <span className="text-right text-xs font-semibold text-slate-700">
            {card.businessSize}
          </span>
        </div>
      </div>

      {/* Use cases chips */}
      <div className="mb-5 border-t border-slate-100 pt-4">
        <p className="mb-2 text-[0.625rem] font-semibold uppercase tracking-widest text-slate-500">
          Typical Use Cases
        </p>
        <div className="flex flex-wrap gap-1.5">
          {card.useCases.map((uc) => (
            <span
              key={uc}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.6875rem] font-medium text-slate-600"
            >
              {uc}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Link
        href={card.href}
        className={card.ctaVariant === 'primary' ? cardCtaPrimary : cardCtaOutline}
      >
        {card.ctaLabel}
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

/* ─── Step card ──────────────────────────────────────────────────────────── */

function MsgStepCard({ step, isLast }: { step: Step; isLast: boolean }) {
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
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-blue-200 to-slate-100 lg:hidden"
        />
      )}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)] ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100/80',
          'bg-gradient-to-b from-white to-slate-50/40 p-7',
          'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
          'hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_16px_40px_rgba(37,99,235,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-gradient-to-br from-blue-50 to-indigo-50 ring-1 ring-blue-100',
            'transition-transform duration-200 ease-out group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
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

/* ─── Hero Visualization ─────────────────────────────────────────────────── */

/* ─── Hero Illustration — "Unified Omnichannel Messaging Platform" Ecosystem Diagram ─
 *
 * Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("Unified Omnichannel
 * Messaging Platform") connected to 6 satellites (WhatsApp, SMS, Email,
 * RCS, Voice, Analytics Dashboard). The brief's story (one customer's
 * message flowing through the platform out across every channel, then
 * back in as analytics) is told via a small customer badge feeding the
 * hub, per-node delivery/notification badges, and 3 value-prop widgets
 * (Omnichannel, Reliable, Interactive) — content only, no invented usage
 * numbers (Sprint 35.4A).
 */

const MSG_DIAGRAM_CSS = `
  .msg-n1,.msg-n2,.msg-n3,.msg-n4,.msg-n5,.msg-n6,.msg-hub,.msg-w1,.msg-w2,.msg-w3,.msg-ring{will-change:transform}
  .msg-n1{animation:msg-float 4.2s ease-in-out infinite 0s}
  .msg-n2{animation:msg-float 4.5s ease-in-out infinite .5s}
  .msg-n3{animation:msg-float 4.7s ease-in-out infinite 1s}
  .msg-n4{animation:msg-float 4.1s ease-in-out infinite 1.5s}
  .msg-n5{animation:msg-float 4.6s ease-in-out infinite 2s}
  .msg-n6{animation:msg-float 4.3s ease-in-out infinite 2.5s}
  @keyframes msg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .msg-hub{animation:msg-hub-float 5.2s ease-in-out infinite}
  @keyframes msg-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .msg-w1{animation:msg-float 4.4s ease-in-out infinite 0s}
  .msg-w2{animation:msg-float 4.6s ease-in-out infinite .7s}
  .msg-w3{animation:msg-float 4.8s ease-in-out infinite 1.4s}
  .msg-ring{transform-origin:280px 240px;animation:msg-ring-spin 22s linear infinite}
  @keyframes msg-ring-spin{to{transform:rotate(360deg)}}
  .msg-ln{stroke-dasharray:5 7;animation:msg-march 1.7s linear infinite}
  @keyframes msg-march{to{stroke-dashoffset:-16}}
  .msg-glow{animation:msg-glow-pulse 3.2s ease-in-out infinite}
  @keyframes msg-glow-pulse{0%,100%{opacity:0.18}50%{opacity:0.46}}
  .msg-notify{animation:msg-notify-pulse 2.2s ease-in-out infinite}
  @keyframes msg-notify-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
  .msg-p1{offset-path:path('M 280,198 L 280,56');animation:msg-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .msg-p2{offset-path:path('M 338,210 Q 396,158 452,126');animation:msg-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite .43s}
  .msg-p3{offset-path:path('M 338,270 Q 396,322 454,354');animation:msg-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite .86s}
  .msg-p4{offset-path:path('M 280,282 L 280,422');animation:msg-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 1.29s}
  .msg-p5{offset-path:path('M 222,270 Q 164,322 104,354');animation:msg-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 1.72s}
  .msg-p6{offset-path:path('M 222,210 Q 164,158 104,126');animation:msg-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 2.15s}
  @keyframes msg-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media (prefers-reduced-motion: reduce) {
    .msg-n1,.msg-n2,.msg-n3,.msg-n4,.msg-n5,.msg-n6,.msg-hub,.msg-w1,.msg-w2,.msg-w3,.msg-ring,.msg-notify{animation:none;will-change:auto}
    .msg-ln{animation:none;stroke-dasharray:none}
    .msg-glow{animation:none;opacity:0.24}
    .msg-p1,.msg-p2,.msg-p3,.msg-p4,.msg-p5,.msg-p6{display:none}
  }
`

type MsgNode = {
  className: string
  x: number
  y: number
  w: number
  title: string
  subtitle: string
  accent: string
  iconBg: string
  glyph: React.ReactNode
  badge?: React.ReactNode
}

function MsgSatelliteNode({ node }: { node: MsgNode }) {
  const { x, y, w, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 18
  const iconCy = y + 22
  return (
    <g className={node.className}>
      <rect x={x} y={y} width={w} height="44" rx="12" fill="white" fillOpacity="0.94" filter="url(#msg-shadow)" />
      <rect x={x} y={y} width="3" height="44" rx="1.5" fill={accent} />
      <rect x={x} y={y} width={w} height="44" rx="12" fill="none" stroke={accent} strokeOpacity="0.10" strokeWidth="1.5" />
      <circle cx={iconCx} cy={iconCy} r="8" fill={iconBg} />
      <g transform={`translate(${iconCx}, ${iconCy})`} style={{ color: accent }}>{glyph}</g>
      <text x={x + 32} y={y + 18} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">
        {title}
      </text>
      <text x={x + 32} y={y + 32} fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">
        {subtitle}
      </text>
      {badge}
    </g>
  )
}

function MsgDeliveredBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#msg-widget-shadow)" />
      <circle r="9" fill="none" stroke="#16a34a" strokeOpacity="0.2" strokeWidth="1" />
      <path d="M -4.5,0 L -1.8,2.6 L 2.5,-2.8" fill="none" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -1,0 L 1.7,2.6 L 6,-2.8" fill="none" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function MsgNotifyBadge({ cx, cy, count }: { cx: number; cy: number; count: string }) {
  return (
    <g transform={`translate(${cx}, ${cy})`} className="msg-notify">
      <circle r="8" fill="#f59e0b" />
      <text textAnchor="middle" dy="2.8" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="8" fontWeight="700">{count}</text>
    </g>
  )
}

function MsgCustomerBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#msg-widget-shadow)" />
      <circle r="9" fill="none" stroke="#64748b" strokeOpacity="0.18" strokeWidth="1" />
      <circle cx="0" cy="-2.2" r="2.6" fill="none" stroke="#475569" strokeWidth="1.2" />
      <path d="M -4.6,5 C -4.6,1.2 -2.4,-0.6 0,-0.6 C 2.4,-0.6 4.6,1.2 4.6,5" fill="none" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  )
}

/* ─── Node glyphs — simple line-art, currentColor so one glyph serves every accent ─ */

const MsgWhatsAppGlyph = (
  <path
    d="M -5,-3.5 h10 a2.5,2.5 0 0 1 2.5,2.5 v3.5 a2.5,2.5 0 0 1 -2.5,2.5 h-5.5 l-3,2.3 v-2.3 h-1.5 a2.5,2.5 0 0 1 -2.5,-2.5 v-3.5 a2.5,2.5 0 0 1 2.5,-2.5 z"
    fill="currentColor"
  />
)

const MsgSmsGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="-5" y="-6" width="10" height="12" rx="2.5" />
    <circle cx="0" cy="4" r="1" fill="currentColor" strokeWidth="0" />
    <line x1="-3" y1="-3" x2="3" y2="-3" strokeWidth="0.9" strokeOpacity="0.6" />
  </g>
)

const MsgEmailGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="-7" y="-5" width="14" height="10" rx="1.5" />
    <path d="M -7,-5 L 0,1 L 7,-5" strokeLinejoin="round" />
  </g>
)

const MsgRcsGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="-4.5" y="-3.5" width="13" height="11" rx="2" />
    <rect x="-6.5" y="-5.5" width="13" height="11" rx="2" strokeWidth="0.9" strokeOpacity="0.45" />
    <line x1="-6.5" y1="-1.5" x2="2.5" y2="-1.5" strokeWidth="0.9" strokeOpacity="0.6" />
    <line x1="-6.5" y1="1" x2="-0.5" y2="1" strokeWidth="0.9" strokeOpacity="0.4" />
  </g>
)

const MsgVoiceGlyph = (
  <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <rect x="-2" y="-5.5" width="4" height="7" rx="2" fill="currentColor" strokeWidth="0" />
    <path d="M -4.3,-1.5 Q -4.3,3.5 0,3.5 Q 4.3,3.5 4.3,-1.5" />
    <line x1="0" y1="3.5" x2="0" y2="5.8" />
  </g>
)

const MsgAnalyticsGlyph = (
  <g fill="currentColor">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

/* ─── Satellite node definitions (clockwise from top, following the channel flow) ─ */

const MSG_NODES: MsgNode[] = [
  {
    className: 'msg-n1',
    x: 224, y: 12, w: 112,
    title: 'WhatsApp',
    subtitle: 'Business API',
    accent: '#25D366',
    iconBg: '#f0fdf4',
    glyph: MsgWhatsAppGlyph,
    badge: <MsgDeliveredBadge cx={328} cy={10} />,
  },
  {
    className: 'msg-n2',
    x: 398, y: 82, w: 114,
    title: 'Bulk SMS',
    subtitle: 'Global reach',
    accent: '#3b82f6',
    iconBg: '#eff6ff',
    glyph: MsgSmsGlyph,
  },
  {
    className: 'msg-n3',
    x: 398, y: 352, w: 114,
    title: 'Bulk Email',
    subtitle: 'Every network',
    accent: '#0ea5e9',
    iconBg: '#f0f9ff',
    glyph: MsgEmailGlyph,
    badge: <MsgNotifyBadge cx={505} cy={350} count="2" />,
  },
  {
    className: 'msg-n4',
    x: 224, y: 422, w: 112,
    title: 'RCS Messaging',
    subtitle: 'Rich media',
    accent: '#8b5cf6',
    iconBg: '#f5f3ff',
    glyph: MsgRcsGlyph,
  },
  {
    className: 'msg-n5',
    x: 46, y: 352, w: 114,
    title: 'Voice',
    subtitle: 'AI-powered calls',
    accent: '#d97706',
    iconBg: '#fffbeb',
    glyph: MsgVoiceGlyph,
  },
  {
    className: 'msg-n6',
    x: 46, y: 82, w: 114,
    title: 'Analytics Dashboard',
    subtitle: 'Customer timeline',
    accent: '#0d9488',
    iconBg: '#f0fdfa',
    glyph: MsgAnalyticsGlyph,
  },
]

const MSG_CONNECTORS = [
  'M 280,198 L 280,56',
  'M 338,210 Q 396,158 452,126',
  'M 338,270 Q 396,322 454,354',
  'M 280,282 L 280,422',
  'M 222,270 Q 164,322 104,354',
  'M 222,210 Q 164,158 104,126',
]

function MsgStatWidget({
  className, x, y, accent, label, value, caption, valueSize = 20,
}: {
  className: string; x: number; y: number; accent: string; label: string; value: string; caption: string; valueSize?: number
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width="130" height="68" rx="11" fill="white" fillOpacity="0.92" filter="url(#msg-widget-shadow)" />
      <rect x={x} y={y} width="3" height="68" rx="1.5" fill={accent} />
      <rect x={x} y={y} width="130" height="68" rx="11" fill="none" stroke={accent} strokeOpacity="0.14" strokeWidth="1.2" />
      <rect x={x + 1} y={y + 1} width="128" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
      <text x={x + 12} y={y + 21} fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">{label}</text>
      <text x={x + 12} y={y + 46} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize={valueSize} fontWeight="800">{value}</text>
      <text x={x + 12} y={y + 60} fill={accent} fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">{caption}</text>
    </g>
  )
}

function HeroVisualization() {
  return (
    <figure
      role="img"
      aria-label="Unified Omnichannel Messaging Platform ecosystem diagram: one customer conversation flowing into the platform at the center, connected to WhatsApp, SMS, Email, RCS, Voice, and Analytics Dashboard channels — highlighting omnichannel reach, reliable delivery, and interactive engagement"
      className="relative mx-auto w-full max-w-[560px] select-none"
    >
      <svg viewBox="0 0 560 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{MSG_DIAGRAM_CSS}</style>
          <linearGradient id="msg-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="msg-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <filter id="msg-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="msg-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#2563eb" floodOpacity="0.28" />
          </filter>
          <filter id="msg-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.10" />
          </filter>
          <filter id="msg-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="msg-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <pattern id="msg-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.7" fill="#e2e8f0" />
          </pattern>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect x="0" y="0" width="560" height="480" fill="url(#msg-dots)" />
        <ellipse cx="280" cy="240" rx="135" ry="135" fill="#2563eb" className="msg-glow" filter="url(#msg-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="msg-ring" cx="280" cy="240" r="112" fill="none" stroke="#93c5fd" strokeOpacity="0.20" strokeWidth="1.2" strokeDasharray="7 18" />

        {/* Connector spokes — colored per channel, one flowing conversation reaching every node */}
        {MSG_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={MSG_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="msg-ln" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered (the single customer message reaching every channel) */}
        {MSG_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`msg-p${i + 1}`} filter="url(#msg-dg)" />
        ))}

        {/* Satellite nodes */}
        {MSG_NODES.map((node) => (
          <MsgSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "Unified Omnichannel Messaging Platform" */}
        <g className="msg-hub">
          <rect x="186" y="198" width="188" height="84" rx="16" fill="url(#msg-hub-grad)" filter="url(#msg-hub-shadow)" />
          <rect x="186" y="198" width="188" height="84" rx="16" fill="url(#msg-hub-shine)" />
          <rect x="186" y="198" width="188" height="84" rx="16" fill="none" stroke="rgba(255,255,255,0.20)" strokeWidth="1.2" />
          <rect x="200" y="208" width="28" height="16" rx="8" fill="rgba(255,255,255,0.22)" />
          <text x="214" y="220" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="0.5">MSG</text>
          <text x="280" y="246" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">Unified Omnichannel</text>
          <text x="280" y="265" textAnchor="middle" fill="rgba(255,255,255,0.62)" fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="0.5">MESSAGING PLATFORM</text>
        </g>

        {/* Customer badge — one conversation feeding the platform from every direction */}
        <MsgCustomerBadge cx={280} cy={152} />

        {/* Floating stat widgets — reuses this page's own established delivery/engagement stats */}
        <MsgStatWidget className="msg-w1" x={4} y={4} accent="#2563eb" label="Communication" value="Omnichannel" valueSize={14} caption="Every channel unified" />
        <MsgStatWidget className="msg-w2" x={426} y={4} accent="#7c3aed" label="Reliability" value="Reliable" valueSize={18} caption="Consistent delivery" />
        <MsgStatWidget className="msg-w3" x={4} y={408} accent="#f59e0b" label="Engagement" value="Interactive" valueSize={13} caption="Richer conversations" />
      </svg>
    </figure>
  )
}

/* ─── Page sections ──────────────────────────────────────────────────────── */

function MsgHeroSection() {
  return (
    <section
      aria-labelledby="msg-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-blue-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-indigo-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="py-20 lg:py-28">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5">
              <Zap className="h-4 w-4 text-blue-600" aria-hidden="true" strokeWidth={2} />
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Omnichannel Messaging Solutions
              </span>
            </div>

            <h1
              id="msg-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Reach Your Customers Through Every Messaging Channel
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Connect with your customers using WhatsApp Business API, RCS Messaging, Bulk SMS,
              and Bulk Email — all from a unified business communication platform.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href="#msg-channels" className={btnSecondary}>
                Explore Channels
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: 'Omnichannel', label: 'WhatsApp, SMS, Email, RCS & Voice' },
                { value: 'Reliable', label: 'Consistent delivery infrastructure' },
                { value: 'Unified', label: 'One platform, every channel' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-blue-600">{s.value}</p>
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

function MsgWhatIsSection() {
  return (
    <section
      id="msg-what-is"
      aria-labelledby="msg-what-is-heading"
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
              id="msg-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What is Omnichannel Messaging?
            </h2>
            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.8]">
                Omnichannel messaging means reaching your customers through every channel they
                use — WhatsApp, RCS, SMS, or Email — from a single platform. Instead of
                managing separate tools for each channel, your business sends, tracks, and
                optimizes all messages in one place.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.8]">
                The result is better customer engagement, higher delivery rates, and a
                consistent brand experience at every touchpoint. Your team saves time, customers
                get the right message on the right channel, and your business gains the
                flexibility to choose the best channel for every situation. When combined with{' '}
                <Link
                  href="/ai-solutions"
                  className="font-semibold text-blue-600 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
                >
                  AI Solutions
                </Link>
                , your messaging can be fully automated and personalized at scale.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Channels Covered
            </p>
            <div className="space-y-3">
              {[
                {
                  label: 'WhatsApp Business API',
                  sub: '2 billion+ users worldwide',
                  color: 'bg-green-100 text-green-700',
                },
                {
                  label: 'RCS Messaging',
                  sub: 'Rich media on Android native',
                  color: 'bg-violet-100 text-violet-700',
                },
                {
                  label: 'Bulk SMS',
                  sub: 'Every phone, every network',
                  color: 'bg-blue-100 text-blue-700',
                },
                {
                  label: 'Bulk Email',
                  sub: 'Reliable inbox delivery',
                  color: 'bg-sky-100 text-sky-700',
                },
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
            <div className="mt-6 rounded-xl bg-blue-50 p-4 text-center">
              <p className="text-sm font-semibold text-blue-700">
                One Platform · Four Channels · Complete Reach
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MsgBenefitsSection() {
  return (
    <section
      aria-labelledby="msg-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Business Benefits"
          headingId="msg-benefits-heading"
          heading="Why Businesses Choose Omnichannel Messaging"
          description="Six proven ways omnichannel business messaging helps you grow faster, engage customers more effectively, and reduce the cost of customer communication."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {MSG_BENEFITS.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MsgChannelsSection() {
  return (
    <section
      id="msg-channels"
      aria-labelledby="msg-channels-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Messaging Channels"
          headingId="msg-channels-heading"
          heading="Four Powerful Channels. One Unified Platform."
          description="Each channel serves a different customer need. Together, they give your business complete messaging reach — no customer left unreached."
        />
        <div className="space-y-20 lg:space-y-28">
          {MSG_CHANNELS.map((channel, i) => (
            <MsgChannelBlock key={channel.title} channel={channel} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MsgUseCasesSection() {
  return (
    <section
      aria-labelledby="msg-use-cases-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Real Business Use Cases"
          headingId="msg-use-cases-heading"
          heading="Omnichannel Messaging Across Industries"
          description="From promotional campaigns to transactional alerts, see how businesses use omnichannel messaging to deliver the right message at the right moment."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MSG_USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.title} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MsgComparisonSection() {
  return (
    <section
      id="msg-comparison"
      aria-labelledby="msg-comparison-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Channel Comparison"
          headingId="msg-comparison-heading"
          heading="Choose the Right Messaging Channel"
          description="Each channel has a different strength. Find the one that fits your business goal in under 15 seconds."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {COMPARISON_CARDS.map((card) => (
            <ComparisonCard key={card.name} card={card} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">
          Need expert guidance on which channel to start with?{' '}
          <Link
            href="/contact"
            className="font-semibold text-blue-600 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
          >
            Talk to our team
          </Link>{' '}
          — we will help you build the right messaging strategy.
        </p>
      </div>
    </section>
  )
}

function MsgGetStartedSection() {
  return (
    <section
      aria-labelledby="msg-get-started-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Help You Get Started"
          headingId="msg-get-started-heading"
          heading="From Onboarding to First Message in Days"
          description="We handle the setup, integration, and optimization so you can focus on connecting with your customers and growing your business."
        />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute hidden h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent lg:block"
            style={{ top: '1.5rem', left: '12.5%', right: '12.5%' }}
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:items-stretch lg:gap-6">
            {MSG_STEPS.map((step, i) => (
              <MsgStepCard key={step.number} step={step} isLast={i === MSG_STEPS.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MsgCtaSection() {
  return (
    <GradientCta
      headingId="msg-cta-heading"
      eyebrow="Omnichannel Messaging"
      heading="Ready to Reach Customers Across Every Channel?"
      description="Build stronger customer relationships with a unified messaging strategy across WhatsApp, RCS, SMS, and email — powered by Tekmorise."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'Explore Channels', href: '#msg-channels' }}
      footnote={
        <>
          Choose the right messaging strategy with expert guidance and end-to-end implementation
          support.
          <br />
          <Link href="/solutions/retail" className="font-medium text-white underline-offset-2 hover:underline">
            Omnichannel messaging for retail &rarr;
          </Link>
        </>
      }
    />
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function MessagingSolutionsPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'Omnichannel Messaging Solutions', url: MESSAGING_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'Omnichannel Messaging Solutions',
          description: MESSAGING_SEO.description,
          url: MESSAGING_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb
          items={[{ label: 'Products', href: '/products' }, { label: 'Omnichannel Messaging Solutions' }]}
        />
        <MsgHeroSection />
        <RevealSection>
          <MsgWhatIsSection />
        </RevealSection>
        <RevealSection>
          <MsgBenefitsSection />
        </RevealSection>
        <RevealSection>
          <MsgChannelsSection />
        </RevealSection>
        <RevealSection>
          <MsgUseCasesSection />
        </RevealSection>
        <RevealSection>
          <MsgComparisonSection />
        </RevealSection>
        <RevealSection>
          <MsgGetStartedSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions
            slugs={['ai-solutions', 'cloud-telephony', 'crm']}
          />
        </RevealSection>
        <MsgCtaSection />
      </main>
    </>
  )
}
