import Link from 'next/link'
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react'
import {
  PRODUCT_GROUPS,
  PRODUCTS_HUB_ITEM,
  SOLUTION_ITEMS,
  RESOURCE_ITEMS,
  COMPANY_ITEMS,
} from '@/constants/navigation'

// Product groups split for the 2-column products section
const MESSAGING_VOICE = PRODUCT_GROUPS.filter(
  (g) => g.id === 'messaging' || g.id === 'voice'
)
const AI_BUSINESS_DIGITAL = PRODUCT_GROUPS.filter(
  (g) => g.id === 'ai' || g.id === 'platform'
)

// ── Shared primitives ─────────────────────────────────────────────────────────

function ColumnLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
      {children}
    </p>
  )
}

function FooterNavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm text-slate-500 transition-colors duration-150 hover:text-slate-900 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      {children}
    </Link>
  )
}

// ── Footer logo (matches mobile nav brand mark) ───────────────────────────────

function FooterLogo() {
  return (
    <Link
      href="/"
      aria-label="Tekmorise — Go to homepage"
      className="inline-flex items-center gap-2.5 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 shadow-sm">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3 4.5h10M8 4.5v7"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <div className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-tight text-slate-900">Tekmorise</span>
        <span className="mt-[3px] text-[10px] font-medium tracking-[0.05em] text-slate-500">
          Global Private Limited
        </span>
      </div>
    </Link>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export function Footer() {
  return (
    <footer className="print:hidden">
      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden border-t border-slate-200 bg-white">
        {/* Subtle top accent line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
        />
        {/* Soft radial brand tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.05) 0%, transparent 70%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center lg:px-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-blue-600">
            Intelligent Communication Platform
          </p>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ready to Transform Customer Communication?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg">
            Empower your business with AI-powered messaging, voice, automation, CRM, and digital
            solutions from Tekmorise.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Contact Sales
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main nav grid ────────────────────────────────────────────────────── */}
      <div className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-12 gap-x-8 gap-y-12">

            {/* ── Brand + Contact ── */}
            <div className="col-span-12 md:col-span-5 xl:col-span-3">
              <FooterLogo />

              <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-500">
                AI-powered customer communication and business automation—helping organizations
                connect, automate, and grow at scale.
              </p>

              <address className="mt-7 space-y-3.5 not-italic">
                <a
                  href="mailto:sales@tekmorise.com"
                  className="flex items-center gap-3 text-sm text-slate-500 transition-colors duration-150 hover:text-slate-900 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  sales@tekmorise.com
                </a>
                <a
                  href="tel:+918796621676"
                  className="flex items-center gap-3 text-sm text-slate-500 transition-colors duration-150 hover:text-slate-900 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  +91 8796621676
                </a>
                <div className="flex items-start gap-3 text-sm text-slate-500">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>Sector 3, Noida, Uttar Pradesh</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-500">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>Monday – Saturday, 9:00 AM – 8:30 PM</span>
                </div>
              </address>

              {/* Social links — Facebook + Instagram only */}
              <div className="mt-7 flex gap-2.5">
                <a
                  href="https://facebook.com/tekmorise"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tekmorise on Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-all duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Facebook className="h-[15px] w-[15px]" aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com/tekmorise"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tekmorise on Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-all duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Instagram className="h-[15px] w-[15px]" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com/company/tekmorise"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tekmorise on LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-all duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Linkedin className="h-[15px] w-[15px]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* ── Products (2-col internal grid) ── */}
            <div className="col-span-12 md:col-span-7 xl:col-span-5">
              <ColumnLabel>Products</ColumnLabel>
              <nav aria-label="Products">
                <FooterNavLink href={PRODUCTS_HUB_ITEM.href}>
                  <span className="font-semibold text-slate-700">All Products</span>
                </FooterNavLink>
                <div className="mt-6 grid grid-cols-2 gap-x-8">
                  {/* Left: Messaging + Voice */}
                  <div className="space-y-8">
                    {MESSAGING_VOICE.map((group) => (
                      <div key={group.id}>
                        <p className="mb-3 text-[11px] font-semibold text-slate-700">
                          {group.label}
                        </p>
                        <ul className="space-y-3" role="list">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <FooterNavLink href={item.href}>{item.label}</FooterNavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Right: AI & Automation + Business Platforms */}
                  <div className="space-y-8">
                    {AI_BUSINESS_DIGITAL.map((group) => (
                      <div key={group.id}>
                        <p className="mb-3 text-[11px] font-semibold text-slate-700">
                          {group.label}
                        </p>
                        <ul className="space-y-3" role="list">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <FooterNavLink href={item.href}>{item.label}</FooterNavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </nav>
            </div>

            {/* ── Solutions ── */}
            <div className="col-span-12 sm:col-span-6 xl:col-span-2">
              <ColumnLabel>Solutions</ColumnLabel>
              <nav aria-label="Industry solutions">
                <ul className="space-y-3" role="list">
                  {SOLUTION_ITEMS.map((item) => (
                    <li key={item.href}>
                      <FooterNavLink href={item.href}>{item.label}</FooterNavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* ── Company · Resources ── */}
            <div className="col-span-12 sm:col-span-6 xl:col-span-2">
              <nav aria-label="Company and resources">
                <div className="space-y-8">
                  <div>
                    <ColumnLabel>Company</ColumnLabel>
                    <ul className="space-y-3" role="list">
                      {COMPANY_ITEMS.map((item) => (
                        <li key={item.href}>
                          <FooterNavLink href={item.href}>{item.label}</FooterNavLink>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ColumnLabel>Resources</ColumnLabel>
                    <ul className="space-y-3" role="list">
                      {RESOURCE_ITEMS.map((item) => (
                        <li key={item.href}>
                          <FooterNavLink href={item.href}>{item.label}</FooterNavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </nav>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────────── */}
      <div className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-16">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-sm text-slate-500">
              © 2024–2026 Tekmorise Global Private Limited. All Rights Reserved.
            </p>
            <p className="text-xs text-slate-500">Founded February 2024 · Noida, India</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
