import {
  GraduationCap,
  MessageCircle,
  Users,
  Phone,
  Sparkles,
  Workflow,
  Layers,
  MessageSquare,
  HeartHandshake,
  Bell,
  ClipboardList,
  Megaphone,
  UserCheck,
  FileText,
  Send,
  TrendingUp,
  Zap,
  ThumbsUp,
  Gauge,
} from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { EducationEcosystemIllustration } from './illustrations/EducationEcosystemIllustration'

/* ─── Theme (violet/fuchsia — Education brand accent) ────────────────────── */

const EDUCATION_THEME: IndustryConfig['theme'] = {
  badgeBorder: 'border-violet-100',
  badgeBg: 'bg-violet-50',
  badgeIconColor: 'text-violet-600',
  badgeTextColor: 'text-violet-700',
  heroBlobPrimary: 'bg-violet-50/70',
  heroBlobSecondary: 'bg-fuchsia-50/60',
  buttonPrimaryGradient: 'from-violet-500 to-fuchsia-500',
  buttonPrimaryHover: 'hover:from-violet-600 hover:to-fuchsia-600',
  buttonPrimaryShadow: 'hover:shadow-[0_6px_20px_rgba(139,92,246,0.40)]',
  buttonFocusRing: 'focus-visible:ring-violet-500',
  buttonSecondaryHover: 'hover:border-violet-300 hover:text-violet-700',
  iconBg: 'bg-violet-50',
  iconRing: 'ring-violet-100',
  iconText: 'text-violet-700',
  cardHoverBorder: 'hover:border-violet-100',
  linkText: 'text-violet-700',
  linkHoverText: 'group-hover:text-violet-800',
  relatedActiveBorder: 'border-violet-200',
  relatedActiveBg: 'bg-violet-50/40',
  relatedIconBg: 'bg-violet-100',
  relatedIconRing: 'ring-violet-200',
  relatedIconText: 'text-violet-600',
  relatedBadgeBg: 'bg-violet-700',
  ctaGradient: 'from-violet-500 via-fuchsia-500 to-violet-600',
  ctaButtonText: 'text-violet-600',
  ctaButtonHoverBg: 'hover:bg-violet-50',
  ctaFocusRingOffset: 'focus-visible:ring-offset-violet-500',
}

/* ─── Config ──────────────────────────────────────────────────────────────── */

