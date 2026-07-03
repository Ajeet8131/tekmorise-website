import {
  ShieldCheck,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  Workflow,
  Layers,
  UserPlus,
  FileCheck,
  Fingerprint,
  Bell,
  ShieldAlert,
  Lock,
  KeyRound,
  CalendarCheck,
  Calendar,
  TrendingUp,
  Zap,
  ThumbsUp,
  Gauge,
  Send,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { BankingFinanceEcosystemIllustration } from './illustrations/BankingFinanceEcosystemIllustration'

/* ─── Theme (blue/indigo — Banking & Finance brand accent) ───────────────── */

const BANKING_FINANCE_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-blue-100',
  badgeBg: 'bg-blue-50',
  badgeIconColor: 'text-blue-600',
  badgeTextColor: 'text-blue-700',
  heroBlobPrimary: 'bg-blue-50/70',
  heroBlobSecondary: 'bg-indigo-50/60',
  buttonPrimaryGradient: 'from-blue-600 to-indigo-600',
  buttonPrimaryHover: 'hover:from-blue-700 hover:to-indigo-700',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(37,99,235,0.40)]',
  buttonFocusRing: 'focus-visible:ring-blue-600',
  buttonSecondaryHover: 'hover:border-blue-300 hover:text-blue-700',
  iconBg: 'bg-blue-50',
  iconRing: 'ring-blue-100',
  iconText: 'text-blue-600',
  cardHoverBorder: 'hover:border-blue-100',
  linkText: 'text-blue-600',
  linkHoverText: 'group-hover:text-blue-700',
  relatedActiveBorder: 'border-blue-200',
  relatedActiveBg: 'bg-blue-50/40',
  relatedIconBg: 'bg-blue-100',
  relatedIconRing: 'ring-blue-200',
  relatedIconText: 'text-blue-600',
  relatedBadgeBg: 'bg-blue-600',
  ctaGradient: 'from-blue-600 via-indigo-600 to-blue-700',
  ctaButtonText: 'text-blue-700',
  ctaButtonHoverBg: 'hover:bg-blue-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-blue-600',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const BANKING_FINANCE_INDUSTRY: IndustryConfig = {
  slug: 'banking-finance',
  name: 'Banking & Finance',
  breadcrumbLabel: 'Banking & Finance Industry',
  theme: BANKING_FINANCE_THEME,

  seo: {
    title: 'Banking & Finance Solutions — Secure Customer Communication',
    description:
      'Help banks, NBFCs, insurance companies, and fintech platforms deliver secure, timely customer communication with AI-powered automation.',
    canonical: '/solutions/banking-finance',
  },

  hero: {
    eyebrowIcon: ShieldCheck,
    eyebrowLabel: 'Banking & Finance Industry Solutions',
    title: 'Trusted Communication & Automation Solutions for Banks, NBFCs & Financial Institutions',
    description:
      'Tekmorise helps banks, NBFCs, insurance companies, fintech platforms, and financial institutions modernise customer communication, automate routine updates, and deliver secure, responsive service across every channel.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Banking & Finance Solutions', href: '#banking-finance-solutions' },
    Illustration: BankingFinanceEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Banks & Financial Institutions Face Today',
    description:
      'Financial institutions manage sensitive customer data, strict compliance requirements, and high volumes of time-sensitive communication. These are the gaps that make it difficult to deliver fast, secure, and consistent customer service.',
    items: [
      {
        Icon: UserPlus,
        title: 'Customer Onboarding',
        description:
          'Onboarding new customers across multiple products and channels involves extensive documentation and verification steps, often slowing down account activation for applicants.',
      },
      {
        Icon: FileCheck,
        title: 'Loan Application Updates',
        description:
          'Applicants expect clear, timely updates at every stage of the loan process. Without automated status communication, support teams field repeated calls asking about application progress.',
      },
      {
        Icon: Fingerprint,
        title: 'KYC Communication',
        description:
          'Collecting documents, confirming identity, and communicating KYC requirements to customers across channels is a manual, time-consuming process for compliance and support teams.',
      },
      {
        Icon: Calendar,
        title: 'EMI Reminders',
        description:
          'Reminding customers about upcoming EMI due dates and payment schedules manually is difficult to scale, which can lead to missed payments and avoidable follow-up calls.',
      },
      {
        Icon: ShieldAlert,
        title: 'Fraud Alerts',
        description:
          'Suspicious transactions and account activity need to reach customers quickly. Delayed or inconsistent fraud communication increases risk exposure and affects customer trust.',
      },
      {
        Icon: Phone,
        title: 'Customer Support',
        description:
          'Financial institutions handle a wide range of account, product, and service queries daily, and manual handling struggles to keep pace with customer expectations for quick resolution.',
      },
      {
        Icon: Bell,
        title: 'High Call Volume',
        description:
          'Peak-hour call volumes for balance enquiries, card issues, and service requests place significant strain on contact centre staff and infrastructure.',
      },
      {
        Icon: Lock,
        title: 'Secure Communication',
        description:
          'Sharing sensitive account information, statements, and alerts requires secure, compliant channels — something many institutions struggle to maintain consistently across customer touchpoints.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Banks & Financial Institutions',
    description:
      'Tekmorise connects your customer touchpoints — WhatsApp, phone, CRM, and support channels — into one intelligent platform that automates communication and supports secure, consistent customer engagement.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Communicate with customers on WhatsApp — a channel they already use daily — for onboarding updates, EMI reminders, and account notifications.',
        points: [
          'Send automated onboarding, KYC, and application status updates on WhatsApp',
          'Deliver EMI reminders and payment due-date notifications directly to customers',
          'Share account alerts and service updates through a verified business channel',
          'Handle routine customer queries with structured, quick-reply automation',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage call volumes with intelligent routing, IVR menus, and real-time monitoring to help reduce wait times for customers contacting your support team.',
        points: [
          'Route inbound calls to the right department based on customer intent',
          'Deploy IVR menus for balance enquiries, card services, and common requests',
          'Monitor call volumes and agent availability in real time',
          'Scale contact centre capacity during peak periods without additional hardware',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise customer profiles, application status, and communication history in one place to support consistent, informed customer interactions.',
        points: [
          'Maintain unified customer profiles across accounts, products, and interactions',
          'Track loan applications, onboarding status, and service requests in one system',
          'Segment customers for relevant product communication and follow-ups',
          'Give support and sales teams visibility into customer history before every interaction',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive communication and follow-up tasks — reminders, status updates, notifications — so your teams can focus on higher-value customer interactions.',
        points: [
          'Trigger onboarding and KYC reminder messages automatically at each stage',
          'Automate EMI and payment due-date reminder sequences',
          'Schedule fraud alert and account notification workflows based on defined triggers',
          'Build multi-step customer communication journeys with logic-based automation',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine account queries and support conversations, with clear escalation paths to human agents when needed.',
        points: [
          'Resolve common account and product queries through AI-assisted conversations',
          'Offer round-the-clock query handling across chat and voice channels',
          'Escalate complex or sensitive requests to the right team automatically',
          'Maintain consistent, on-brand responses across every customer interaction',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach customers across WhatsApp, RCS, SMS, and email from a single platform, with unified delivery tracking for every notification you send.',
        points: [
          'Manage all customer communication channels from one centralised platform',
          'Send account notifications and campaign messages based on customer segments',
          'Track message delivery across channels for recordkeeping and follow-up',
          'Maintain a consistent communication experience across every touchpoint',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Banking & Finance',
    description:
      'These are the Tekmorise products banks, NBFCs, and financial institutions use to automate customer communication, manage relationships, and support secure customer engagement.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Reach customers on WhatsApp for onboarding updates, EMI reminders, and account notifications through a verified business channel.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Manage call volumes with intelligent routing, IVR menus, and real-time contact centre monitoring.',
        href: '/cloud-telephony',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise customer profiles, application status, and communication history for consistent, informed service.',
        href: '/crm',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate onboarding reminders, EMI notifications, and follow-up communication workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine account queries and support conversations.',
        href: '/ai-communication-solutions',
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
    ],
  },

  useCases: {
    eyebrow: 'Business Use Cases',
    heading: 'How Banks & Financial Institutions Use Tekmorise',
    description:
      'From OTP delivery to financial product campaigns — these are the most common ways banks, NBFCs, and financial institutions use Tekmorise to support customer communication and daily operations.',
    items: [
      {
        Icon: KeyRound,
        title: 'OTP & Verification',
        description:
          'Deliver OTPs and verification codes across WhatsApp and SMS to support secure login, transactions, and identity checks.',
        tags: ['WhatsApp Business API', 'AI Communication Solutions'],
      },
      {
        Icon: FileCheck,
        title: 'Loan Status Updates',
        description:
          'Automatically notify applicants at each stage of the loan process, from application received through to approval and disbursement.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Bell,
        title: 'EMI Reminders',
        description:
          'Send scheduled EMI and payment due-date reminders to help customers stay on track with their repayment schedules.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Send,
        title: 'Account Notifications',
        description:
          'Share account activity, statement availability, and service updates across the channels your customers prefer.',
        tags: ['Omnichannel Messaging', 'CRM'],
      },
      {
        Icon: Phone,
        title: 'Customer Support',
        description:
          'Handle account queries, service requests, and complaints using AI-assisted responses alongside intelligent call routing.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: Users,
        title: 'Lead Qualification',
        description:
          'Qualify prospective customers for loans, cards, and insurance products through structured conversations before handing off to sales teams.',
        tags: ['CRM', 'AI Communication Solutions'],
      },
      {
        Icon: CalendarCheck,
        title: 'Branch Appointment Booking',
        description:
          'Let customers book and confirm branch visits or relationship manager meetings directly through WhatsApp or automated workflows.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: Send,
        title: 'Financial Product Campaigns',
        description:
          'Run targeted communication for loans, cards, and investment products based on customer segments and eligibility criteria.',
        tags: ['Omnichannel Messaging', 'CRM'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Banks & Financial Institutions Can Expect',
    description:
      'These are the business outcomes banks, NBFCs, and financial institutions work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Customer Communication',
        description:
          'Respond to customer queries and requests more quickly by automating routine communication across WhatsApp, voice, and messaging channels.',
      },
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Improved Customer Experience',
        description:
          'Support smoother onboarding, clearer application updates, and more consistent service across every customer touchpoint.',
      },
      {
        Icon: TrendingUp,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Better Lead Conversion',
        description:
          'Follow up with prospective customers more consistently and route qualified leads to the right team without manual tracking.',
      },
      {
        Icon: Workflow,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Reduced Manual Operations',
        description:
          'Automate repetitive reminders, notifications, and follow-ups so operations and support teams can focus on higher-value work.',
      },
      {
        Icon: ShieldCheck,
        color: 'text-teal-600',
        bg: 'bg-teal-50',
        title: 'Secure Customer Engagement',
        description:
          'Communicate account information, alerts, and verification messages through secure, verified business channels.',
      },
      {
        Icon: Gauge,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'Higher Operational Efficiency',
        description:
          'Bring customer communication, call handling, and workflow automation together on one platform to simplify day-to-day operations.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'cloud-telephony', 'crm'],

  cta: {
    eyebrowLabel: 'Banking & Finance Industry Solutions',
    title: "Modernise Your Financial Institution's Customer Communication",
    description:
      'Deliver secure, responsive, and automated communication for banks, NBFCs, insurance companies, and fintech platforms with Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#banking-finance-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated banking & finance success support',
  },
}
