import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { SectionHeader } from './SectionHeader'

export function IndustrySolutions({ industry }: { industry: IndustryConfig }) {
  const { solutions, theme, slug } = industry
  const headingId = `${slug}-solutions-heading`

  return (
    <section
      id={`${slug}-solutions`}
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow={solutions.eyebrow}
          headingId={headingId}
          heading={solutions.heading}
          description={solutions.description}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {solutions.items.map((solution) => {
            const { Icon } = solution
            return (
              <Link
                key={solution.title}
                href={solution.href}
                className={[
                  'group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm',
                  'transition-all duration-200',
                  'hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                  theme.cardHoverBorder,
                  theme.buttonFocusRing,
                ].join(' ')}
              >
                <div
                  className={[
                    'mb-5 flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-slate-100',
                    'transition-transform duration-200 group-hover:scale-105',
                    solution.bg,
                  ].join(' ')}
                  aria-hidden="true"
                >
                  <Icon className={`h-5 w-5 ${solution.color}`} />
                </div>
                <h3 className="mb-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">
                  {solution.title}
                </h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-500">
                  {solution.description}
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-150 ${theme.linkText} ${theme.linkHoverText}`}
                >
                  Learn More
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
