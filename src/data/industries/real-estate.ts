import {
  Building2,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  Workflow,
  Layers,
  MessageSquare,
  Clock,
  Repeat,
  CalendarClock,
  CalendarCheck,
  Handshake,
  Target,
  BarChart3,
  Megaphone,
  Wallet,
  Send,
  TrendingUp,
  Zap,
  ThumbsUp,
  Gauge,
  Star,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { RealEstateEcosystemIllustration } from './illustrations/RealEstateEcosystemIllustration'

/* ─── Theme (emerald/green — Real Estate brand accent) ────────────────────── */

const REAL_ESTATE_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-emerald-100',
  badgeBg: 'bg-emerald-50',
  badgeIconColor: 'text-emerald-600',
  badgeTextColor: 'text-emerald-700',
  heroBlobPrimary: 'bg-emerald-50/70',
  heroBlobSecondary: 'bg-green-50/60',
  buttonPrimaryGradient: 'from-emerald-500 to-green-500',
  buttonPrimaryHover: 'hover:from-emerald-600 hover:to-green-600',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(16,185,129,0.40)]',
  buttonFocusRing: 'focus-visible:ring-emerald-500',
  buttonSecondaryHover: 'hover:border-emerald-300 hover:text-emerald-700',
  iconBg: 'bg-emerald-50',
  iconRing: 'ring-emerald-100',
  iconText: 'text-emerald-700',
  cardHoverBorder: 'hover:border-emerald-100',
  linkText: 'text-emerald-700',
  linkHoverText: 'group-hover:text-emerald-800',
  relatedActiveBorder: 'border-emerald-200',
  relatedActiveBg: 'bg-emerald-50/40',
  relatedIconBg: 'bg-emerald-100',
  relatedIconRing: 'ring-emerald-200',
  relatedIconText: 'text-emerald-600',
  relatedBadgeBg: 'bg-emerald-700',
  ctaGradient: 'from-emerald-500 via-green-500 to-emerald-600',
  ctaButtonText: 'text-emerald-600',
  ctaButtonHoverBg: 'hover:bg-emerald-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-emerald-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const REAL_ESTATE_INDUSTRY: IndustryConfig = {
  slug: 'real-estate',
  name: 'Real Estate',
  breadcrumbLabel: 'Real Estate Industry',
  theme: REAL_ESTATE_THEME,

  seo: {
    title: 'Real Estate Solutions — AI-Powered Lead Communication',
    description:
      'Help real estate businesses automate lead management, property inquiries, site visit scheduling, and customer follow-ups with AI-powered automation.',
    canonical: '/solutions/real-estate',
  },

  hero: {
    eyebrowIcon: Building2,
    eyebrowLabel: 'Real Estate Industry Solutions',
    title: 'Smart Communication & Automation Solutions for Real Estate Businesses',
    description:
      'Tekmorise helps real estate businesses automate lead management, respond to property inquiries faster, schedule site visits, and keep customers engaged throughout the sales journey.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Real Estate Solutions', href: '#real-estate-solutions' },
    Illustration: RealEstateEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Real Estate Businesses Face Today',
    description:
      'Real estate sales teams manage high enquiry volumes, long sales cycles, and coordination across brokers and projects. These are the gaps that make it difficult to respond fast and convert leads consistently.',
    items: [
      {
        Icon: MessageSquare,
        title: 'High Volume of Property Inquiries',
        description:
          'Property listings generate a large number of enquiries across calls, web forms, and messaging apps, making it difficult for sales teams to track and respond to every lead.',
      },
      {
        Icon: Clock,
        title: 'Slow Lead Response',
        description:
          'Delayed responses to property enquiries increase the risk of losing prospective buyers to competitors who reply faster.',
      },
      {
        Icon: Repeat,
        title: 'Manual Follow-ups',
        description:
          'Following up with leads at every stage of the sales cycle manually is time-consuming and inconsistent, causing warm leads to go cold.',
      },
      {
        Icon: CalendarClock,
        title: 'Site Visit Scheduling',
        description:
          'Coordinating site visit bookings, confirmations, and reminders manually across multiple projects and sales executives creates scheduling conflicts and no-shows.',
      },
      {
        Icon: Handshake,
        title: 'Broker Coordination',
        description:
          'Managing communication with channel partners and brokers across projects is difficult without a centralised system to track referrals and updates.',
      },
      {
        Icon: Users,
        title: 'Customer Nurturing',
        description:
          'Keeping prospective buyers engaged with relevant project updates and offers over a long sales cycle is difficult to manage manually at scale.',
      },
      {
        Icon: Target,
        title: 'Missed Opportunities',
        description:
          'Without a structured follow-up and tracking system, sales teams can lose track of active leads and miss opportunities to close deals.',
      },
      {
        Icon: BarChart3,
        title: 'Sales Tracking',
        description:
          'Tracking lead status, site visits, and deal progress across teams and projects is difficult without a centralised view of the sales pipeline.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Real Estate Businesses',
    description:
      'Tekmorise connects your lead sources, sales, and broker touchpoints — WhatsApp, phone, and CRM — into one intelligent platform that automates communication across the entire sales journey.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Engage prospective buyers directly on WhatsApp — the channel they already use daily — for property updates, site visit confirmations, and payment reminders.',
        points: [
          'Send automated property details and project updates on WhatsApp',
          'Confirm site visit bookings and send timely reminders to prospects',
          'Share payment reminders and document requests through a verified business channel',
          'Handle routine property enquiries with quick-reply automation',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise leads, site visit history, and communication logs in one place to give your sales team full visibility into every prospect.',
        points: [
          'Maintain unified lead profiles across projects and communication channels',
          'Track lead status from first enquiry through to site visit and closure',
          'Segment leads by project interest, budget, and engagement stage',
          'Give sales and broker teams visibility into lead history before every interaction',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine property enquiries and qualify leads automatically, any time a prospect reaches out.',
        points: [
          'Resolve common property and project queries through AI-assisted conversations',
          'Qualify leads automatically based on budget, location, and requirement',
          'Offer round-the-clock enquiry handling across chat and voice channels',
          'Escalate high-intent leads to sales executives automatically',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive sales tasks — follow-ups, site visit reminders, payment notifications — so your sales team can focus on closing deals.',
        points: [
          'Trigger lead follow-up sequences automatically at each sales stage',
          'Automate site visit confirmation and reminder workflows',
          'Schedule payment reminder and document collection notifications',
          'Build multi-step nurturing journeys for long sales cycles',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage inbound property enquiry calls with intelligent routing, IVR menus, and real-time monitoring so no lead call goes unanswered.',
        points: [
          'Route inbound calls to the right sales executive based on project or location',
          'Deploy IVR menus for project enquiries and site visit requests',
          'Monitor call volumes and executive availability in real time',
          'Scale call handling capacity during project launches without additional hardware',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach prospects across WhatsApp, RCS, SMS, and email from a single platform, with unified delivery tracking for every campaign and update you send.',
        points: [
          'Manage all lead communication channels from one centralised platform',
          'Send project launch campaigns and offers based on lead segments',
          'Track message delivery and engagement across every channel',
          'Maintain a consistent communication experience across the sales journey',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Real Estate',
    description:
      'These are the Tekmorise products real estate businesses use to automate lead management, sales communication, and broker coordination.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Reach prospective buyers on WhatsApp for property updates, site visit confirmations, and payment reminders.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise leads, site visit history, and communication logs to give your sales team full visibility into every prospect.',
        href: '/crm',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine property enquiries and qualify leads automatically.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate lead follow-ups, site visit reminders, and payment notification workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Manage property enquiry calls with intelligent routing, IVR menus, and real-time monitoring.',
        href: '/cloud-telephony',
      },
      {
        Icon: Layers,
        color: 'text-cyan-600',
        bg: 'bg-cyan-50',
        title: 'Omnichannel Messaging',
        description:
          'Reach prospects across WhatsApp, RCS, SMS, and email from one unified communication platform.',
        href: '/messaging-solutions',
      },
    ],
  },

  useCases: {
    eyebrow: 'Business Use Cases',
    heading: 'How Real Estate Businesses Use Tekmorise',
    description:
      'From property enquiries to customer feedback — these are the most common ways real estate businesses use Tekmorise to support sales, marketing, and broker operations.',
    items: [
      {
        Icon: MessageSquare,
        title: 'Property Enquiries',
        description:
          'Capture and respond to property enquiries automatically across WhatsApp, phone, and web forms, routing qualified leads to sales executives.',
        tags: ['WhatsApp Business API', 'AI Communication Solutions'],
      },
      {
        Icon: CalendarCheck,
        title: 'Site Visit Booking',
        description:
          'Let prospects book site visits directly through WhatsApp, with automated confirmations and reminders sent ahead of the scheduled visit.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Target,
        title: 'Lead Qualification',
        description:
          'Qualify prospective buyers based on budget, location, and requirement through structured conversations before handing off to sales teams.',
        tags: ['CRM', 'AI Communication Solutions'],
      },
      {
        Icon: Megaphone,
        title: 'Project Launch Campaigns',
        description:
          'Run targeted campaigns for new project launches and offers based on lead segments, location, and past engagement.',
        tags: ['Omnichannel Messaging', 'CRM'],
      },
      {
        Icon: Repeat,
        title: 'Customer Follow-ups',
        description:
          'Automate follow-up sequences after site visits and enquiries to keep prospective buyers engaged throughout the sales cycle.',
        tags: ['Workflow Automation', 'CRM'],
      },
      {
        Icon: Wallet,
        title: 'Payment Reminders',
        description:
          'Send scheduled payment and document submission reminders to buyers at every stage of the booking and possession process.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Handshake,
        title: 'Broker Communication',
        description:
          'Share project updates, inventory availability, and commission details with channel partners and brokers through a centralised system.',
        tags: ['CRM', 'Omnichannel Messaging'],
      },
      {
        Icon: Send,
        title: 'Customer Feedback',
        description:
          'Collect feedback from buyers after site visits and post-possession to understand satisfaction and identify areas for improvement.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Real Estate Businesses Can Expect',
    description:
      'These are the outcomes real estate businesses work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Lead Response',
        description:
          'Respond to property enquiries more quickly by automating routine communication across WhatsApp, voice, and messaging channels.',
      },
      {
        Icon: TrendingUp,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Better Lead Conversion',
        description:
          'Follow up with prospective buyers more consistently and route qualified leads to the right sales executive without manual tracking.',
      },
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Improved Customer Engagement',
        description:
          'Keep prospective buyers engaged with timely updates, reminders, and personalised communication throughout the sales cycle.',
      },
      {
        Icon: Workflow,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Streamlined Sales Process',
        description:
          'Bring lead management, site visit scheduling, and follow-ups together on one platform to simplify day-to-day sales operations.',
      },
      {
        Icon: Gauge,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'Higher Team Productivity',
        description:
          'Free up sales executives from repetitive follow-up and coordination tasks so they can focus on closing deals.',
      },
      {
        Icon: Star,
        color: 'text-teal-600',
        bg: 'bg-teal-50',
        title: 'Better Customer Experience',
        description:
          'Support a smoother buying journey with consistent communication from first enquiry through to possession.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'crm', 'cloud-telephony'],

  cta: {
    eyebrowLabel: 'Real Estate Industry Solutions',
    title: 'Transform Your Real Estate Sales Communication',
    description:
      'Automate lead management, site visit scheduling, and customer follow-ups for your real estate business with Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#real-estate-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated real estate success support',
  },
}
