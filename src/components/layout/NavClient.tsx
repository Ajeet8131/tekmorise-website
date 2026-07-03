'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_LINKS } from '@/constants/navigation'
import type { NavLinkItem } from '@/constants/navigation'

// NavOverlays (mega menu panel, backdrop, mobile drawer) is the only part of
// the header that needs Framer Motion — it's 100% hidden until the user
// hovers/taps, so it's code-split out of the initial nav bundle rather than
// forcing every page load to pay for the animation library up front.
const NavOverlays = dynamic(
  () => import('./NavOverlays').then((mod) => mod.NavOverlays),
  { ssr: false }
)

// ─── Logo ─────────────────────────────────────────────────────────────────────

function Logo() {
  return (
    <Link
      href="/"
      aria-label="Tekmorise — Return to homepage"
      className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
    >
      {/* Icon mark */}
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 shadow-sm"
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 4.5h10M8 4.5v7"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {/* Wordmark */}
      <span className="text-[1.125rem] font-bold tracking-[-0.03em] text-slate-900">
        Tekmorise
      </span>
    </Link>
  )
}

// ─── Nav Button ───────────────────────────────────────────────────────────────

type NavButtonProps = {
  link: NavLinkItem
  isOpen: boolean
  isActive: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClick: () => void
}

function NavButton({
  link,
  isOpen,
  isActive,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: NavButtonProps) {
  return (
    <button
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      aria-haspopup="true"
      aria-expanded={isOpen}
      aria-current={isActive ? 'true' : undefined}
      aria-label={`${link.label} menu`}
      className={cn(
        'group relative flex items-center gap-1 rounded-lg px-4 py-2.5',
        'text-sm font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
        isOpen
          ? 'bg-slate-100 text-slate-900'
          : isActive
          ? 'text-slate-900 hover:bg-slate-100/70'
          : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
      )}
    >
      <span>{link.label}</span>
      <ChevronDown
        className={cn(
          'h-3.5 w-3.5 transition-all duration-150',
          isOpen ? 'rotate-180 text-slate-600' : 'text-slate-500'
        )}
        aria-hidden="true"
      />

      {/* Active page underline indicator */}
      <span
        className={cn(
          'absolute bottom-0 left-3.5 right-3.5 h-[2px] origin-center rounded-full bg-blue-600',
          'transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        )}
        aria-hidden="true"
      />
    </button>
  )
}

// ─── NavClient ────────────────────────────────────────────────────────────────

export function NavClient() {
  const pathname = usePathname()

  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  // ── Scroll detection ────────────────────────────────────────────────────
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // ── Close on route change ───────────────────────────────────────────────
  useEffect(() => {
    setActiveMenu(null)
    setMobileOpen(false)
  }, [pathname])

  // ── Escape key ──────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  // ── Body scroll lock (mobile nav only — mega menu does not lock scroll) ─
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // ── Warm the mega menu / mobile nav chunk once the page is idle ────────
  // Keeps Framer Motion out of the critical initial bundle while still
  // having it ready before the user's first hover/tap in the common case.
  useEffect(() => {
    const idle =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback
        : (cb: () => void) => setTimeout(cb, 1)
    idle(() => {
      import('./NavOverlays')
    })
  }, [])

  // ── Mega menu hover bridge ──────────────────────────────────────────────
  const openMenu = useCallback((id: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
    setActiveMenu(id)
  }, [])

  const scheduleClose = useCallback(() => {
    closeTimeout.current = setTimeout(() => setActiveMenu(null), 200)
  }, [])

  const cancelClose = useCallback(() => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
  }, [])

  const toggleMenu = useCallback((id: string) => {
    setActiveMenu((prev) => (prev === id ? null : id))
  }, [])

  // ── Active section detection ────────────────────────────────────────────
  function isActive(id: string): boolean {
    switch (id) {
      case 'products':
        return (
          pathname === '/products' ||
          pathname === '/workflow-automation' ||
          pathname === '/website-development' ||
          pathname === '/whatsapp-business-api' ||
          pathname === '/cloud-telephony' ||
          pathname === '/crm' ||
          pathname === '/ai-solutions' ||
          pathname === '/ai-communication-solutions' ||
          pathname === '/messaging-solutions'
        )
      case 'solutions':
        return pathname.startsWith('/solutions')
      case 'resources':
        return pathname.startsWith('/resources')
      case 'company':
        return (
          pathname.startsWith('/about') ||
          pathname.startsWith('/contact') ||
          pathname.startsWith('/privacy-policy') ||
          pathname.startsWith('/terms-and-conditions')
        )
      default:
        return false
    }
  }

  const isGlass = scrolled || activeMenu !== null

  return (
    <>
      {/* ── Fixed wrapper — header bar + mega menu panel ─────────────── */}
      <div className="fixed inset-x-0 top-0 z-[200] print:hidden">
        {/* Header bar */}
        <header
          className={cn(
            'relative h-[72px] w-full transition-all duration-300',
            isGlass
              ? [
                  'bg-white/95',
                  'backdrop-blur-md',
                  'saturate-150',
                  'border-b border-slate-200',
                  'shadow-[0_1px_0_0_#e2e8f0,0_4px_16px_rgba(0,0,0,0.04)]',
                ]
              : ['bg-white', 'border-b border-slate-200/60']
          )}
        >
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 lg:px-8">
            <Logo />

            {/* Desktop nav */}
            <nav
              role="navigation"
              aria-label="Main navigation"
              className="hidden lg:flex items-center"
            >
              <ul className="flex items-center gap-1" role="list">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <NavButton
                      link={link}
                      isOpen={activeMenu === link.id}
                      isActive={isActive(link.id)}
                      onMouseEnter={() => openMenu(link.id)}
                      onMouseLeave={scheduleClose}
                      onClick={() => toggleMenu(link.id)}
                    />
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                href="/contact"
                className={cn(
                  'inline-flex items-center justify-center rounded-lg border border-slate-200',
                  'px-4 py-2.5 text-sm font-medium text-slate-600 bg-white',
                  'transition-all duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 active:scale-[0.98]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'
                )}
              >
                Request Demo
              </Link>
              <Link
                href="/contact"
                className={cn(
                  'inline-flex items-center justify-center rounded-lg',
                  'bg-gradient-to-r from-blue-600 to-indigo-600',
                  'px-5 py-2.5 text-sm font-semibold text-white shadow-sm',
                  'transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_4px_14px_rgba(37,99,235,0.35)] active:scale-[0.98] active:shadow-sm',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
                )}
              >
                Contact Sales
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-lg lg:hidden',
                'text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
              )}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      {/* Mega menu panel, backdrop, and mobile drawer — lazy-loaded, see NavOverlays */}
      <NavOverlays
        activeMenu={activeMenu}
        mobileOpen={mobileOpen}
        onCloseMenu={() => setActiveMenu(null)}
        onCloseMobile={() => setMobileOpen(false)}
        cancelClose={cancelClose}
        scheduleClose={scheduleClose}
      />
    </>
  )
}
