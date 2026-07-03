'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { X, ChevronDown, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  PRODUCT_GROUPS,
  SOLUTION_ITEMS,
  RESOURCE_ITEMS,
  COMPANY_ITEMS,
} from '@/constants/navigation'

// ─── Typed easing tuples ──────────────────────────────────────────────────────

const easeOutSmooth: [number, number, number, number] = [0.16, 1, 0.3, 1]
const easeInExpo: [number, number, number, number] = [0.95, 0.05, 0.795, 0.035]

// ─── Animation Variants ───────────────────────────────────────────────────────

const drawerVariants: Variants = {
  hidden: {
    x: '100%',
    transition: { duration: 0.28, ease: easeInExpo },
  },
  visible: {
    x: 0,
    transition: { duration: 0.32, ease: easeOutSmooth },
  },
}

const backdropVariants: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.25 } },
  visible: { opacity: 1, transition: { duration: 0.3 } },
}

const accordionVariants: Variants = {
  hidden: { height: 0, opacity: 0, transition: { duration: 0.25, ease: easeOutSmooth } },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.3, ease: easeOutSmooth },
  },
}

// ─── Section Label ────────────────────────────────────────────────────────────

function MobileSectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500 first:pt-0">
      {children}
    </p>
  )
}

// ─── Mobile Nav Item ──────────────────────────────────────────────────────────

function MobileNavItem({
  href,
  label,
  onClose,
}: {
  href: string
  label: string
  onClose: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className={cn(
        'flex items-center justify-between rounded-xl px-3 py-3',
        'text-sm font-medium text-slate-700 transition-colors duration-150',
        'hover:bg-slate-50 hover:text-slate-900',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
      )}
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
    </Link>
  )
}

// ─── MobileNav Component ──────────────────────────────────────────────────────

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

type MobileNavProps = {
  id: string
  onClose: () => void
  shouldReduceMotion: boolean
}

export function MobileNav({ id, onClose, shouldReduceMotion }: MobileNavProps) {
  const [productsOpen, setProductsOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  // ── Focus trap: focus the drawer on open, cycle Tab within it, restore
  // focus to whatever triggered it on close (WCAG 2.4.3 / the project's own
  // documented modal spec at .ai/DESIGN_SYSTEM.md §18).
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const dialog = dialogRef.current
    const firstFocusable = dialog?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)[0]
    firstFocusable?.focus()

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Tab' || !dialog) return
      const focusable = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [])

  const motion_drawerVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : drawerVariants

  const motion_backdropVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : backdropVariants

  const motion_accordionVariants = shouldReduceMotion
    ? { hidden: { opacity: 0, height: 0 }, visible: { opacity: 1, height: 'auto' } }
    : accordionVariants

  return (
    <>
      {/* Backdrop */}
      <motion.div
        variants={motion_backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="fixed inset-0 z-[290] bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <motion.div
        ref={dialogRef}
        id={id}
        variants={motion_drawerVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className={cn(
          'fixed inset-y-0 right-0 z-[300] flex w-full flex-col bg-white sm:max-w-sm',
          'border-l border-slate-200 shadow-[-20px_0_40px_rgba(0,0,0,0.10)]'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex h-[72px] items-center justify-between border-b border-slate-200 px-5">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5"
            aria-label="Tekmorise — Home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-600">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 4.5h10M8 4.5v7"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-[1.0625rem] font-bold tracking-tight text-slate-900">
              Tekmorise
            </span>
          </Link>

          <button
            onClick={onClose}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-lg',
              'text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
            )}
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable content */}
        <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile navigation">
          {/* Products — accordion */}
          <div>
            <button
              onClick={() => setProductsOpen((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl px-3 py-3',
                'text-sm font-medium text-slate-700 transition-colors duration-150',
                'hover:bg-slate-50 hover:text-slate-900',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
              )}
              aria-expanded={productsOpen}
              aria-controls="mobile-products-panel"
            >
              <span>Products</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 text-slate-500 transition-transform duration-200',
                  productsOpen && 'rotate-180 text-slate-600'
                )}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {productsOpen && (
                <motion.div
                  id="mobile-products-panel"
                  variants={motion_accordionVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="overflow-hidden"
                >
                  <div className="pt-2 pb-1 pl-2">
                    {PRODUCT_GROUPS.map((group) => (
                      <div key={group.id} className="mb-4 last:mb-0">
                        <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                          {group.label}
                        </p>
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className={cn(
                              'flex items-center gap-3 rounded-lg px-3 py-2.5',
                              'text-sm text-slate-600 transition-colors duration-150',
                              'hover:bg-blue-50 hover:text-slate-900',
                              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
                            )}
                          >
                            <div
                              className={cn(
                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                                item.iconBg
                              )}
                            >
                              <item.Icon
                                className={cn('h-3.5 w-3.5', item.iconColor)}
                                aria-hidden="true"
                              />
                            </div>
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Solutions */}
          <div className="mt-1">
            <MobileSectionLabel>Solutions</MobileSectionLabel>
            <div className="grid grid-cols-2 gap-x-2">
              {SOLUTION_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-3 py-2.5',
                    'text-sm text-slate-600 transition-colors duration-150',
                    'hover:bg-blue-50 hover:text-slate-900',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
                  )}
                >
                  <item.Icon className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="mt-1">
            <MobileSectionLabel>Resources</MobileSectionLabel>
            {RESOURCE_ITEMS.map((item) => (
              <MobileNavItem
                key={item.href}
                href={item.href}
                label={item.label}
                onClose={onClose}
              />
            ))}
          </div>

          {/* Company */}
          <div className="mt-1">
            <MobileSectionLabel>Company</MobileSectionLabel>
            {COMPANY_ITEMS.map((item) => (
              <MobileNavItem
                key={item.href}
                href={item.href}
                label={item.label}
                onClose={onClose}
              />
            ))}
          </div>
        </nav>

        {/* CTA Footer */}
        <div className="space-y-3 border-t border-slate-200 px-5 py-5">
          <Link
            href="/contact"
            onClick={onClose}
            className={cn(
              'flex w-full items-center justify-center rounded-xl',
              'bg-gradient-to-r from-blue-600 to-indigo-600',
              'px-5 py-3 text-sm font-semibold text-white shadow-sm',
              'transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
            )}
          >
            Contact Sales
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className={cn(
              'flex w-full items-center justify-center rounded-xl',
              'border border-slate-200 bg-slate-50',
              'px-5 py-3 text-sm font-medium text-slate-700',
              'transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
            )}
          >
            Request Demo
          </Link>
        </div>
      </motion.div>
    </>
  )
}
