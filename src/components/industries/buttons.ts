import type { IndustryTheme } from '@/types/industry'

export function primaryButtonClass(theme: IndustryTheme) {
  return [
    'group inline-flex items-center gap-2 rounded-xl',
    `bg-gradient-to-r ${theme.buttonPrimaryGradient}`,
    'px-8 py-4 text-sm font-semibold text-white shadow-sm',
    'transition-all duration-200',
    theme.buttonPrimaryHover,
    theme.buttonPrimaryShadow,
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    theme.buttonFocusRing,
  ].join(' ')
}

export function secondaryButtonClass(theme: IndustryTheme) {
  return [
    'inline-flex items-center gap-2 rounded-xl border border-slate-200',
    'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
    'transition-all duration-200',
    theme.buttonSecondaryHover,
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    theme.buttonFocusRing,
  ].join(' ')
}
