/**
 * Navigation data for the global header.
 * Imported only from Client Components — LucideIcon components are not
 * serializable and cannot be passed across the Server/Client boundary as props.
 */

import {
  MessageCircle,
  MessageSquare,
  Mail,
  Phone,
  Workflow,
  Globe,
  Users,
  Sparkles,
  Layers,
  ShoppingBag,
  Heart,
  Building2,
  GraduationCap,
  Truck,
  Home,
  Plane,
  Package,
  BookOpen,
  BarChart3,
  LifeBuoy,
  Info,
  LayoutGrid,
  ShieldCheck,
  Scale,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

export type ProductItem = {
  label: string
  href: string
  description: string
  Icon: LucideIcon
  iconColor: string
  iconBg: string
}

export type ProductGroup = {
  id: string
  label: string
  items: ProductItem[]
}

export type SimpleNavItem = {
  label: string
  href: string
  description: string
  Icon: LucideIcon
}

export type NavLinkItem = {
  id: 'products' | 'solutions' | 'resources' | 'company'
  label: string
}

// ─── Primary Nav Links ────────────────────────────────────────────────────────

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'products',  label: 'Products'  },
  { id: 'solutions', label: 'Solutions' },
  { id: 'resources', label: 'Resources' },
  { id: 'company',   label: 'Company'   },
]

// ─── Products ─────────────────────────────────────────────────────────────────

/** Links to the Products Hub (/products) — the parent landing page for
 * every product detail page below. Rendered separately from PRODUCT_GROUPS
 * since it isn't itself a product category. */
export const PRODUCTS_HUB_ITEM: ProductItem = {
  label: 'All Products',
  href: '/products',
  description: 'Browse the complete product portfolio in one place',
  Icon: LayoutGrid,
  iconColor: 'text-blue-600',
  iconBg: 'bg-blue-50',
}

export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    id: 'messaging',
    label: 'Messaging',
    items: [
      {
        label: 'WhatsApp Business API',
        href: '/whatsapp-business-api',
        description: "Engage customers on the world's most popular messaging platform.",
        Icon: MessageCircle,
        iconColor: 'text-green-600',
        iconBg: 'bg-green-50',
      },
      {
        label: 'Omnichannel Messaging Solutions',
        href: '/messaging-solutions',
        description: 'WhatsApp, RCS, SMS, and email unified in one messaging platform.',
        Icon: MessageSquare,
        iconColor: 'text-violet-600',
        iconBg: 'bg-violet-50',
      },
    ],
  },
  {
    id: 'voice',
    label: 'Voice',
    items: [
      {
        label: 'Cloud Telephony',
        href: '/cloud-telephony',
        description: 'Enterprise calling with intelligent routing and real-time analytics.',
        Icon: Phone,
        iconColor: 'text-amber-600',
        iconBg: 'bg-amber-50',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    items: [
      {
        label: 'AI Solutions',
        href: '/ai-solutions',
        description: 'Automate decisions, support, and operations with intelligent AI models.',
        Icon: Sparkles,
        iconColor: 'text-violet-600',
        iconBg: 'bg-violet-50',
      },
      {
        label: 'AI Communication Solutions',
        href: '/ai-communication-solutions',
        description: 'Unify AI chat, voice, and messaging across every customer touchpoint.',
        Icon: Layers,
        iconColor: 'text-indigo-600',
        iconBg: 'bg-indigo-50',
      },
      {
        label: 'Workflow Automation',
        href: '/workflow-automation',
        description: 'Automate complex business processes with intelligent no-code workflows.',
        Icon: Workflow,
        iconColor: 'text-emerald-600',
        iconBg: 'bg-emerald-50',
      },
    ],
  },
  {
    id: 'platform',
    label: 'Business Platforms',
    items: [
      {
        label: 'CRM',
        href: '/crm',
        description: 'Unified customer data and full communication history in one place.',
        Icon: Users,
        iconColor: 'text-indigo-600',
        iconBg: 'bg-indigo-50',
      },
      {
        label: 'Website Development',
        href: '/website-development',
        description: 'Custom-built, high-performance websites designed to convert and scale.',
        Icon: Globe,
        iconColor: 'text-sky-600',
        iconBg: 'bg-sky-50',
      },
    ],
  },
]

// ─── Solutions ────────────────────────────────────────────────────────────────

export const SOLUTION_ITEMS: SimpleNavItem[] = [
  {
    label: 'Retail',
    href: '/solutions/retail',
    Icon: ShoppingBag,
    description: 'Personalised customer journeys at scale',
  },
  {
    label: 'Healthcare',
    href: '/solutions/healthcare',
    Icon: Heart,
    description: 'Patient communication and appointment reminders',
  },
  {
    label: 'Banking & Finance',
    href: '/solutions/banking-finance',
    Icon: Building2,
    description: 'Secure OTP and financial alerts',
  },
  {
    label: 'Education',
    href: '/solutions/education',
    Icon: GraduationCap,
    description: 'Student engagement and retention',
  },
  {
    label: 'Logistics',
    href: '/solutions/logistics',
    Icon: Truck,
    description: 'Real-time delivery tracking',
  },
  {
    label: 'Real Estate',
    href: '/solutions/real-estate',
    Icon: Home,
    description: 'Lead nurturing and property alerts',
  },
  {
    label: 'Travel & Hospitality',
    href: '/solutions/travel-hospitality',
    Icon: Plane,
    description: 'Booking confirmations and rebooking',
  },
  {
    label: 'E-commerce',
    href: '/solutions/ecommerce',
    Icon: Package,
    description: 'Cart recovery and order notifications',
  },
]

// ─── Resources ────────────────────────────────────────────────────────────────

export const RESOURCE_ITEMS: SimpleNavItem[] = [
  {
    label: 'Resources Hub',
    href: '/resources',
    Icon: LayoutGrid,
    description: 'Everything in one place — articles, guides, and support',
  },
  {
    label: 'Blog',
    href: '/resources/blog',
    Icon: BookOpen,
    description: 'Guides, tutorials, and industry insights',
  },
  {
    label: 'Help Center',
    href: '/resources/help-center',
    Icon: LifeBuoy,
    description: 'Guides and support for every product',
  },
  {
    label: 'Customer Success Stories',
    href: '/resources/case-studies',
    Icon: BarChart3,
    description: 'Real results from enterprise customers',
  },
]

// ─── Company ──────────────────────────────────────────────────────────────────

export const COMPANY_ITEMS: SimpleNavItem[] = [
  {
    label: 'About Us',
    href: '/about',
    Icon: Info,
    description: 'Our mission, team, and story',
  },
  {
    label: 'Contact Us',
    href: '/contact',
    Icon: Mail,
    description: 'Talk to our team today',
  },
  {
    label: 'Privacy Policy',
    href: '/privacy-policy',
    Icon: ShieldCheck,
    description: 'How we collect, use, and protect your data',
  },
  {
    label: 'Terms & Conditions',
    href: '/terms-and-conditions',
    Icon: Scale,
    description: 'The terms governing use of our services',
  },
]
