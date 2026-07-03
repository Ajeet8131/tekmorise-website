import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'

export function IndustryCta({ industry }: { industry: IndustryConfig }) {
  const { cta, theme, slug } = industry
  const headingId = `${slug}-cta-heading`

  return (
    <section
      aria-labelledby={headingId}
      className={`relative overflow-hidden bg-gradient-to-br py-24 lg:py-32 ${theme.ctaGradient}`}
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 text-center lg:px-8">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5">
          <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
            {cta.eyebrowLabel}
          </span>
        </div>

        <h2
          id={headingId}
          className="mb-6 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          {cta.title}
        </h2>

        <p className="mx-auto mb-10 max-w-[50ch] text-lg leading-relaxed text-white/80">
          {cta.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href={cta.primaryCta.href}
            className={[
              'group inline-flex items-center gap-2 rounded-xl bg-white',
              'px-8 py-4 text-sm font-semibold shadow-sm',
              'transition-all duration-200',
              'hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
              theme.ctaButtonText,
              theme.ctaButtonHoverBg,
              theme.ctaFocusRingOffset,
            ].join(' ')}
          >
            {cta.primaryCta.label}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={cta.secondaryCta.href}
            className={[
              'inline-flex items-center gap-2 rounded-xl border border-white/30',
              'px-8 py-4 text-sm font-semibold text-white',
              'transition-all duration-200 hover:border-white/60 hover:bg-white/10',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2',
              theme.ctaFocusRingOffset,
            ].join(' ')}
          >
            {cta.secondaryCta.label}
          </Link>
        </div>

        <p className="mt-6 text-sm text-white/60">{cta.footnote}</p>
      </div>
    </section>
  )
}
