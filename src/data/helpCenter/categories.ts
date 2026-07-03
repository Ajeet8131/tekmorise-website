import {
  MessageCircle,
  Layers,
  Users,
  Workflow,
  Phone,
  MessageSquare,
  Globe,
  CreditCard,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type HelpCategory = {
  slug: string
  title: string
  Icon: LucideIcon
  iconColor: string
  iconBg: string
}

// Help Center categories are their own taxonomy — distinct from the blog's
// editorial categories (data/blog/categories.ts). Each `slug` is reserved for
// a future /resources/help-center/[slug] category page, the same evolution
// the blog categories went through (static cards first, real pages once
// there is enough content to justify them).
export const HELP_CATEGORIES: HelpCategory[] = [
  {
    slug: 'whatsapp-business-api',
    title: 'WhatsApp Business API',
    Icon: MessageCircle,
    iconColor: 'text-green-600',
    iconBg: 'bg-green-50',
  },
  {
    slug: 'ai-communication-solutions',
    title: 'AI Communication Solutions',
    Icon: Layers,
    iconColor: 'text-indigo-600',
    iconBg: 'bg-indigo-50',
  },
  {
    slug: 'crm',
    title: 'CRM',
    Icon: Users,
    iconColor: 'text-violet-600',
    iconBg: 'bg-violet-50',
  },
  {
    slug: 'workflow-automation',
    title: 'Workflow Automation',
    Icon: Workflow,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
  },
  {
    slug: 'cloud-telephony',
    title: 'Cloud Telephony',
    Icon: Phone,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
  },
  {
    slug: 'omnichannel-messaging',
    title: 'Omnichannel Messaging',
    Icon: MessageSquare,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    Icon: Globe,
    iconColor: 'text-sky-600',
    iconBg: 'bg-sky-50',
  },
  {
    slug: 'account-billing',
    title: 'Account & Billing',
    Icon: CreditCard,
    iconColor: 'text-slate-600',
    iconBg: 'bg-slate-100',
  },
]
