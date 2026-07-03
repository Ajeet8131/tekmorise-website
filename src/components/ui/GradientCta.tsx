import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type ExtraLink = { label: string; href: string }

export function GradientCta({
  id,
  headingId,
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonHref,
  secondaryButton,
  footnote,
  extraLinksLabel,
  extraLinks,
}: {
  id?: string
  headingId: string
  eyebrow?: string
  heading: string
  description: string
  buttonLabel: string
  buttonHref: string
  secondaryButton?: ExtraLink
  footnote?: ReactNode
  extraLinksLabel?: string
  extraLinks?: ExtraLink[]
}) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 text-center lg:px-8">
        {eyebrow && (
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/80">
              {eyebrow}
            </span>
          </div>
        )}

        <h2
          id={headingId}
          className="mb-6 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          {heading}
        </h2>

        <p className="mx-auto mb-10 max-w-[52ch] text-lg leading-relaxed text-white/75">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href={buttonHref}
            className={[
              'group inline-flex items-center gap-2 rounded-xl bg-white',
              'px-8 py-4 text-sm font-semibold text-indigo-700 shadow-sm',
              'transition-all duration-200 hover:bg-indigo-50',
              'hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-700',
            ].join(' ')}
          >
            {buttonLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          {secondaryButton && (
            <Link
              href={secondaryButton.href}
              className={[
                'inline-flex items-center gap-2 rounded-xl border border-white/30',
                'px-8 py-4 text-sm font-semibold text-white',
                'transition-all duration-200 hover:border-white/60 hover:bg-white/10',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-700',
              ].join(' ')}
            >
              {secondaryButton.label}
            </Link>
          )}
        </div>

        {footnote && <p className="mt-5 text-sm text-white/75">{footnote}</p>}

        {extraLinks && extraLinks.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/15 pt-8">
            {extraLinksLabel && (
              <span className="text-xs font-medium text-white/60">{extraLinksLabel}</span>
            )}
            {extraLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors duration-150 hover:text-white"
              >
                {link.label} &rarr;
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
