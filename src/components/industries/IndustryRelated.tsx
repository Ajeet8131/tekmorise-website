import Link from 'next/link'
import type { IndustryConfig } from '@/types/industry'
import { INDUSTRY_CATALOG } from '@/data/industries/catalog'
import { SectionHeader } from './SectionHeader'

export function IndustryRelated({ industry }: { industry: IndustryConfig }) {
  const { theme, slug } = industry
  const headingId = `${slug}-related-industries-heading`

  return (
    <section
      id={`${slug}-related-industries`}
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industry Solutions"
          headingId={headingId}
          heading="Solutions Across Industries"
          description="Tekmorise builds communication and automation solutions tailored to specific industry needs. Explore how each industry uses Tekmorise."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {INDUSTRY_CATALOG.map((entry) => {
            const { Icon } = entry
            const isActive = entry.slug === slug

            if (isActive) {
              return (
                <div
                  key={entry.slug}
                  className={`flex flex-col rounded-2xl border p-6 shadow-sm ${theme.relatedActiveBorder} ${theme.relatedActiveBg}`}
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${theme.relatedIconBg} ${theme.relatedIconRing}`}
                      aria-hidden="true"
                    >
                      <Icon className={`h-5 w-5 ${theme.relatedIconText}`} />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white ${theme.relatedBadgeBg}`}
                    >
                      You&apos;re Here
                    </span>
                  </div>
                  <h3 className="mb-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">
                    {entry.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{entry.description}</p>
                </div>
              )
            }

            return (
              <Link
                key={entry.slug}
                href={`/solutions/${entry.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-slate-200 hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 ring-1 ring-slate-200 transition-transform duration-150 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5 text-slate-500" />
                  </div>
                </div>
                <h3 className="mb-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">
                  {entry.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{entry.description}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
