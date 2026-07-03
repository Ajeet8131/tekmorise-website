import type { IndustryConfig } from '@/types/industry'
import { SectionHeader } from './SectionHeader'

export function IndustryMetrics({ industry }: { industry: IndustryConfig }) {
  const { outcomes, theme, slug } = industry
  const headingId = `${slug}-metrics-heading`

  return (
    <section
      id={`${slug}-metrics`}
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow={outcomes.eyebrow}
          headingId={headingId}
          heading={outcomes.heading}
          description={outcomes.description}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {outcomes.items.map((metric) => {
            const { Icon } = metric
            return (
              <div
                key={metric.title}
                className={[
                  'flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm',
                  'transition-[transform,box-shadow,border-color] duration-200',
                  'hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)]',
                  theme.cardHoverBorder,
                ].join(' ')}
              >
                <div
                  className={[
                    'mb-5 flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-slate-100',
                    metric.bg,
                  ].join(' ')}
                  aria-hidden="true"
                >
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </div>
                <h3 className="mb-2 text-[0.9375rem] font-semibold leading-snug text-slate-900">
                  {metric.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{metric.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
