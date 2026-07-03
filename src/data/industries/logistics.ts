import {
  Truck,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  Workflow,
  Layers,
  PackageSearch,
  Bell,
  Route,
  Headphones,
  AlertCircle,
  Radio,
  CalendarClock,
  PackageCheck,
  Send,
  Zap,
  ThumbsUp,
  Gauge,
  MapPin,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { LogisticsEcosystemIllustration } from './illustrations/LogisticsEcosystemIllustration'

/* ─── Theme (sky/blue — Logistics brand accent) ──────────────────────────── */

const LOGISTICS_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-sky-100',
  badgeBg: 'bg-sky-50',
  badgeIconColor: 'text-sky-600',
  badgeTextColor: 'text-sky-700',
  heroBlobPrimary: 'bg-sky-50/70',
  heroBlobSecondary: 'bg-blue-50/60',
  buttonPrimaryGradient: 'from-sky-500 to-blue-600',
  buttonPrimaryHover: 'hover:from-sky-600 hover:to-blue-700',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(2,132,199,0.40)]',
  buttonFocusRing: 'focus-visible:ring-sky-500',
  buttonSecondaryHover: 'hover:border-sky-300 hover:text-sky-700',
  iconBg: 'bg-sky-50',
  iconRing: 'ring-sky-100',
  iconText: 'text-sky-700',
  cardHoverBorder: 'hover:border-sky-100',
  linkText: 'text-sky-700',
  linkHoverText: 'group-hover:text-sky-800',
  relatedActiveBorder: 'border-sky-200',
  relatedActiveBg: 'bg-sky-50/40',
  relatedIconBg: 'bg-sky-100',
  relatedIconRing: 'ring-sky-200',
  relatedIconText: 'text-sky-600',
  relatedBadgeBg: 'bg-sky-700',
  ctaGradient: 'from-sky-500 via-blue-600 to-sky-700',
  ctaButtonText: 'text-sky-700',
  ctaButtonHoverBg: 'hover:bg-sky-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-sky-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const LOGISTICS_INDUSTRY: IndustryConfig = {
  slug: 'logistics',
  name: 'Logistics',
  breadcrumbLabel: 'Logistics Industry',
  theme: LOGISTICS_THEME,

  seo: {
    title: 'Logistics Solutions — AI-Powered Delivery Communication',
    description:
      'Help logistics and supply chain businesses automate shipment communication, delivery updates, and fleet coordination with AI-powered automation.',
    canonical: '/solutions/logistics',
  },

  hero: {
    eyebrowIcon: Truck,
    eyebrowLabel: 'Logistics Industry Solutions',
    title: 'Smart Communication & Automation Solutions for Logistics & Supply Chain Businesses',
    description:
      'Tekmorise helps logistics and supply chain businesses automate shipment communication, deliver timely updates, coordinate fleets, and support customers across every stage of the delivery journey.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Logistics Solutions', href: '#logistics-solutions' },
    Illustration: LogisticsEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Logistics Businesses Face Today',
    description:
      'Logistics and supply chain businesses manage high shipment volumes, distributed fleets, and constant customer communication. These are the gaps that make it difficult to keep every delivery on track and every customer informed.',
    items: [
      {
        Icon: PackageSearch,
        title: 'Shipment Tracking Inquiries',
        description:
          'Customers frequently reach out asking for shipment status across calls, messaging apps, and email, creating a high volume of repetitive queries for support teams.',
      },
      {
        Icon: Bell,
        title: 'Delivery Notifications',
        description:
          'Keeping customers informed at every stage of the delivery journey — dispatch, in-transit, out for delivery — is difficult to manage manually at scale.',
      },
      {
        Icon: Route,
        title: 'Fleet Coordination',
        description:
          'Coordinating routes, schedules, and updates across a growing fleet of drivers and vehicles is difficult without a centralised communication system.',
      },
      {
        Icon: Headphones,
        title: 'Customer Support',
        description:
          'Handling delivery queries, complaints, and rescheduling requests at scale is challenging without a system that can manage routine requests efficiently.',
      },
      {
        Icon: AlertCircle,
        title: 'Delayed Updates',
        description:
          'Delays in communicating shipment exceptions or delivery changes to customers can lead to dissatisfaction and an increase in avoidable support enquiries.',
      },
      {
        Icon: Radio,
        title: 'Driver Communication',
        description:
          'Sharing route updates, delivery instructions, and schedule changes with drivers manually is time-consuming and prone to miscommunication.',
      },
      {
        Icon: Workflow,
        title: 'Manual Workflows',
        description:
          'Delivery notifications, proof-of-delivery collection, and customer follow-ups are often handled manually, creating repetitive work across operations teams.',
      },
      {
        Icon: Phone,
        title: 'High Call Volumes',
        description:
          'Peak-season shipment volumes drive high call volumes for tracking and support queries, placing significant strain on customer service teams.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Logistics Businesses',
    description:
      'Tekmorise connects your customer, driver, and operations touchpoints — WhatsApp, phone, and CRM — into one intelligent platform that automates communication across the delivery lifecycle.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Reach customers directly on WhatsApp — the channel they already use daily — for shipment updates, delivery notifications, and proof-of-delivery confirmations.',
        points: [
          'Send automated shipment status and delivery updates on WhatsApp',
          'Share proof-of-delivery confirmations and delivery exception alerts',
          'Notify customers of pickup schedules and rescheduling options',
          'Handle routine tracking and delivery queries with quick-reply automation',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage high call volumes for tracking and delivery queries with intelligent routing, IVR menus, and real-time monitoring.',
        points: [
          'Route inbound calls to the right team based on shipment or query type',
          'Deploy IVR menus for tracking status, delivery rescheduling, and support',
          'Monitor call volumes and agent availability in real time',
          'Scale call handling capacity during peak shipment periods without additional hardware',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise shipment records, customer communication, and support history in one place to support consistent, informed customer service.',
        points: [
          'Maintain unified customer and shipment profiles across every order',
          'Track delivery status, exceptions, and support requests in one system',
          'Segment customers for relevant delivery and service communication',
          'Give support teams visibility into shipment history before every interaction',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive communication tasks — delivery notifications, driver updates, feedback requests — so your operations team can focus on execution.',
        points: [
          'Trigger shipment status and delivery notification messages automatically',
          'Automate driver communication and route update workflows',
          'Schedule proof-of-delivery and feedback collection sequences',
          'Build multi-step notification journeys across the delivery lifecycle',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine tracking and delivery queries around the clock, with clear escalation paths when needed.',
        points: [
          'Resolve common shipment tracking and delivery queries through AI-assisted conversations',
          'Offer round-the-clock query handling across chat and voice channels',
          'Escalate delivery exceptions and complex requests to the right team automatically',
          'Maintain consistent, on-brand responses across every customer interaction',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach customers and drivers across WhatsApp, RCS, SMS, and email from a single platform, with unified delivery tracking for every message you send.',
        points: [
          'Manage all customer and driver communication channels from one platform',
          'Send delivery notifications and updates based on shipment status',
          'Track message delivery across channels for operational recordkeeping',
          'Maintain a consistent communication experience across the delivery journey',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Logistics',
    description:
      'These are the Tekmorise products logistics and supply chain businesses use to automate shipment communication, customer support, and fleet coordination.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Reach customers on WhatsApp for shipment updates, delivery notifications, and proof-of-delivery confirmations.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Manage tracking and delivery queries with intelligent routing, IVR menus, and real-time call monitoring.',
        href: '/cloud-telephony',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise shipment records, customer communication, and support history for consistent, informed service.',
        href: '/crm',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate delivery notifications, driver updates, and feedback collection workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine tracking and delivery queries around the clock.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Layers,
        color: 'text-cyan-600',
        bg: 'bg-cyan-50',
        title: 'Omnichannel Messaging',
        description:
          'Reach customers and drivers across WhatsApp, RCS, SMS, and email from one unified communication platform.',
        href: '/messaging-solutions',
      },
    ],
  },

  useCases: {
    eyebrow: 'Business Use Cases',
    heading: 'How Logistics Businesses Use Tekmorise',
    description:
      'From shipment tracking to internal operations — these are the most common ways logistics and supply chain businesses use Tekmorise to support customers, drivers, and daily operations.',
    items: [
      {
        Icon: PackageSearch,
        title: 'Shipment Tracking',
        description:
          'Let customers check shipment status instantly through WhatsApp or AI-assisted queries without waiting for a support agent.',
        tags: ['WhatsApp Business API', 'AI Communication Solutions'],
      },
      {
        Icon: Bell,
        title: 'Delivery Notifications',
        description:
          'Automatically notify customers at every stage of the delivery journey, from dispatch through to final delivery.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Radio,
        title: 'Driver Communication',
        description:
          'Share route updates, delivery instructions, and schedule changes with drivers through automated, centralised communication.',
        tags: ['Workflow Automation', 'CRM'],
      },
      {
        Icon: Headphones,
        title: 'Customer Support',
        description:
          'Handle tracking queries, delivery complaints, and rescheduling requests faster using AI-assisted responses and intelligent call routing.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: CalendarClock,
        title: 'Pickup Scheduling',
        description:
          'Let customers schedule and confirm pickup requests directly through WhatsApp, with automated reminders ahead of the scheduled time.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: PackageCheck,
        title: 'Proof of Delivery Updates',
        description:
          'Share proof-of-delivery confirmations, including delivery timestamps and recipient details, directly with customers after every drop-off.',
        tags: ['WhatsApp Business API', 'CRM'],
      },
      {
        Icon: Send,
        title: 'Customer Feedback',
        description:
          'Collect feedback from customers after delivery to understand satisfaction and identify areas for service improvement.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: Users,
        title: 'Internal Operations',
        description:
          'Coordinate updates between operations, warehouse, and support teams through a centralised communication and workflow system.',
        tags: ['CRM', 'Omnichannel Messaging'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Logistics Businesses Can Expect',
    description:
      'These are the outcomes logistics and supply chain businesses work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Customer Communication',
        description:
          'Respond to shipment and delivery queries more quickly by automating routine communication across WhatsApp, voice, and messaging channels.',
      },
      {
        Icon: MapPin,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Better Delivery Visibility',
        description:
          'Give customers clear, timely visibility into shipment status at every stage of the delivery journey.',
      },
      {
        Icon: Gauge,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'Improved Operational Efficiency',
        description:
          'Bring shipment communication, driver coordination, and customer support together on one platform to simplify day-to-day operations.',
      },
      {
        Icon: Workflow,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Reduced Support Workload',
        description:
          'Automate repetitive tracking and delivery queries so support teams can focus on exceptions and higher-value requests.',
      },
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Better Customer Satisfaction',
        description:
          'Keep customers informed and supported throughout the delivery journey with consistent, proactive communication.',
      },
      {
        Icon: Truck,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Streamlined Logistics Operations',
        description:
          'Coordinate shipment communication, driver updates, and customer support across one connected platform.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'cloud-telephony', 'workflow-automation'],

  cta: {
    eyebrowLabel: 'Logistics Industry Solutions',
    title: 'Transform Your Logistics Communication',
    description:
      'Automate shipment updates, delivery notifications, and customer support for your logistics business with Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#logistics-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated logistics success support',
  },
}
