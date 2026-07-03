import {
  ShoppingCart,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  Workflow,
  Layers,
  Package,
  Headphones,
  RotateCcw,
  Megaphone,
  Truck,
  Send,
  TrendingUp,
  Zap,
  ThumbsUp,
  Repeat,
  Gauge,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { EcommerceEcosystemIllustration } from './illustrations/EcommerceEcosystemIllustration'

/* ─── Theme (fuchsia/purple — E-commerce brand accent) ───────────────────── */

const ECOMMERCE_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-fuchsia-100',
  badgeBg: 'bg-fuchsia-50',
  badgeIconColor: 'text-fuchsia-600',
  badgeTextColor: 'text-fuchsia-700',
  heroBlobPrimary: 'bg-fuchsia-50/70',
  heroBlobSecondary: 'bg-purple-50/60',
  buttonPrimaryGradient: 'from-fuchsia-500 to-purple-600',
  buttonPrimaryHover: 'hover:from-fuchsia-600 hover:to-purple-700',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(217,70,239,0.40)]',
  buttonFocusRing: 'focus-visible:ring-fuchsia-500',
  buttonSecondaryHover: 'hover:border-fuchsia-300 hover:text-fuchsia-700',
  iconBg: 'bg-fuchsia-50',
  iconRing: 'ring-fuchsia-100',
  iconText: 'text-fuchsia-700',
  cardHoverBorder: 'hover:border-fuchsia-100',
  linkText: 'text-fuchsia-700',
  linkHoverText: 'group-hover:text-fuchsia-800',
  relatedActiveBorder: 'border-fuchsia-200',
  relatedActiveBg: 'bg-fuchsia-50/40',
  relatedIconBg: 'bg-fuchsia-100',
  relatedIconRing: 'ring-fuchsia-200',
  relatedIconText: 'text-fuchsia-600',
  relatedBadgeBg: 'bg-fuchsia-700',
  ctaGradient: 'from-fuchsia-500 via-purple-600 to-fuchsia-700',
  ctaButtonText: 'text-fuchsia-700',
  ctaButtonHoverBg: 'hover:bg-fuchsia-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-fuchsia-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const ECOMMERCE_INDUSTRY: IndustryConfig = {
  slug: 'ecommerce',
  name: 'E-commerce',
  breadcrumbLabel: 'E-commerce Industry',
  theme: ECOMMERCE_THEME,

  seo: {
    title: 'E-commerce Industry Solutions — AI-Powered Communication',
    description:
      'Help e-commerce businesses automate customer communication, recover abandoned carts, and improve post-purchase engagement with AI-powered automation.',
    canonical: '/solutions/ecommerce',
  },

  hero: {
    eyebrowIcon: ShoppingCart,
    eyebrowLabel: 'E-commerce Industry Solutions',
    title: 'Smart Communication & Automation Solutions for E-commerce Businesses',
    description:
      'Tekmorise helps e-commerce businesses automate customer communication, recover abandoned carts, keep buyers informed on orders, and deliver responsive support that drives repeat purchases.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore E-commerce Solutions', href: '#ecommerce-solutions' },
    Illustration: EcommerceEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges E-commerce Businesses Face Today',
    description:
      'E-commerce businesses manage high order volumes, frequent customer queries, and constant competition for attention. These are the gaps that make it difficult to convert, retain, and support customers consistently.',
    items: [
      {
        Icon: ShoppingCart,
        title: 'Cart Abandonment',
        description:
          'Shoppers frequently add items to their cart and leave without completing checkout, and following up manually with each one is impossible to do consistently at scale.',
      },
      {
        Icon: Package,
        title: 'Order Tracking Inquiries',
        description:
          'Customers frequently reach out asking where their order is, creating a high volume of repetitive queries for support teams to handle manually.',
      },
      {
        Icon: Headphones,
        title: 'Customer Support',
        description:
          'Handling product questions, order issues, and complaints across channels around the clock is difficult without a system built to manage volume efficiently.',
      },
      {
        Icon: RotateCcw,
        title: 'Return & Refund Communication',
        description:
          'Keeping customers updated on return status, refund processing, and exchange requests manually is time-consuming and often inconsistent.',
      },
      {
        Icon: Megaphone,
        title: 'Promotional Campaigns',
        description:
          'Running timely sales, flash offers, and seasonal campaigns across multiple channels is difficult to coordinate without the right automation tools.',
      },
      {
        Icon: Sparkles,
        title: 'Product Recommendations',
        description:
          'Delivering personalised product suggestions based on browsing and purchase history at scale is difficult to manage without automation.',
      },
      {
        Icon: Truck,
        title: 'High Order Volume',
        description:
          'Seasonal sales and peak shopping periods drive high order volumes, placing significant strain on support and fulfilment communication.',
      },
      {
        Icon: Repeat,
        title: 'Customer Retention',
        description:
          'Encouraging repeat purchases and building long-term customer relationships is difficult without consistent, personalised post-purchase engagement.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps E-commerce Businesses',
    description:
      'Tekmorise connects your customer touchpoints — website, WhatsApp, phone, and CRM — into one intelligent platform that automates communication and drives consistent e-commerce growth.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Engage customers directly on WhatsApp — the channel they already use daily — for order confirmations, shipping updates, and cart recovery messages.',
        points: [
          'Send automated order confirmations and shipping status updates on WhatsApp',
          'Recover abandoned carts with timely, personalised reminder messages',
          'Share return and refund status updates through a verified business channel',
          'Handle routine product and order queries with quick-reply automation',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine product and order queries around the clock, with clear escalation paths to support agents when needed.',
        points: [
          'Resolve common product and order enquiries through AI-assisted conversations',
          'Offer round-the-clock customer support across chat and voice channels',
          'Recommend products based on customer preferences and browsing behaviour',
          'Escalate complex or urgent requests to the right team automatically',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise customer profiles, order history, and communication logs in one place to support consistent, personalised customer engagement.',
        points: [
          'Maintain unified customer profiles with complete purchase history',
          'Segment customers based on purchase behaviour and engagement',
          'Track support requests, returns, and order issues in one system',
          'Automate loyalty and re-engagement communication for repeat customers',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive communication tasks — order updates, cart recovery, feedback requests — so your team can focus on growing the business.',
        points: [
          'Trigger order and shipping notification messages automatically',
          'Automate abandoned cart recovery sequences based on customer behaviour',
          'Schedule post-purchase follow-ups and review request messages',
          'Build multi-step customer journeys with logic-based automation',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach customers across WhatsApp, RCS, SMS, and email from a single platform, with unified delivery tracking for every campaign and update you send.',
        points: [
          'Manage all customer communication channels from one centralised platform',
          'Send personalised campaigns based on customer segments and purchase history',
          'Track message delivery, open rates, and engagement across channels',
          'Maintain a consistent customer communication experience at scale',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage customer support calls efficiently with intelligent routing, IVR menus, and real-time monitoring during peak shopping periods.',
        points: [
          'Route inbound calls to the right team based on query type',
          'Deploy IVR menus for order status, returns, and general support',
          'Monitor call volumes and agent availability in real time',
          'Scale call handling capacity during sales events without additional hardware',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for E-commerce',
    description:
      'These are the Tekmorise products e-commerce businesses use to automate customer communication, recover lost sales, and improve customer experience.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Engage customers on WhatsApp for order confirmations, shipping updates, and cart recovery messages.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine product and order queries around the clock.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise customer profiles, order history, and communication logs for consistent, personalised engagement.',
        href: '/crm',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate order updates, cart recovery sequences, and feedback collection workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Layers,
        color: 'text-cyan-600',
        bg: 'bg-cyan-50',
        title: 'Omnichannel Messaging',
        description:
          'Reach customers across WhatsApp, RCS, SMS, and email from one unified communication platform.',
        href: '/messaging-solutions',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Manage customer support calls with intelligent routing, IVR menus, and real-time monitoring.',
        href: '/cloud-telephony',
      },
    ],
  },

  useCases: {
    eyebrow: 'Business Use Cases',
    heading: 'How E-commerce Businesses Use Tekmorise',
    description:
      'From order confirmations to customer feedback — these are the most common ways e-commerce businesses use Tekmorise to increase conversions and improve customer satisfaction.',
    items: [
      {
        Icon: Package,
        title: 'Order Confirmations',
        description:
          'Automatically confirm orders and share order details with customers as soon as a purchase is made.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: Truck,
        title: 'Shipping Updates',
        description:
          'Notify customers automatically at every stage of shipping, from dispatch through to final delivery.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: ShoppingCart,
        title: 'Abandoned Cart Recovery',
        description:
          'Send timely, personalised reminders to customers who leave items in their cart without completing checkout.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Headphones,
        title: 'Customer Support',
        description:
          'Handle product questions, order issues, and complaints faster using AI-assisted responses and intelligent call routing.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: Megaphone,
        title: 'Promotional Campaigns',
        description:
          'Run targeted campaigns for sales, flash offers, and seasonal promotions based on customer segments.',
        tags: ['Omnichannel Messaging', 'CRM'],
      },
      {
        Icon: Sparkles,
        title: 'Product Recommendations',
        description:
          "Send personalised product suggestions based on each customer's browsing and purchase history.",
        tags: ['CRM', 'AI Communication Solutions'],
      },
      {
        Icon: RotateCcw,
        title: 'Return & Refund Updates',
        description:
          'Keep customers informed on return status, refund processing, and exchange requests at every step.',
        tags: ['WhatsApp Business API', 'CRM'],
      },
      {
        Icon: Send,
        title: 'Customer Feedback',
        description:
          'Collect feedback and reviews from customers after delivery to understand satisfaction and improve service.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What E-commerce Businesses Can Expect',
    description:
      'These are the outcomes e-commerce businesses work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Better Customer Experience',
        description:
          'Support a smoother shopping journey with timely updates, responsive support, and personalised communication.',
      },
      {
        Icon: TrendingUp,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Higher Customer Engagement',
        description:
          'Keep customers engaged with personalised offers, timely updates, and consistent communication across their journey.',
      },
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Order Communication',
        description:
          'Respond to order and support queries more quickly by automating routine communication across WhatsApp, voice, and messaging channels.',
      },
      {
        Icon: Repeat,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'Improved Customer Retention',
        description:
          'Build long-term customer relationships with consistent post-purchase engagement and personalised re-engagement communication.',
      },
      {
        Icon: Workflow,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Streamlined Operations',
        description:
          'Bring order communication, customer support, and campaigns together on one platform to simplify day-to-day operations.',
      },
      {
        Icon: Gauge,
        color: 'text-teal-600',
        bg: 'bg-teal-50',
        title: 'Increased Sales Opportunities',
        description:
          'Recover abandoned carts and recommend relevant products to create more opportunities for completed purchases.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'ai-communication-solutions', 'crm'],

  cta: {
    eyebrowLabel: 'E-commerce Industry Solutions',
    title: 'Transform Your E-commerce Customer Communication',
    description:
      'Automate order updates, recover abandoned carts, and deliver responsive support for your online store with Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#ecommerce-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated e-commerce success support',
  },
}
