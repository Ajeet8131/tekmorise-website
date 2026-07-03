import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { primaryButtonClass, secondaryButtonClass } from './buttons'

export function IndustryHero({ industry }: { industry: IndustryConfig }) {
  const { hero, theme, slug } = industry
  const { Illustration, eyebrowIcon: EyebrowIcon } = hero
  const headingId = `${slug}-hero-heading`

  return (
    <section
      aria-labelledby={headingId}
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className={`absolute -top-40 right-0 h-[600px] w-[600px] rounded-full ${theme.heroBlobPrimary} blur-3xl`}
        />
        <div
          className={`absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full ${theme.heroBlobSecondary} blur-3xl`}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Copy */}
          <div className="py-20 lg:py-28">
            {/* Eyebrow */}
            <div
              className={`mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 ${theme.badgeBorder} ${theme.badgeBg}`}
            >
              <EyebrowIcon className={`h-4 w-4 ${theme.badgeIconColor}`} aria-hidden="true" />
              <span
                className={`text-xs font-semibold uppercase tracking-widest ${theme.badgeTextColor}`}
              >
                {hero.eyebrowLabel}
              </span>
            </div>

            <h1
              id={headingId}
              className="mb-7 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1] lg:text-[3.25rem]"
            >
              {hero.title}
            </h1>

            <p className="mb-10 max-w-[50ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link href={hero.primaryCta.href} className={primaryButtonClass(theme)}>
                {hero.primaryCta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link href={hero.secondaryCta.href} className={secondaryButtonClass(theme)}>
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Right: Industry ecosystem illustration */}
          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-16">
            <Illustration />
          </div>
        </div>
      </div>
    </section>
  )
}
