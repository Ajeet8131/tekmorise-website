import Link from 'next/link'
import { ArrowRight, Workflow, Globe, Sparkles, MessageCircle, MessageSquare, Phone, Users, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Service catalog ──────────────────────────────────────────────────────────

type ServiceEntry = {
  title: string
  description: string
  href: string
  Icon: LucideIcon
  iconBg: string
  iconColor: string
  comingSoon?: boolean
}

const SERVICE_CATALOG: Record<string, ServiceEntry> = {
  'workflow-automation': {
    title: 'Workflow Automation',
    description:
      'Automate complex business processes, approvals, and notifications with intelligent no-code workflows.',
    href: '/workflow-automation',
    Icon: Workflow,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  'website-development': {
    title: 'Website Development',
    description:
      'Build modern, responsive, SEO-optimized websites designed to convert visitors into customers.',
    href: '/website-development',
    Icon: Globe,
    iconBg: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
  'ai-solutions': {
    title: 'AI Solutions',
    description:
      'Deploy intelligent AI models to automate decisions, customer support, and operational workflows.',
    href: '/ai-solutions',
    Icon: Sparkles,
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  'whatsapp-business-api': {
    title: 'WhatsApp Business API',
    description:
      'Engage customers at scale with AI chatbots, broadcast campaigns, and live support on WhatsApp.',
    href: '/whatsapp-business-api',
    Icon: MessageCircle,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  'cloud-telephony': {
    title: 'Cloud Telephony',
    description:
      'Manage every business call with IVR, intelligent routing, live monitoring, and call analytics.',
    href: '/cloud-telephony',
    Icon: Phone,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  crm: {
    title: 'CRM',
    description:
      'Unify customer data, sales pipelines, and communication history in one intelligent platform.',
    href: '/crm',
    Icon: Users,
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  'ai-communication-solutions': {
    title: 'AI Communication Solutions',
    description:
      'Deploy AI across chat, voice, WhatsApp, and web to automate every customer conversation.',
    href: '/ai-communication-solutions',
    Icon: Layers,
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  'messaging-solutions': {
    title: 'Omnichannel Messaging Solutions',
    description:
      'Reach customers across WhatsApp, RCS, SMS, and email — unified in one powerful platform.',
    href: '/messaging-solutions',
    Icon: MessageSquare,
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function RelatedCard({ entry }: { entry: ServiceEntry }) {
  const { Icon } = entry

  if (entry.comingSoon) {
    return (
      <div className="flex flex-col rounded-2xl border border-slate-100 bg-white p-7 opacity-60 shadow-sm">
        <div
          className={[
            'mb-5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-slate-100',
            entry.iconBg,
          ].join(' ')}
          aria-hidden="true"
        >
          <Icon className={`h-5 w-5 ${entry.iconColor}`} />
        </div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h3 className="text-[1.0625rem] font-semibold leading-snug text-slate-900">
            {entry.title}
          </h3>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Coming Soon
          </span>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-slate-500">{entry.description}</p>
      </div>
    )
  }

  return (
    <Link
      href={entry.href}
      className={[
        'group flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
        'transition-all duration-200',
        'hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_16px_40px_rgba(37,99,235,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
      ].join(' ')}
    >
      <div
        className={[
          'mb-5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-slate-100',
          'transition-transform duration-200 group-hover:scale-105',
          entry.iconBg,
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className={`h-5 w-5 ${entry.iconColor}`} />
      </div>
      <h3 className="mb-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {entry.title}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-500">{entry.description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors duration-150 group-hover:text-blue-700">
        Learn More
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function RelatedSolutions({ slugs }: { slugs: string[] }) {
  const entries = slugs.map((s) => SERVICE_CATALOG[s]).filter(Boolean) as ServiceEntry[]

  return (
    <section
      className="border-t border-slate-100 bg-slate-50/60 py-20 md:py-24"
      aria-labelledby="related-solutions-heading"
    >
      <div className="container">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Related Solutions
            </span>
          </div>
          <h2
            id="related-solutions-heading"
            className="mb-4 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Explore More Tekmorise Solutions
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-500">
            These solutions work alongside each other to give your business a complete
            communication and automation advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <RelatedCard key={entry.title} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  )
}