export const EDUCATION_INDUSTRY: IndustryConfig = {
  slug: 'education',
  name: 'Education',
  breadcrumbLabel: 'Education Industry',
  theme: EDUCATION_THEME,

  seo: {
    title: 'Education Industry Solutions — AI-Powered Communication',
    description:
      'Help schools, colleges, and institutes modernise admissions, student engagement, and parent communication with AI-powered automation.',
    canonical: '/solutions/education',
  },

  hero: {
    eyebrowIcon: GraduationCap,
    eyebrowLabel: 'Education Industry Solutions',
    title: 'Modern Communication & Automation Solutions for Schools, Colleges & Institutes',
    description:
      'Tekmorise helps educational institutions modernise admissions, strengthen student engagement, keep parents informed, and automate everyday campus communication across every channel.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Education Solutions', href: '#education-solutions' },
    Illustration: EducationEcosystemIllustration,
  },

  challenges: {
    eyebrow: 'Industry Challenges',
    heading: 'Challenges Educational Institutions Face Today',
    description:
      'Schools, colleges, and institutes manage admissions, student support, and parent communication across a growing number of channels. These are the gaps that make it difficult to keep every stakeholder informed and engaged.',
    items: [
      {
        Icon: ClipboardList,
        title: 'Admission Inquiries',
        description:
          'Prospective students and parents reach out across calls, forms, and messaging apps with admission questions, and manually tracking every inquiry makes timely follow-up difficult.',
      },
      {
        Icon: MessageSquare,
        title: 'Student Communication',
        description:
          'Sharing timetables, assignments, and academic updates with students across multiple channels consistently is difficult to manage manually as institutions grow.',
      },
      {
        Icon: HeartHandshake,
        title: 'Parent Engagement',
        description:
          'Parents expect regular updates on attendance, performance, and campus activity, but coordinating this communication manually places a heavy load on administrative staff.',
      },
      {
        Icon: Bell,
        title: 'Fee Reminders',
        description:
          'Manually following up on fee due dates and payment schedules is time-consuming and inconsistent, often leading to delayed payments and repeated calls to parents.',
      },
      {
        Icon: UserCheck,
        title: 'Attendance Notifications',
        description:
          'Informing parents about student attendance in real time requires a structured communication process that most institutions still handle manually.',
      },
      {
        Icon: Megaphone,
        title: 'Event Announcements',
        description:
          'Communicating exams, holidays, and campus events to students and parents across multiple channels consistently is difficult without a centralised system.',
      },
      {
        Icon: Workflow,
        title: 'Manual Administrative Work',
        description:
          'Admissions follow-ups, fee reminders, and notifications are often handled manually by staff, creating repetitive work that takes time away from student-facing priorities.',
      },
      {
        Icon: Phone,
        title: 'Student Support',
        description:
          'Handling queries related to courses, schedules, and campus services at scale is challenging without a system that can manage routine requests efficiently.',
      },
    ],
  },

  howWeHelp: {
    eyebrow: 'How We Help',
    heading: 'How Tekmorise Helps Educational Institutions',
    description:
      'Tekmorise connects your admissions, academic, and administrative touchpoints — WhatsApp, phone, and CRM — into one intelligent platform that automates communication across your entire campus.',
    items: [
      {
        Icon: MessageCircle,
        title: 'WhatsApp Business API',
        description:
          'Reach students and parents directly on WhatsApp — the channel they already use daily — for admission updates, fee reminders, and attendance notifications.',
        points: [
          'Send automated admission status updates and enrollment confirmations on WhatsApp',
          'Deliver fee reminders and payment due-date notifications to parents',
          'Share attendance alerts and academic updates through a verified business channel',
          'Handle routine admission and student queries with quick-reply automation',
        ],
      },
      {
        Icon: Users,
        title: 'CRM',
        description:
          'Centralise admission enquiries, student records, and communication history in one place to support consistent, informed engagement with students and parents.',
        points: [
          'Maintain unified student and parent profiles across the enrollment journey',
          'Track admission enquiries from first contact through to enrollment',
          'Segment students and parents for relevant academic and event communication',
          'Give admissions and academic staff visibility into history before every interaction',
        ],
      },
      {
        Icon: Sparkles,
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine admission and student queries around the clock, with clear escalation paths to staff when needed.',
        points: [
          'Resolve common admission and course-related queries through AI-assisted conversations',
          'Offer round-the-clock query handling across chat and voice channels',
          'Escalate complex or urgent requests to the right department automatically',
          'Maintain consistent, on-brand responses across every student interaction',
        ],
      },
      {
        Icon: Workflow,
        title: 'Workflow Automation',
        description:
          'Automate repetitive administrative tasks — admission follow-ups, fee reminders, attendance notifications — so your staff can focus on students.',
        points: [
          'Trigger admission follow-up and enrollment reminder messages automatically',
          'Automate fee reminder and attendance notification sequences',
          'Schedule event announcement workflows based on the academic calendar',
          'Build multi-step communication journeys for admissions and student support',
        ],
      },
      {
        Icon: Phone,
        title: 'Cloud Telephony',
        description:
          'Manage admission and support calls efficiently with intelligent routing, IVR menus, and real-time monitoring — helping reduce wait times during peak admission periods.',
        points: [
          'Route inbound calls to the right department based on caller intent',
          'Deploy IVR menus for admissions, fee enquiries, and general support',
          'Monitor call volumes and staff availability in real time',
          'Scale call handling capacity during peak admission season without additional hardware',
        ],
      },
      {
        Icon: Layers,
        title: 'Omnichannel Messaging',
        description:
          'Reach students, parents, and alumni across WhatsApp, RCS, SMS, and email from a single platform, with unified delivery tracking for every message you send.',
        points: [
          'Manage all student and parent communication channels from one platform',
          'Send event announcements and campaigns based on student or parent segments',
          'Track message delivery across channels for administrative recordkeeping',
          'Maintain a consistent communication experience across every touchpoint',
        ],
      },
    ],
  },

  solutions: {
    eyebrow: 'Recommended Solutions',
    heading: 'Tekmorise Solutions for Education',
    description:
      'These are the Tekmorise products schools, colleges, and institutes use to automate admissions, student communication, and everyday campus operations.',
    items: [
      {
        Icon: MessageCircle,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'WhatsApp Business API',
        description:
          'Reach students and parents on WhatsApp for admission updates, fee reminders, and attendance notifications.',
        href: '/whatsapp-business-api',
      },
      {
        Icon: Users,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'CRM',
        description:
          'Centralise admission enquiries, student records, and communication history for consistent, informed engagement.',
        href: '/crm',
      },
      {
        Icon: Sparkles,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'AI Communication Solutions',
        description:
          'Deploy AI chatbots and voice assistants to handle routine admission and student queries around the clock.',
        href: '/ai-communication-solutions',
      },
      {
        Icon: Workflow,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Workflow Automation',
        description:
          'Automate admission follow-ups, fee reminders, and attendance notification workflows without manual effort.',
        href: '/workflow-automation',
      },
      {
        Icon: Phone,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
        title: 'Cloud Telephony',
        description:
          'Manage admission and support calls with intelligent routing, IVR menus, and real-time monitoring.',
        href: '/cloud-telephony',
      },
      {
        Icon: Layers,
        color: 'text-cyan-600',
        bg: 'bg-cyan-50',
        title: 'Omnichannel Messaging',
        description:
          'Reach students, parents, and alumni across WhatsApp, RCS, SMS, and email from one unified platform.',
        href: '/messaging-solutions',
      },
    ],
  },

  useCases: {
    eyebrow: 'Business Use Cases',
    heading: 'How Educational Institutions Use Tekmorise',
    description:
      'From admission enquiries to alumni engagement — these are the most common ways schools, colleges, and institutes use Tekmorise to support students, parents, and daily campus operations.',
    items: [
      {
        Icon: ClipboardList,
        title: 'Admission Enquiries',
        description:
          'Capture and respond to admission enquiries automatically across WhatsApp, phone, and web forms, and route qualified leads to the admissions team.',
        tags: ['WhatsApp Business API', 'AI Communication Solutions'],
      },
      {
        Icon: Bell,
        title: 'Fee Payment Reminders',
        description:
          'Send scheduled fee reminders to parents ahead of due dates to support timely payments and reduce follow-up calls.',
        tags: ['Workflow Automation', 'WhatsApp Business API'],
      },
      {
        Icon: UserCheck,
        title: 'Attendance Alerts',
        description:
          'Notify parents automatically when a student is marked absent or arrives late, keeping them informed in real time.',
        tags: ['Workflow Automation', 'CRM'],
      },
      {
        Icon: FileText,
        title: 'Exam Notifications',
        description:
          'Share exam schedules, hall tickets, and result announcements with students and parents across their preferred channel.',
        tags: ['Omnichannel Messaging', 'WhatsApp Business API'],
      },
      {
        Icon: HeartHandshake,
        title: 'Parent Communication',
        description:
          'Keep parents informed on academic performance, campus updates, and school announcements through consistent, scheduled communication.',
        tags: ['CRM', 'Omnichannel Messaging'],
      },
      {
        Icon: Phone,
        title: 'Student Helpdesk',
        description:
          'Handle course, schedule, and campus service queries faster using AI-assisted responses alongside intelligent call routing.',
        tags: ['AI Communication Solutions', 'Cloud Telephony'],
      },
      {
        Icon: Megaphone,
        title: 'Event Announcements',
        description:
          'Broadcast exams, holidays, and campus events to students and parents across WhatsApp, SMS, and email from one platform.',
        tags: ['Omnichannel Messaging', 'Workflow Automation'],
      },
      {
        Icon: Send,
        title: 'Alumni Engagement',
        description:
          'Stay connected with alumni through newsletters, event invitations, and networking updates sent directly to their preferred channel.',
        tags: ['Omnichannel Messaging', 'CRM'],
      },
    ],
  },

  outcomes: {
    eyebrow: 'Expected Outcomes',
    heading: 'What Educational Institutions Can Expect',
    description:
      'These are the outcomes schools, colleges, and institutes work towards when implementing Tekmorise communication and automation solutions.',
    items: [
      {
        Icon: Zap,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
        title: 'Faster Student Communication',
        description:
          'Respond to student and admission queries more quickly by automating routine communication across WhatsApp, voice, and messaging channels.',
      },
      {
        Icon: ThumbsUp,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
        title: 'Better Parent Engagement',
        description:
          'Keep parents consistently informed on attendance, fees, and academic updates through structured, scheduled communication.',
      },
      {
        Icon: TrendingUp,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        title: 'Streamlined Admissions',
        description:
          'Follow up with prospective students more consistently and route qualified enquiries to the right team without manual tracking.',
      },
      {
        Icon: Workflow,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Reduced Administrative Work',
        description:
          'Automate repetitive reminders, notifications, and follow-ups so administrative staff can focus on higher-value student-facing work.',
      },
      {
        Icon: GraduationCap,
        color: 'text-fuchsia-600',
        bg: 'bg-fuchsia-50',
        title: 'Improved Student Experience',
        description:
          'Support smoother admissions, clearer academic updates, and more consistent communication across the entire student journey.',
      },
      {
        Icon: Gauge,
        color: 'text-violet-600',
        bg: 'bg-violet-50',
        title: 'Higher Operational Efficiency',
        description:
          'Bring admissions, student communication, and campus notifications together on one platform to simplify day-to-day operations.',
      },
    ],
  },

  relatedSolutionSlugs: ['whatsapp-business-api', 'crm', 'ai-communication-solutions'],

  cta: {
    eyebrowLabel: 'Education Industry Solutions',
    title: "Modernise Your Institution's Communication",
    description:
      'Deliver connected, automated communication for admissions, students, and parents across your entire campus with Tekmorise.',
    primaryCta: { label: 'Contact Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Solutions', href: '#education-solutions' },
    footnote: 'No setup fees · Tailored implementation · Dedicated education success support',
  },
}
