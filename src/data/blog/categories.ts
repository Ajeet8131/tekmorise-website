import {
  Sparkles,
  MessageCircle,
  Workflow,
  Phone,
  Users,
  Globe,
  MessageSquare,
  BarChart3,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type BlogCategoryMeta = {
  slug: string
  title: string
  description: string
  Icon: LucideIcon
  iconColor: string
  iconBg: string
}

// Single source of truth for category identity — reused by the blog landing
// page, article cards, the article template's category badge, and the
// /resources/category/[slug] page.
export const BLOG_CATEGORIES: BlogCategoryMeta[] = [
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    description:
      'How AI assistants, predictive models, and intelligent automation are changing the way businesses operate and support customers.',
    Icon: Sparkles,
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50',
  },
  {
    slug: 'whatsapp-business-api',
    title: 'WhatsApp Business API',
    description:
      'Practical guides on using the WhatsApp Business API for support, notifications, and commerce at scale.',
    Icon: MessageCircle,
    iconColor: 'text-green-700',
    iconBg: 'bg-green-50',
  },
  {
    slug: 'workflow-automation',
    title: 'Workflow Automation',
    description:
      'Frameworks and examples for automating the repetitive approvals, notifications, and processes that slow growing teams down.',
    Icon: Workflow,
    iconColor: 'text-emerald-700',
    iconBg: 'bg-emerald-50',
  },
  {
    slug: 'cloud-telephony',
    title: 'Cloud Telephony',
    description:
      'What moving calling infrastructure to the cloud actually changes for routing, analytics, and customer experience.',
    Icon: Phone,
    iconColor: 'text-amber-700',
    iconBg: 'bg-amber-50',
  },
  {
    slug: 'crm',
    title: 'CRM',
    description:
      'Choosing, configuring, and getting real value out of a CRM as your team, customer base, and channels grow.',
    Icon: Users,
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    description:
      'Performance, conversion, and launch practices for business websites that need to do more than just look good.',
    Icon: Globe,
    iconColor: 'text-sky-700',
    iconBg: 'bg-sky-50',
  },
  {
    slug: 'customer-communication',
    title: 'Customer Communication',
    description:
      'Bringing WhatsApp, email, SMS, and voice together into one consistent, responsive customer conversation.',
    Icon: MessageSquare,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
  },
  {
    slug: 'industry-insights',
    title: 'Industry Insights',
    description:
      'Broader trends in business technology adoption, drawn from what we see across the industries we work with.',
    Icon: BarChart3,
    iconColor: 'text-slate-600',
    iconBg: 'bg-slate-100',
  },
]

const FALLBACK_CATEGORY: BlogCategoryMeta = BLOG_CATEGORIES[0]!

export function getCategoryMeta(title: string): BlogCategoryMeta {
  return BLOG_CATEGORIES.find((c) => c.title === title) ?? FALLBACK_CATEGORY
}

export function getCategoryBySlug(slug: string): BlogCategoryMeta | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug)
}
