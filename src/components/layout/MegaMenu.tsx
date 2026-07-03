'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  PRODUCT_GROUPS,
  PRODUCTS_HUB_ITEM,
  SOLUTION_ITEMS,
  RESOURCE_ITEMS,
  COMPANY_ITEMS,
} from '@/constants/navigation'
import type { ProductItem, SimpleNavItem } from '@/constants/navigation'

// ─── Typed easing tuples (Framer Motion v12 requires explicit 4-tuple) ────────

const easeOutSmooth: [number, number, number, number] = [0.16, 1, 0.3, 1]
const easeInExpo: [number, number, number, number] = [0.95, 0.05, 0.795, 0.035]

// ─── Animation Variants ───────────────────────────────────────────────────────

export const panelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.1, ease: easeInExpo },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease: easeOutSmooth },
  },
}

// ─── Product Item ─────────────────────────────────────────────────────────────

function ProductNavItem({
  item,
  pathname,
  onClose,
}: {
  item: ProductItem
  pathname: string
  onClose: () => void
}) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      aria-current={pathname === item.href ? 'page' : undefined}
      className={cn(
        'group flex items-center gap-4 rounded-xl p-3',
        'transition-all duration-150 hover:bg-blue-50 hover:shadow-[0_1px_4px_rgba(0,0,0,0.06)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
      )}
    >
      <div
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
          'ring-1 ring-slate-900/[0.06] transition-transform duration-150 group-hover:scale-105',
          item.iconBg
        )}
      >
        <item.Icon className={cn('h-[18px] w-[18px]', item.iconColor)} aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800 transition-colors duration-150 group-hover:text-slate-900">
          {item.label}
        </p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 transition-colors duration-150 group-hover:text-slate-600">
          {item.description}
        </p>
      </div>
      <ChevronRight
        className="h-3.5 w-3.5 shrink-0 text-slate-300 opacity-0 transition-all duration-150 group-hover:translate-x-1 group-hover:text-blue-500 group-hover:opacity-100"
        aria-hidden="true"
      />
    </Link>
  )
}

// ─── Simple Dropdown Item ─────────────────────────────────────────────────────

function SimpleNavLink({
  item,
  pathname,
  onClose,
}: {
  item: SimpleNavItem
  pathname: string
  onClose: () => void
}) {
  return (
    <Link
      href={item.href}
      onClick={onClose}
      aria-current={pathname === item.href ? 'page' : undefined}
      className={cn(
        'group flex items-center gap-4 rounded-xl p-3',
        'transition-all duration-150 hover:bg-blue-50 hover:shadow-[0_1px_4px_rgba(0,0,0,0.06)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 ring-1 ring-slate-900/[0.04] transition-colors duration-150 group-hover:bg-blue-100">
        <item.Icon
          className="h-4 w-4 text-slate-500 transition-colors duration-150 group-hover:text-blue-600"
          aria-hidden="true"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-800 transition-colors duration-150 group-hover:text-slate-900">
          {item.label}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500 transition-colors duration-150 group-hover:text-slate-600">
          {item.description}
        </p>
      </div>
      <ChevronRight
        className="h-3 w-3 shrink-0 text-slate-300 opacity-0 transition-all duration-150 group-hover:translate-x-1 group-hover:text-blue-500 group-hover:opacity-100"
        aria-hidden="true"
      />
    </Link>
  )
}

// ─── Category Label ───────────────────────────────────────────────────────────

function CategoryLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
      {children}
    </p>
  )
}

// ─── Products Panel ───────────────────────────────────────────────────────────

export function ProductsPanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const messaging = PRODUCT_GROUPS.find((g) => g.id === 'messaging')
  const voice     = PRODUCT_GROUPS.find((g) => g.id === 'voice')
  const ai        = PRODUCT_GROUPS.find((g) => g.id === 'ai')
  const platform  = PRODUCT_GROUPS.find((g) => g.id === 'platform')

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="w-full"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-2 border-b border-slate-100 pb-4 pt-8">
          <ProductNavItem item={PRODUCTS_HUB_ITEM} pathname={pathname} onClose={onClose} />
        </div>
        <div className="grid grid-cols-[5fr_4fr] gap-x-12 pb-10">

          {/* Left — Messaging + Voice */}
          <div className="space-y-8 border-r border-slate-100 pr-12">
            {messaging && (
              <div>
                <CategoryLabel>{messaging.label}</CategoryLabel>
                <div className="space-y-1">
                  {messaging.items.map((item) => (
                    <ProductNavItem key={item.href} item={item} pathname={pathname} onClose={onClose} />
                  ))}
                </div>
              </div>
            )}
            {voice && (
              <div>
                <CategoryLabel>{voice.label}</CategoryLabel>
                <div className="space-y-1">
                  {voice.items.map((item) => (
                    <ProductNavItem key={item.href} item={item} pathname={pathname} onClose={onClose} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — AI & Automation + Business Platforms */}
          <div className="space-y-8 pl-6">
            {ai && (
              <div>
                <CategoryLabel>{ai.label}</CategoryLabel>
                <div className="space-y-1">
                  {ai.items.map((item) => (
                    <ProductNavItem key={item.href} item={item} pathname={pathname} onClose={onClose} />
                  ))}
                </div>
              </div>
            )}
            {platform && (
              <div>
                <CategoryLabel>{platform.label}</CategoryLabel>
                <div className="space-y-1">
                  {platform.items.map((item) => (
                    <ProductNavItem key={item.href} item={item} pathname={pathname} onClose={onClose} />
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </motion.div>
  )
}

// ─── Solutions Panel ──────────────────────────────────────────────────────────

export function SolutionsPanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="w-full"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="py-10">
          <CategoryLabel>Industries</CategoryLabel>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-4">
            {SOLUTION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={pathname === item.href ? 'page' : undefined}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-3.5',
                  'transition-all duration-150 hover:bg-blue-50 hover:shadow-[0_1px_4px_rgba(0,0,0,0.06)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
                )}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 ring-1 ring-slate-900/[0.04] transition-colors duration-150 group-hover:bg-blue-100">
                  <item.Icon
                    className="h-4 w-4 text-slate-500 transition-colors duration-150 group-hover:text-blue-600"
                    aria-hidden="true"
                  />
                </div>
                <span className="text-sm font-medium text-slate-700 transition-colors duration-150 group-hover:text-slate-900">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Resources Panel ──────────────────────────────────────────────────────────

export function ResourcesPanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="w-full"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-sm py-8">
          <div className="space-y-1">
            {RESOURCE_ITEMS.map((item) => (
              <SimpleNavLink key={item.href} item={item} pathname={pathname} onClose={onClose} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Company Panel ────────────────────────────────────────────────────────────

export function CompanyPanel({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="w-full"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-sm py-8">
          <div className="space-y-1">
            {COMPANY_ITEMS.map((item) => (
              <SimpleNavLink key={item.href} item={item} pathname={pathname} onClose={onClose} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
