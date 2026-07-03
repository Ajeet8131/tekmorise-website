import type { ComponentType } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { MetadataProps } from '@/lib/metadata'

// ─── Content blocks ────────────────────────────────────────────────────────

export type IndustryChallenge = {
  Icon: LucideIcon
  title: string
  description: string
}

export type IndustryHelpItem = {
  Icon: LucideIcon
  title: string
  description: string
  points: string[]
}

export type IndustrySolution = {
  Icon: LucideIcon
  color: string
  bg: string
  title: string
  description: string
  href: string
}

export type IndustryUseCase = {
  Icon: LucideIcon
  title: string
  description: string
  tags: string[]
}

export type IndustryOutcome = {
  Icon: LucideIcon
  color: string
  bg: string
  title: string
  description: string
}

export type IndustryCallToAction = {
  label: string
  href: string
}

// ─── Theme (literal Tailwind classes so the JIT scanner can find them) ─────

export type IndustryTheme = {
  badgeBorder: string
  badgeBg: string
  badgeIconColor: string
  badgeTextColor: string
  heroBlobPrimary: string
  heroBlobSecondary: string
  buttonPrimaryGradient: string
  buttonPrimaryHover: string
  buttonPrimaryShadow: string
  buttonFocusRing: string
  buttonSecondaryHover: string
  iconBg: string
  iconRing: string
  iconText: string
  cardHoverBorder: string
  linkText: string
  linkHoverText: string
  relatedActiveBorder: string
  relatedActiveBg: string
  relatedIconBg: string
  relatedIconRing: string
  relatedIconText: string
  relatedBadgeBg: string
  ctaGradient: string
  ctaButtonText: string
  ctaButtonHoverBg: string
  ctaFocusRingOffset: string
}

// ─── Sections ───────────────────────────────────────────────────────────────

export type IndustrySectionCopy = {
  eyebrow: string
  heading: string
  description: string
}

export type IndustryHeroContent = {
  eyebrowIcon: LucideIcon
  eyebrowLabel: string
  title: string
  description: string
  primaryCta: IndustryCallToAction
  secondaryCta: IndustryCallToAction
  Illustration: ComponentType
}

export type IndustryCtaContent = {
  eyebrowLabel: string
  title: string
  description: string
  primaryCta: IndustryCallToAction
  secondaryCta: IndustryCallToAction
  footnote: string
}

// ─── Root config ────────────────────────────────────────────────────────────

export type IndustryConfig = {
  slug: string
  name: string
  breadcrumbLabel: string
  theme: IndustryTheme
  seo: MetadataProps
  hero: IndustryHeroContent
  challenges: IndustrySectionCopy & { items: IndustryChallenge[] }
  howWeHelp: IndustrySectionCopy & { items: IndustryHelpItem[] }
  solutions: IndustrySectionCopy & { items: IndustrySolution[] }
  useCases: IndustrySectionCopy & { items: IndustryUseCase[] }
  outcomes: IndustrySectionCopy & { items: IndustryOutcome[] }
  relatedSolutionSlugs: string[]
  cta: IndustryCtaContent
}
