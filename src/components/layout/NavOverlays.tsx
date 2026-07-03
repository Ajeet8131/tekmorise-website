'use client'

import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ProductsPanel,
  SolutionsPanel,
  ResourcesPanel,
  CompanyPanel,
} from './MegaMenu'
import { MobileNav } from './MobileNav'

// ─── Mega Menu Panel Switcher ─────────────────────────────────────────────────

function MegaMenuPanel({
  menuId,
  pathname,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: {
  menuId: string
  pathname: string
  onClose: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}) {
  const panels: Record<string, React.ReactNode> = {
    products: <ProductsPanel pathname={pathname} onClose={onClose} />,
    solutions: <SolutionsPanel pathname={pathname} onClose={onClose} />,
    resources: <ResourcesPanel pathname={pathname} onClose={onClose} />,
    company: <CompanyPanel pathname={pathname} onClose={onClose} />,
  }

  const panel = panels[menuId]
  if (!panel) return null

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="region"
      aria-label={`${menuId} navigation`}
    >
      {panel}
    </div>
  )
}

// ─── NavOverlays ────────────────────────────────────────────────────────────────
// Everything here is 100% hidden until the user hovers a nav item or opens the
// mobile drawer, so it lives in its own chunk (see the `next/dynamic` import in
// NavClient) instead of forcing Framer Motion into every page's initial bundle.

type NavOverlaysProps = {
  activeMenu: string | null
  mobileOpen: boolean
  onCloseMenu: () => void
  onCloseMobile: () => void
  cancelClose: () => void
  scheduleClose: () => void
}

export function NavOverlays({
  activeMenu,
  mobileOpen,
  onCloseMenu,
  onCloseMobile,
  cancelClose,
  scheduleClose,
}: NavOverlaysProps) {
  const shouldReduceMotion = useReducedMotion() ?? false
  const pathname = usePathname()

  return (
    <>
      {/* Mega menu panel — positioned independently, exactly the header's
          72px height from the top, so it doesn't need to share a DOM
          ancestor with the (always-mounted) header bar. */}
      <AnimatePresence mode="wait">
        {activeMenu && (
          <div
            key={activeMenu}
            className="fixed inset-x-0 top-[72px] z-[200] border-b border-slate-200 bg-white shadow-[0_8px_30px_-4px_rgba(0,0,0,0.07),0_2px_8px_-2px_rgba(0,0,0,0.04)] print:hidden"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="mega-menu-scroll max-h-[75vh] overflow-y-auto overscroll-contain">
              <MegaMenuPanel
                menuId={activeMenu}
                pathname={pathname}
                onClose={onCloseMenu}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Desktop mega menu backdrop ────────────────────────────────── */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            key="mega-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 top-[72px] z-[190] bg-slate-900/10"
            onClick={onCloseMenu}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── Mobile nav ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileNav
            key="mobile-nav"
            id="mobile-nav"
            onClose={onCloseMobile}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </>
  )
}
