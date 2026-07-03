// ─── Site ─────────────────────────────────────────────────────────────────────

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tekmorise.com'
export const SITE_NAME = 'Tekmorise'
export const SUPPORT_EMAIL = 'support@tekmorise.com'
export const SALES_EMAIL = 'sales@tekmorise.com'

// ─── Contact / Office ──────────────────────────────────────────────────────────

export const CONTACT_INFO = {
  address: 'Sector 3, Noida, Uttar Pradesh, India',
  phone: '+91 8796621676',
  phoneHref: 'tel:+918796621676',
  email: SALES_EMAIL,
  hours: {
    weekday: 'Monday – Saturday',
    weekdayTime: '9:00 AM – 8:30 PM',
    weekend: 'Sunday',
    weekendTime: 'Closed',
  },
} as const

// ─── Navigation ──────────────────────────────────────────────────────────────

export const HEADER_HEIGHT = 72 // px — matches --header-height CSS token

// ─── Animation ───────────────────────────────────────────────────────────────

export const MOTION = {
  duration: {
    fast: 0.15,
    default: 0.2,
    medium: 0.3,
    slow: 0.5,
    cinematic: 0.6,
    counter: 1.8,
    ambient: 4,
  },
  ease: {
    outSmooth: [0.16, 1, 0.3, 1] as const,
    outExpo: [0.19, 1, 0.22, 1] as const,
    outBack: [0.34, 1.56, 0.64, 1] as const,
    inExpo: [0.95, 0.05, 0.795, 0.035] as const,
    inOutSmooth: [0.45, 0, 0.55, 1] as const,
  },
  stagger: {
    tight: 0.03,
    default: 0.06,
    loose: 0.08,
    generous: 0.12,
  },
} as const

// ─── Breakpoints (match tailwind.config.ts) ───────────────────────────────────

export const BREAKPOINTS = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1440,
  '3xl': 1920,
} as const

// ─── Channels ────────────────────────────────────────────────────────────────

export const CHANNELS = [
  { id: 'sms',      label: 'SMS & RCS',    href: '/messaging-solutions',      color: '#5B4FE8' },
  { id: 'whatsapp', label: 'WhatsApp',     href: '/whatsapp-business-api',    color: '#25D366' },
  { id: 'voice',    label: 'Voice & IVR',  href: '/cloud-telephony',          color: '#F59E0B' },
  { id: 'email',    label: 'Email',        href: '/messaging-solutions',      color: '#3B82F6' },
] as const

// ─── Forms ───────────────────────────────────────────────────────────────────

/**
 * Single source of truth for the "Service Interested In" dropdown used by
 * every lead-capture form on the site (Contact page, homepage Contact
 * section, and any future form). The `value` of each option is the stable
 * identifier submitted to the backend — do not rename an existing value
 * once forms are wired to a real endpoint, only add new options.
 */
export const SERVICE_OPTIONS = [
  { value: 'ai-solutions',          label: 'AI Solutions'                     },
  { value: 'workflow-automation',   label: 'Workflow Automation'             },
  { value: 'cloud-telephony',       label: 'Cloud Telephony'                 },
  { value: 'crm',                   label: 'CRM'                              },
  { value: 'whatsapp-api',          label: 'WhatsApp Business API'           },
  { value: 'ai-communication',      label: 'AI Communication Solutions'      },
  { value: 'messaging-solutions',   label: 'Omnichannel Messaging Solutions' },
  { value: 'website-development',   label: 'Website Development'             },
  { value: 'other',                 label: 'Other'                            },
] as const
