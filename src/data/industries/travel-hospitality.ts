import {
  Plane,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  Workflow,
  Layers,
  MessageSquare,
  ClipboardCheck,
  MapPin,
  Headphones,
  XCircle,
  Megaphone,
  Repeat,
  Luggage,
  Send,
  Gift,
  Zap,
  ThumbsUp,
  Gauge,
  TrendingUp,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { TravelHospitalityEcosystemIllustration } from './illustrations/TravelHospitalityEcosystemIllustration'

/* ─── Theme (rose/pink — Travel & Hospitality brand accent) ──────────────── */

const TRAVEL_HOSPITALITY_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-rose-100',
  badgeBg: 'bg-rose-50',
  badgeIconColor: 'text-rose-600',
  badgeTextColor: 'text-rose-700',
  heroBlobPrimary: 'bg-rose-50/70',
  heroBlobSecondary: 'bg-pink-50/60',
  buttonPrimaryGradient: 'from-rose-500 to-pink-500',
  buttonPrimaryHover: 'hover:from-rose-600 hover:to-pink-600',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(244,63,94,0.40)]',
  buttonFocusRing: 'focus-visible:ring-rose-500',
  buttonSecondaryHover: 'hover:border-rose-300 hover:text-rose-700',
  iconBg: 'bg-rose-50',
  iconRing: 'ring-rose-100',
  iconText: 'text-rose-700',
  cardHoverBorder: 'hover:border-rose-100',
  linkText: 'text-rose-700',
  linkHoverText: 'group-hover:text-rose-800',
  relatedActiveBorder: 'border-rose-200',
  relatedActiveBg: 'bg-rose-50/40',
  relatedIconBg: 'bg-rose-100',
  relatedIconRing: 'ring-rose-200',
  relatedIconText: 'text-rose-600',
  relatedBadgeBg: 'bg-rose-700',
  ctaGradient: 'from-rose-500 via-pink-500 to-rose-600',
  ctaButtonText: 'text-rose-600',
  ctaButtonHoverBg: 'hover:bg-rose-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-rose-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const TRAVEL_HOSPITALITY_INDUSTRY: IndustryConfig = {
  slug: 'travel-hospitality',
  name: 'Travel & Hospitality',
  breadcrumbLabel: 'Travel & Hospitality Industry',
  theme: TRAVEL_HOSPITALITY_THEME,

  seo: {
    title: 'Travel & Hospitality — AI-Powered Guest Communication',
    description:
      'Help travel agencies, hotels, resorts, and tour operators automate bookings, guest communication, and travel updates with AI-powered automation.',
    canonical: '/solutions/travel-hospitality',
  },

  hero: {
    eyebrowIcon: Plane,
    eyebrowLabel: 'Travel & Hospitality Industry Solutions',
    title: 'Smart Communication & Automation Solutions for Travel & Hospitality Businesses',
    description:
      'Tekmorise helps travel agencies, hotels, resorts, and tour operators automate bookings, keep guests informed with timely travel updates, and deliver responsive support across every stage of the guest journey.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Travel & Hospitality Solutions', href: '#travel-hospitality-solutions' },
    Illustration: TravelHospitalityEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Travel & Hospitality Businesses Face Today',
    description:
      'Travel agencies, hotels, resorts, and tour operators manage high enquiry volumes, seasonal demand, and guest expectations for responsive service. These are the gaps that make it difficult to deliver a consistent guest experience.',
    items: [
      {
        Icon: MessageSquare,
        title: 'Booking Enquiries',
        description:
          'Travel and hospitality businesses receive a high volume of booking enquiries across calls, messaging apps, and web forms, making it difficult to respond quickly and consistently.',
      },
      {
        Icon: ClipboardCheck,
        title: 'Reservation Confirmations',
        description:
          'Manually confirming bookings and sharing reservation details across multiple properties or travel packages is time-consuming and prone to delays.',
      },
      {
        Icon: MapPin,
        title: 'Travel Updates',
        description:
          'Keeping guests informed about itinerary changes, gate updates, or travel disruptions in real time is difficult to manage manually at scale.',
      },
      {
        Icon: Headphones,
        title: 'Guest Support',
        description:
          'Handling guest queries, requests, and complaints across calls, chat, and email around the clock is challenging without a system built for scale.',
      },
      {
        Icon: XCircle,
        title: 'Cancellation Handling',
        description:
          'Managing cancellations, refunds, and rebooking requests manually across multiple channels creates delays and inconsistent guest experiences.',
      },
      {
        Icon: Megaphone,
        title: 'Seasonal Campaigns',
        description:
          'Running timely promotional campaigns for peak seasons and holiday packages across multiple channels is difficult to coordinate without the right tools.',
      },
      {
        Icon: Repeat,
        title: 'Customer Follow-ups',
        description:
          'Following up with guests after their stay or trip for feedback and repeat bookings is often overlooked due to the manual effort required.',
      },
      {
        Icon: Phone,
        title: 'High Communication Volume',
        description:
          'Peak booking seasons drive high volumes of calls and messages, placing significant strain on reservations and guest service teams.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Travel & Hospitality Businesses',
    description:
      'Tekmorise connects your guest, reservations, and support touchpoints — WhatsApp, phone, and CRM — into one intelligent platform that automates communication across the entire guest journey.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Engage guests directly on WhatsApp — the channel they already use daily — for booking confirmations, travel updates, and check-in details.',
        points: [
          'Send automated booking confirmations and reservation details on WhatsApp',
          'Share travel itinerary updates and check-in or check-out reminders',
          'Notify guests of cancellations, rebooking options, and refund status',
          'Handle routine booking and guest queries with quick-reply automation',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine booking and guest queries around the clock, with clear escalation paths to staff when needed.',
        points: [
          'Resolve common booking and travel queries through AI-assisted conversations',
          'Offer round-the-clock guest support across chat and voice channels',
          'Escalate urgent or complex guest requests to the right team automatically',
          'Maintain consistent, on-brand responses across every guest interaction',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage high call volumes for bookings and guest support with intelligent routing, IVR menus, and real-time monitoring.',
        points: [
          'Route inbound calls to the right team based on booking or property',
          'Deploy IVR menus for reservations, cancellations, and guest support',
          'Monitor call volumes and agent availability in real time',
          'Scale call handling capacity during peak booking seasons without additional hardware',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise guest profiles, booking history, and communication logs in one place to support consistent, personalised guest service.',
        points: [
          'Maintain unified guest profiles across bookings, stays, and trips',
          'Track reservations, cancellations, and support requests in one system',
          'Segment guests for relevant seasonal campaigns and loyalty offers',
          'Give reservations and support teams visibility into guest history before every interaction',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive communication tasks — booking confirmations, travel reminders, feedback requests — so your team can focus on guest experience.',
        points: [
          'Trigger booking confirmation and reservation reminder messages automatically',
          'Automate travel update and check-in or check-out notification workflows',
          'Schedule feedback collection and loyalty programme communication',
          'Build multi-step guest journeys from booking through to post-stay follow-up',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach guests across WhatsApp, RCS, SMS, and email from a single platform, with unified delivery tracking for every campaign and update you send.',
        points: [
          'Manage all guest communication channels from one centralised platform',
          'Send seasonal campaigns and holiday package offers based on guest segments',
          'Track message delivery and engagement across every channel',
          'Maintain a consistent communication experience across the guest journey',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Travel & Hospitality',
    description:
      'These are the Tekmorise products travel agencies, hotels, resorts, and tour operators use to automate bookings, guest communication, and seasonal campaigns.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Engage guests on WhatsApp for booking confirmations, travel updates, and check-in details.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine booking and guest queries around the clock.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Manage booking and guest support calls with intelligent routing, IVR menus, and real-time monitoring.',
        href: '/cloud-telephony',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise guest profiles, booking history, and communication logs for consistent, personalised service.',
        href: '/crm',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate booking confirmations, travel reminders, and feedback collection workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Layers,
        color: 'text-cyan-600',
        bg: 'bg-cyan-50',
        title: 'Omnichannel Messaging',
        description:
          'Reach guests across WhatsApp, RCS, SMS, and email from one unified communication platform.',
        href: '/messaging-solutions',
      },
    ],
  },

  useCases: {
    eyebrow: 'Business Use Cases',
    heading: 'How Travel & Hospitality Businesses Use Tekmorise',
    description:
      'From booking confirmations to loyalty programs — these are the most common ways travel agencies, hotels, resorts, and tour operators use Tekmorise to support guests and daily operations.',
    items: [
      {
        Icon: ClipboardCheck,
        title: 'Booking Confirmations',
        description:
          'Automatically confirm bookings and share reservation details with guests as soon as a booking is made.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: MapPin,
        title: 'Travel Itinerary Updates',
        description:
          'Share real-time itinerary changes, gate updates, and travel alerts with guests across their preferred channel.',
        tags: ['WhatsApp Business API', 'Omnichannel Messaging'],
      },
      {
        Icon: ClipboardCheck,
        title: 'Check-in & Check-out Notifications',
        description:
          'Send automated check-in and check-out reminders along with relevant property or trip details ahead of arrival and departure.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Headphones,
        title: 'Customer Support',
        description:
          'Handle booking queries, guest requests, and complaints faster using AI-assisted responses and intelligent call routing.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: Megaphone,
        title: 'Promotional Campaigns',
        description:
          'Run targeted campaigns for seasonal offers and new packages based on guest preferences and past bookings.',
        tags: ['Omnichannel Messaging', 'CRM'],
      },
      {
        Icon: Luggage,
        title: 'Holiday Packages',
        description:
          'Promote curated holiday packages and travel deals to the right guest segments across multiple channels.',
        tags: ['Omnichannel Messaging', 'WhatsApp Business API'],
      },
      {
        Icon: Send,
        title: 'Guest Feedback',
        description:
          'Collect feedback from guests after their stay or trip to understand satisfaction and identify areas for improvement.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: Gift,
        title: 'Loyalty Programs',
        description:
          'Keep guests engaged with automated loyalty updates, reward notifications, and exclusive member offers.',
        tags: ['CRM', 'Omnichannel Messaging'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Travel & Hospitality Businesses Can Expect',
    description:
      'These are the outcomes travel agencies, hotels, resorts, and tour operators work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Guest Communication',
        description:
          'Respond to booking and guest queries more quickly by automating routine communication across WhatsApp, voice, and messaging channels.',
      },
      {
        Icon: ClipboardCheck,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Better Booking Experience',
        description:
          'Support a smoother booking journey with timely confirmations, reminders, and clear travel updates.',
      },
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Improved Customer Satisfaction',
        description:
          'Keep guests informed and supported throughout their journey with consistent, proactive communication.',
      },
      {
        Icon: Gauge,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'Increased Operational Efficiency',
        description:
          'Bring booking communication, guest support, and campaigns together on one platform to simplify day-to-day operations.',
      },
      {
        Icon: TrendingUp,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Higher Customer Engagement',
        description:
          'Keep guests engaged with personalised offers, loyalty updates, and timely communication across their journey.',
      },
      {
        Icon: Headphones,
        color: 'text-teal-600',
        bg: 'bg-teal-50',
        title: 'Better Support Experience',
        description:
          'Deliver faster, more consistent guest support across calls, chat, and messaging channels.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'ai-communication-solutions', 'cloud-telephony'],

  cta: {
    eyebrowLabel: 'Travel & Hospitality Industry Solutions',
    title: 'Transform Your Guest Communication Experience',
    description:
      'Automate bookings, travel updates, and guest support for your travel or hospitality business with Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#travel-hospitality-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated travel & hospitality success support',
  },
}
