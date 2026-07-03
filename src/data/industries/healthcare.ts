import {
  HeartPulse,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  MessageSquare,
  Workflow,
  Calendar,
  Clock,
  ClipboardList,
  Repeat,
  Pill,
  FileText,
  Send,
  ThumbsUp,
  TrendingUp,
  Zap,
  Activity,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { HealthcareEcosystemIllustration } from './illustrations/HealthcareEcosystemIllustration'

/* ─── Theme (teal/cyan — Healthcare brand accent) ────────────────────────── */

const HEALTHCARE_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-teal-100',
  badgeBg: 'bg-teal-50',
  badgeIconColor: 'text-teal-600',
  badgeTextColor: 'text-teal-700',
  heroBlobPrimary: 'bg-teal-50/70',
  heroBlobSecondary: 'bg-cyan-50/60',
  buttonPrimaryGradient: 'from-teal-500 to-cyan-500',
  buttonPrimaryHover: 'hover:from-teal-600 hover:to-cyan-600',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(13,148,136,0.40)]',
  buttonFocusRing: 'focus-visible:ring-teal-500',
  buttonSecondaryHover: 'hover:border-teal-300 hover:text-teal-700',
  iconBg: 'bg-teal-50',
  iconRing: 'ring-teal-100',
  iconText: 'text-teal-700',
  cardHoverBorder: 'hover:border-teal-100',
  linkText: 'text-teal-700',
  linkHoverText: 'group-hover:text-teal-800',
  relatedActiveBorder: 'border-teal-200',
  relatedActiveBg: 'bg-teal-50/40',
  relatedIconBg: 'bg-teal-100',
  relatedIconRing: 'ring-teal-200',
  relatedIconText: 'text-teal-600',
  relatedBadgeBg: 'bg-teal-700',
  ctaGradient: 'from-teal-500 via-cyan-500 to-teal-600',
  ctaButtonText: 'text-teal-600',
  ctaButtonHoverBg: 'hover:bg-teal-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-teal-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const HEALTHCARE_INDUSTRY: IndustryConfig = {
  slug: 'healthcare',
  name: 'Healthcare',
  breadcrumbLabel: 'Healthcare Industry',
  theme: HEALTHCARE_THEME,

  seo: {
    title: 'Healthcare Solutions — AI-Powered Patient Communication',
    description:
      'Improve patient communication, reduce missed appointments, and streamline hospital operations with AI-powered communication and automation.',
    canonical: '/solutions/healthcare',
  },

  hero: {
    eyebrowIcon: HeartPulse,
    eyebrowLabel: 'Healthcare Industry Solutions',
    title: 'Smart Communication & Automation Solutions for Modern Healthcare Providers',
    description:
      'Deliver timely patient communication, automate appointment reminders, reduce missed follow-ups, and improve patient engagement with AI-powered communication and business automation.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Healthcare Solutions', href: '#healthcare-solutions' },
    Illustration: HealthcareEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Healthcare Providers Face Today',
    description:
      'Healthcare providers juggle high patient volumes, tight scheduling constraints, and rising expectations for responsive care. These are the gaps that hold healthcare organisations back from delivering consistent, timely patient experiences.',
    items: [
      {
        Icon: MessageSquare,
        title: 'Patient Communication',
        description:
          'Patients expect timely updates on appointments, reports, and care instructions across multiple channels, making it difficult for staff to respond quickly and consistently at scale.',
      },
      {
        Icon: Calendar,
        title: 'Appointment Scheduling',
        description:
          'Manually managing bookings, rescheduling, and confirmations across departments creates scheduling conflicts and consumes staff time that could be spent on patient care.',
      },
      {
        Icon: Repeat,
        title: 'Missed Follow-ups',
        description:
          'Without automated reminders, patients frequently miss follow-up visits, lab tests, and prescription refills — impacting continuity of care and treatment outcomes.',
      },
      {
        Icon: Clock,
        title: 'Long Call Waiting Time',
        description:
          'High call volumes for appointment bookings and enquiries overwhelm front-desk staff, leading to long hold times and frustrated patients trying to reach the clinic.',
      },
      {
        Icon: ClipboardList,
        title: 'Manual Processes',
        description:
          'Reminders, report sharing, and patient follow-ups are often handled manually by staff, leading to delays, inconsistencies, and administrative burden across departments.',
      },
      {
        Icon: ThumbsUp,
        title: 'Patient Engagement',
        description:
          'Keeping patients informed and engaged between visits is difficult without a structured communication system, resulting in lower satisfaction and weaker patient retention.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Healthcare Providers',
    description:
      'Tekmorise connects your patient touchpoints — front desk, WhatsApp, phone, and patient records — into one intelligent platform that automates communication and improves care delivery.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Reach patients directly on WhatsApp — the channel they already use daily — for appointment reminders, lab report notifications, and care instructions.',
        points: [
          'Send automated appointment confirmations and reminder messages on WhatsApp',
          'Share lab reports and prescription details securely with patients',
          'Handle patient queries with quick reply automation',
          'Enable patients to request appointments and receive responses instantly',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy intelligent AI chatbots and voice agents that handle appointment queries, FAQ resolution, and patient support conversations around the clock — without additional headcount.',
        points: [
          'Resolve common appointment and general health enquiries instantly with AI',
          'Provide 24/7 patient support across voice and messaging channels',
          'Intelligently escalate urgent or complex queries to front-desk staff',
          'Deliver consistent, empathetic responses at every patient interaction',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise patient records, visit history, and communication logs in one place — so your care team can deliver more personalised, coordinated patient experiences.',
        points: [
          'Maintain unified patient profiles with complete visit and treatment history',
          'Segment patients based on care needs and follow-up schedules',
          'Track and follow up on appointments, referrals, and post-visit interactions',
          'Automate care reminders and patient re-engagement sequences',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive administrative tasks — appointment reminders, follow-up sequences, report notifications — so your staff can focus on patient care.',
        points: [
          'Trigger appointment and follow-up reminder messages automatically',
          'Automate post-visit check-ins and prescription refill reminders',
          'Schedule and run patient feedback collection without manual effort',
          'Build multi-step patient communication journeys with logic-based automation',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage patient calls efficiently with intelligent routing, IVR menus, and real-time call monitoring — reducing wait times during peak hours.',
        points: [
          'Route inbound patient calls to the right department or agent automatically',
          'Deploy IVR menus to handle appointment booking without a live agent',
          'Monitor call activity and quality in real time',
          'Scale call handling capacity during peak hours without additional hardware',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Healthcare',
    description:
      'These are the Tekmorise products healthcare providers use to automate patient communication, manage patient relationships, and improve the overall care experience.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Connect with patients on WhatsApp for appointment reminders, lab report notifications, and real-time patient support at scale.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice agents that handle appointment queries, FAQ resolution, and patient support around the clock.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise patient records, visit history, and communication logs to build stronger, more coordinated patient relationships.',
        href: '/crm',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate appointment reminders, follow-up sequences, and prescription refill notifications without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Reduce call waiting times with intelligent routing, IVR menus, and real-time call monitoring for patient calls.',
        href: '/cloud-telephony',
      },
    ],
  },

  useCases: {
    eyebrow: 'Healthcare Use Cases',
    heading: 'How Healthcare Providers Use Tekmorise',
    description:
      'From automated appointment reminders to patient feedback collection — these are the most common ways healthcare providers use Tekmorise to improve care delivery and patient satisfaction.',
    items: [
      {
        Icon: Calendar,
        title: 'Appointment Reminders',
        description:
          'Automatically notify patients of upcoming appointments via WhatsApp or SMS, with easy rescheduling options to reduce no-shows.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
      {
        Icon: FileText,
        title: 'Lab Report Notifications',
        description:
          'Notify patients the moment lab reports are ready and share results securely through their preferred communication channel.',
        tags: ['WhatsApp Business API', 'CRM'],
      },
      {
        Icon: Activity,
        title: 'Patient Follow-ups',
        description:
          'Automate post-visit and post-treatment follow-up messages to check on patient recovery and encourage timely revisits.',
        tags: ['CRM', 'Workflow Automation'],
      },
      {
        Icon: Pill,
        title: 'Prescription Reminders',
        description:
          'Send automated medication and prescription refill reminders to help patients stay consistent with their treatment plans.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: Phone,
        title: 'Patient Support',
        description:
          'Handle appointment queries, general health questions, and support requests faster using AI-powered chatbots and intelligent call routing.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: Send,
        title: 'Feedback Collection',
        description:
          'Collect post-visit patient feedback and satisfaction surveys automatically — without any manual follow-up from your care team.',
        tags: ['WhatsApp Business API', 'Workflow Automation'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Healthcare Providers Can Expect',
    description:
      'These are the business outcomes healthcare providers work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Patient Communication',
        description:
          'Reduce response times to patient enquiries by automating routine communication across WhatsApp, phone, and messaging channels.',
      },
      {
        Icon: Calendar,
        color: 'text-teal-600',
        bg: 'bg-teal-50',
        title: 'Better Appointment Management',
        description:
          'Reduce missed appointments and scheduling conflicts with automated reminders, confirmations, and easy rescheduling options.',
      },
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Improved Patient Experience',
        description:
          'Build stronger patient relationships through proactive communication, timely updates, and personalised follow-up care.',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Streamlined Hospital Operations',
        description:
          'Eliminate repetitive manual tasks — reminders, follow-ups, report notifications — so administrative staff can focus on higher-value work.',
      },
      {
        Icon: TrendingUp,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Enhanced Staff Productivity',
        description:
          'Free up front-desk and care staff from repetitive coordination tasks by automating patient communication and call handling.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'ai-communication-solutions', 'cloud-telephony'],

  cta: {
    eyebrowLabel: 'Healthcare Industry Solutions',
    title: 'Transform Your Patient Communication Experience',
    description:
      'Modernize your healthcare communication with scalable AI-powered patient engagement solutions from Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#healthcare-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated healthcare success support',
  },
}
