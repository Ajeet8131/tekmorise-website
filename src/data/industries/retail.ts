import {
  ShoppingBag,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  MessageSquare,
  Repeat,
  Workflow,
  Layers,
  Tag,
  Package,
  Star,
  RefreshCw,
  Send,
  Headphones,
  TrendingUp,
  Zap,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { RetailEcosystemIllustration } from './illustrations/RetailEcosystemIllustration'

/* ─── Theme (orange/amber — Retail brand accent) ─────────────────────────── */

const RETAIL_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-orange-100',
  badgeBg: 'bg-orange-50',
  badgeIconColor: 'text-orange-600',
  badgeTextColor: 'text-orange-700',
  heroBlobPrimary: 'bg-orange-50/70',
  heroBlobSecondary: 'bg-amber-50/60',
  buttonPrimaryGradient: 'from-orange-500 to-amber-500',
  buttonPrimaryHover: 'hover:from-orange-600 hover:to-amber-600',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(249,115,22,0.40)]',
  buttonFocusRing: 'focus-visible:ring-orange-500',
  buttonSecondaryHover: 'hover:border-orange-300 hover:text-orange-700',
  iconBg: 'bg-orange-50',
  iconRing: 'ring-orange-100',
  iconText: 'text-orange-700',
  cardHoverBorder: 'hover:border-orange-100',
  linkText: 'text-orange-700',
  linkHoverText: 'group-hover:text-orange-800',
  relatedActiveBorder: 'border-orange-200',
  relatedActiveBg: 'bg-orange-50/40',
  relatedIconBg: 'bg-orange-100',
  relatedIconRing: 'ring-orange-200',
  relatedIconText: 'text-orange-600',
  relatedBadgeBg: 'bg-orange-700',
  ctaGradient: 'from-orange-500 via-amber-500 to-orange-600',
  ctaButtonText: 'text-orange-600',
  ctaButtonHoverBg: 'hover:bg-orange-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-orange-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const RETAIL_INDUSTRY: IndustryConfig = {
  slug: 'retail',
  name: 'Retail',
  breadcrumbLabel: 'Retail Industry',
  theme: RETAIL_THEME,

  seo: {
    title: 'Retail Solutions — AI-Powered Customer Communication',
    description:
      'Help retail customers find what they need, complete purchases faster, and keep coming back with AI-powered communication and automation.',
    canonical: '/solutions/retail',
  },

  hero: {
    eyebrowIcon: ShoppingBag,
    eyebrowLabel: 'Retail Industry Solutions',
    title: 'Smart Communication & Automation Solutions for Modern Retail Businesses',
    description:
      'Deliver personalised customer experiences, automate order updates, improve customer engagement, and drive more sales with AI-powered communication and business automation.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Retail Solutions', href: '#retail-solutions' },
    Illustration: RetailEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Retail Businesses Face Today',
    description:
      'Modern retail operates across multiple channels, customer expectations are higher than ever, and competition is intense. These are the gaps that hold retail businesses back from consistent growth.',
    items: [
      {
        Icon: MessageSquare,
        title: 'Managing Customer Inquiries',
        description:
          'Retail businesses receive a high volume of product questions, availability checks, and pre-sales enquiries across multiple channels, making it difficult to respond quickly and consistently.',
      },
      {
        Icon: Package,
        title: 'Order Status Communication',
        description:
          'Customers expect real-time updates on their orders. Without automated notifications, support teams spend significant time manually answering order status queries.',
      },
      {
        Icon: Tag,
        title: 'Running Promotional Campaigns',
        description:
          'Reaching the right customers with the right offer at the right time — across multiple channels — requires coordination that most retail teams struggle to manage without the right tools.',
      },
      {
        Icon: Repeat,
        title: 'Customer Retention',
        description:
          'First-time buyers rarely return without a deliberate re-engagement strategy. Without automated follow-ups and loyalty communication, repeat purchase rates stay low.',
      },
      {
        Icon: Headphones,
        title: 'High Support Volume',
        description:
          'Seasonal spikes, product launches, and post-purchase queries create support bottlenecks that are expensive to handle manually and difficult to scale without the right systems in place.',
      },
      {
        Icon: RefreshCw,
        title: 'Manual Follow-Up Processes',
        description:
          'Sales follow-ups, post-purchase check-ins, and review requests are often overlooked because they require repetitive manual effort across a growing customer base.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Retail Businesses',
    description:
      'Tekmorise connects your customer touchpoints — website, WhatsApp, phone, and CRM — into one intelligent platform that automates communication and drives consistent retail growth.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Engage customers directly on WhatsApp — the channel they already use daily — for order updates, promotional campaigns, and real-time customer support.',
        points: [
          'Send automated order confirmations and delivery updates on WhatsApp',
          'Run personalised promotional campaigns with rich media messages',
          'Handle customer support conversations with quick reply automation',
          'Enable customers to place enquiries and receive responses instantly',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy intelligent AI chatbots that handle product enquiries, FAQ resolution, and customer support conversations around the clock — without additional headcount.',
        points: [
          'Resolve common product and order enquiries instantly with AI',
          'Provide 24/7 customer support across voice and messaging channels',
          'Intelligently escalate complex queries to human agents',
          'Deliver consistent, on-brand responses at every interaction',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise customer data, purchase history, and communication logs in one place — so your team can build stronger, more personalised customer relationships.',
        points: [
          'Maintain unified customer profiles with complete purchase history',
          'Segment customers based on behaviour and engagement patterns',
          'Track and follow up on leads, enquiries, and post-sale interactions',
          'Automate loyalty communication and re-engagement sequences',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage customer support calls efficiently with intelligent routing, IVR menus, and real-time call monitoring — without missing calls during peak periods.',
        points: [
          'Route inbound calls to the right team or agent automatically',
          'Deploy IVR menus to handle common queries without a live agent',
          'Monitor call activity and quality in real time',
          'Scale call handling capacity during seasonal peaks without additional hardware',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive communication tasks — order notifications, follow-up sequences, loyalty updates — so your team can focus on higher-value work.',
        points: [
          'Trigger order and delivery update messages automatically',
          'Automate post-purchase follow-ups and review request sequences',
          'Schedule and run loyalty programme communications without manual effort',
          'Build multi-step customer journeys with logic-based automation',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach customers across WhatsApp, RCS, SMS, and email from a single platform — with consistent messaging and unified delivery tracking.',
        points: [
          'Manage all messaging channels from one centralised platform',
          'Send personalised campaigns based on customer segments and history',
          'Track message delivery, open rates, and engagement across channels',
          'Maintain a consistent customer communication experience at scale',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Retail',
    description:
      'These are the Tekmorise products retail businesses use to automate communication, manage customer relationships, and improve customer experience.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Connect with customers on WhatsApp for order updates, promotional campaigns, and real-time customer support at scale.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise customer data, purchase history, and communication records to build stronger, longer-lasting customer relationships.',
        href: '/crm',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice agents that handle product enquiries, FAQ resolution, and customer support around the clock.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate order notifications, follow-up sequences, loyalty updates, and customer communication workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Layers,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Omnichannel Messaging',
        description:
          'Reach customers across WhatsApp, RCS, SMS, and email from one unified platform with campaign tools and delivery analytics.',
        href: '/messaging-solutions',
      },
    ],
  },

  useCases: {
    eyebrow: 'Retail Use Cases',
    heading: 'How Retail Businesses Use Tekmorise',
    description:
      'From recovering abandoned carts to delivering real-time order updates — these are the most common ways retail businesses use Tekmorise to increase revenue and improve customer satisfaction.',
    items: [
      {
        Icon: Package,
        title: 'Order Updates',
        description:
          'Automatically notify customers with order confirmation, shipping dispatch, and delivery updates via WhatsApp or SMS as each order status changes.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: Star,
        title: 'Loyalty Programs',
        description:
          'Keep customers engaged with automated loyalty point updates, reward notifications, and exclusive member offers delivered directly to their preferred channel.',
        tags: ['CRM', 'Omnichannel Messaging'],
      },
      {
        Icon: Tag,
        title: 'Promotional Campaigns',
        description:
          'Launch seasonal sales, new arrivals, and time-sensitive promotions with targeted messaging based on customer purchase history and preferences.',
        tags: ['Omnichannel Messaging', 'CRM', 'WhatsApp Business API'],
      },
      {
        Icon: Headphones,
        title: 'Customer Support',
        description:
          'Handle product enquiries, complaints, and return requests faster using AI-powered chatbots for first-line support and intelligent routing for escalations.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: Send,
        title: 'Store Feedback',
        description:
          'Collect post-purchase feedback and review requests automatically after each order is delivered — without any manual follow-up from your team.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: Sparkles,
        title: 'Product Recommendations',
        description:
          "Send personalised product suggestions based on each customer's purchase history and browsing behaviour to increase repeat purchases and average order value.",
        tags: ['CRM', 'Omnichannel Messaging', 'AI Communication Solutions'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Retail Businesses Can Expect',
    description:
      'These are the business outcomes retail businesses work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Customer Response',
        description:
          'Reduce customer response times by automating common enquiries across WhatsApp, email, and voice channels with AI-powered assistants.',
      },
      {
        Icon: TrendingUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Better Customer Engagement',
        description:
          'Increase interaction rates with personalised, timely messages delivered on the channels your customers already prefer.',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Improved Operational Efficiency',
        description:
          'Eliminate repetitive manual tasks — order updates, follow-ups, campaign delivery — so your team can focus on higher-value work.',
      },
      {
        Icon: Layers,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Streamlined Communication',
        description:
          'Unify all customer communication across channels into a single platform for consistent, trackable, and manageable interactions.',
      },
      {
        Icon: Star,
        color: 'text-orange-500',
        bg: 'bg-orange-50',
        title: 'Higher Customer Satisfaction',
        description:
          'Build stronger customer relationships through proactive communication, fast support resolution, and personalised post-purchase engagement.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'ai-communication-solutions', 'crm'],

  cta: {
    eyebrowLabel: 'Retail Industry Solutions',
    title: 'Transform Your Retail Customer Experience',
    description:
      'Modernize your retail communication with scalable AI-powered customer engagement solutions from Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#retail-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated retail success support',
  },
}
