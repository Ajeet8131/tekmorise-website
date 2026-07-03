import type { IndustryConfig } from '@/types/industry'
import { SectionHeader } from './SectionHeader'

export function IndustryChallenges({ industry }: { industry: IndustryConfig }) {
  const { challenges, slug } = industry
  const headingId = `${slug}-challenges-heading`

  return (
    <section
      id={`${slug}-challenges`}
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow={challenges.eyebrow}
          headingId={headingId}
          heading={challenges.heading}
          description={challenges.description}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {challenges.items.map((challenge) => {
            const { Icon } = challenge
            return (
              <div
                key={challenge.title}
                className={[
                  'flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm',
                  'transition-[transform,box-shadow,border-color] duration-200',
                  'hover:-translate-y-1 hover:border-red-100 hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]',
                ].join(' ')}
              >
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 ring-1 ring-red-100"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5 text-red-500" />
                </div>
                <h3 className="mb-2 text-[1.0625rem] font-semibold leading-snug text-slate-900">
                  {challenge.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">{challenge.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
