import { CheckCircle2 } from 'lucide-react'
import type { IndustryConfig } from '@/types/industry'
import { SectionHeader } from './SectionHeader'

export function IndustryHowWeHelp({ industry }: { industry: IndustryConfig }) {
  const { howWeHelp, theme, slug } = industry
  const headingId = `${slug}-how-we-help-heading`

  return (
    <section
      id={`${slug}-how-we-help`}
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow={howWeHelp.eyebrow}
          headingId={headingId}
          heading={howWeHelp.heading}
          description={howWeHelp.description}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {howWeHelp.items.map((item) => {
            const { Icon } = item
            return (
              <div
                key={item.title}
                className={[
                  'flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
                  'transition-[transform,box-shadow,border-color] duration-200',
                  'hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]',
                  theme.cardHoverBorder,
                ].join(' ')}
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${theme.iconBg} ${theme.iconRing}`}
                  aria-hidden="true"
                >
                  <Icon className={`h-6 w-6 ${theme.iconText}`} />
                </div>
                <h3 className="mb-3 text-lg font-semibold leading-snug text-slate-900">
                  {item.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-500">{item.description}</p>
                <ul className="mt-auto space-y-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${theme.iconText}`}
                        aria-hidden="true"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
