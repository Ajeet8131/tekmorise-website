import { ShoppingBag, Globe, Users, BarChart3, Sparkles, Bell, Phone, Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/**
 * Master list of every industry solution surfaced in the "Related Industries"
 * grid. Adding a new industry page later means adding a config file in
 * `src/data/industries/`, then creating `src/app/solutions/<slug>/page.tsx` —
 * this catalog entry alone does not create a page.
 */
export type IndustryCatalogEntry = {
  slug: string
  title: string
  Icon: LucideIcon
  description: string
}

export const INDUSTRY_CATALOG: IndustryCatalogEntry[] = [
  {
    slug: 'retail',
    title: 'Retail',
    Icon: ShoppingBag,
    description: 'Personalised customer engagement, order automation, and omnichannel communication.',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce',
    Icon: Globe,
    description: 'Cart recovery, order updates, AI support, and personalised customer communication.',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    Icon: Users,
    description: 'Patient communication, appointment reminders, and healthcare support.',
  },
  {
    slug: 'banking-finance',
    title: 'Banking & Finance',
    Icon: BarChart3,
    description: 'Secure customer notifications, AI-powered support, and financial communication.',
  },
  {
    slug: 'education',
    title: 'Education',
    Icon: Sparkles,
    description: 'Student engagement, admissions, notifications, and learning communication.',
  },
  {
    slug: 'logistics',
    title: 'Logistics',
    Icon: Bell,
    description: 'Shipment updates, delivery notifications, and supply chain communication.',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    Icon: Phone,
    description: 'Lead nurturing, automated follow-ups, and property inquiry management.',
  },
  {
    slug: 'travel-hospitality',
    title: 'Travel & Hospitality',
    Icon: Send,
    description: 'Booking confirmations, travel updates, and personalised guest experiences.',
  },
]
