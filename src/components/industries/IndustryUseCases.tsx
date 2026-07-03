import type { IndustryConfig } from '@/types/industry'
import { SectionHeader } from './SectionHeader'

export function IndustryUseCases({ industry }: { industry: IndustryConfig }) {
  const { useCases, theme, slug } = industry
  const headingId = `${slug}-use-cases-heading`

  return (
    <section
      id={`${slug}-use-cases`}
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow={useCases.eyebrow}
          headingId={headingId}
          heading={useCases.heading}
          description={useCases.description}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {useCases.items.map((useCase) => {
            const { Icon } = useCase
            return (
              <div
                key={useCase.title}
                className={[
                  'flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm',
                  'transition-[transform,box-shadow,border-color] duration-200',
                  'hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]',
                  theme.cardHoverBorder,
                ].join(' ')}
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${theme.iconBg} ${theme.iconRing}`}
                  aria-hidden="true"
                >
                  <Icon className={`h-5 w-5 ${theme.iconText}`} />
                </div>
                <h3 className="mb-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">
                  {useCase.title}
                </h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-500">
                  {useCase.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {useCase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.6875rem] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
