import Link from 'next/link'
import {
  ArrowRight,
  Workflow,
  Globe,
  Sparkles,
  MessageCircle,
  Phone,
  MessageSquare,
  Users,
  Layers,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Product data ─────────────────────────────────────────────────────────────

type Product = {
  Icon: LucideIcon
  title: string
  description: string
  href: string
}

const PRODUCTS: Product[] = [
  {
    Icon: Workflow,
    title: 'Workflow Automation',
    description:
      'Automate repetitive business processes, approvals, notifications, and workflows to improve efficiency and productivity.',
    href: '/workflow-automation',
  },
  {
    Icon: Globe,
    title: 'Website Development',
    description:
      'Build modern, responsive, SEO-optimized websites that strengthen your online presence and generate business leads.',
    href: '/website-development',
  },
  {
    Icon: Sparkles,
    title: 'AI Solutions',
    description:
      'Deploy intelligent AI models to automate decisions, customer support, and operational workflows across your business.',
    href: '/ai-solutions',
  },
  {
    Icon: MessageCircle,
    title: 'WhatsApp Business API',
    description:
      'Engage customers at scale using the official WhatsApp Business API with automation and rich messaging.',
    href: '/whatsapp-business-api',
  },
  {
    Icon: Phone,
    title: 'Cloud Telephony',
    description:
      'Enable business calling with IVR, virtual numbers, call routing, recording, and intelligent voice solutions.',
    href: '/cloud-telephony',
  },
  {
    Icon: Users,
    title: 'CRM',
    description:
      'Manage leads, customers, sales, and communication from one centralized business platform.',
    href: '/crm',
  },
  {
    Icon: Layers,
    title: 'AI Communication Solutions',
    description:
      'Unify AI chatbots, voice agents, and messaging to automate every customer touchpoint in one platform.',
    href: '/ai-communication-solutions',
  },
  {
    Icon: MessageSquare,
    title: 'Omnichannel Messaging Solutions',
    description:
      'Reach customers across WhatsApp, RCS, SMS, and email from a unified messaging platform with real-time analytics.',
    href: '/messaging-solutions',
  },
]

// ─── Single product card ──────────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  return (
    <div
      className={[
        'group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-12 w-12 items-center justify-center rounded-xl',
          'bg-blue-50 ring-1 ring-blue-100',
          'transition-transform duration-200 group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <product.Icon className="h-6 w-6 text-indigo-600" />
      </div>

      <h3 className="mb-3 text-lg font-semibold leading-snug text-slate-900">
        {product.title}
      </h3>

      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600">
        {product.description}
      </p>

      <Link
        href={product.href}
        aria-label={`Learn more about ${product.title}`}
        className={[
          'inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-blue-600',
          'transition-colors duration-150 hover:text-blue-700',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
          'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
        ].join(' ')}
      >
        Learn More <span className="sr-only">about {product.title}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

// ─── Products Section ─────────────────────────────────────────────────────────

export function ProductsSection() {
  return (
    <section
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
      aria-labelledby="products-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">

        <div className="mb-16 text-center lg:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Our Products
            </span>
          </div>

          <h2
            id="products-heading"
            className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Our Products &amp; Services
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            Empower your business with AI-powered communication, automation, and digital
            solutions designed to improve customer engagement, streamline operations, and
            accelerate business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.title} product={product} />
          ))}
        </div>

      </div>
    </section>
  )
}
