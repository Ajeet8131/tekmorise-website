import { MessageCircle, Lightbulb, Code2, Rocket } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Step data ────────────────────────────────────────────────────────────────

type Step = {
  Icon: LucideIcon
  number: number
  title: string
  description: string
}

const STEPS: Step[] = [
  {
    Icon: MessageCircle,
    number: 1,
    title: 'Consultation',
    description:
      'Understand your business goals, challenges, and communication requirements.',
  },
  {
    Icon: Lightbulb,
    number: 2,
    title: 'Solution Planning',
    description:
      'Design the right combination of AI, Workflow Automation, Website Development, Communication APIs, and CRM solutions.',
  },
  {
    Icon: Code2,
    number: 3,
    title: 'Development & Integration',
    description:
      'Implement, customize, integrate, and thoroughly test every solution for your business.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Launch & Support',
    description:
      'Go live confidently with continuous monitoring, optimization, and dedicated technical support.',
  },
]

// ─── Single step card ─────────────────────────────────────────────────────────

function StepCard({ step, isLast }: { step: Step; isLast: boolean }) {
  return (
    <li
      className={[
        'relative flex items-start gap-5',
        'lg:flex-col lg:items-center lg:gap-0 lg:text-center',
        !isLast ? 'pb-10 lg:pb-0' : '',
      ].join(' ')}
    >
      {/* Mobile/tablet vertical connector — runs from circle bottom to li bottom */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-slate-200 lg:hidden"
        />
      )}

      {/* Step number bubble — z-10 sits on top of connecting line */}
      <div
        className={[
          'relative z-10 flex h-12 w-12 shrink-0 items-center justify-center',
          'rounded-full bg-indigo-600 text-sm font-bold text-white shadow-sm',
          'ring-4 ring-slate-50', // matches section bg — punches bubble through the horizontal line
          'lg:mb-8',
        ].join(' ')}
        aria-hidden="true"
      >
        {step.number}
      </div>

      {/* Step card */}
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out',
          'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)]',
          'lg:w-full',
        ].join(' ')}
      >
        {/* Step icon */}
        <div
          className={[
            'mb-5 flex h-12 w-12 items-center justify-center rounded-xl',
            'bg-blue-50 ring-1 ring-blue-100',
            'transition-transform duration-200 group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
          aria-hidden="true"
        >
          <step.Icon className="h-6 w-6 text-indigo-600" />
        </div>

        <h3 className="mb-2.5 text-base font-semibold leading-snug text-slate-900">
          {/* sr-only prefix gives screen readers step order without altering visual layout */}
          <span className="sr-only">Step {step.number}: </span>
          {step.title}
        </h3>

        <p className="text-sm leading-relaxed text-slate-600">
          {step.description}
        </p>
      </div>
    </li>
  )
}

// ─── How It Works Section ─────────────────────────────────────────────────────

export function HowItWorksSection() {
  return (
    <section
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 text-center lg:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Process
            </span>
          </div>

          <h2
            id="how-it-works-heading"
            className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            How It Works
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            From consultation to deployment, we follow a simple, transparent, and efficient
            process to help businesses adopt AI-powered communication and automation solutions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop horizontal connector — sits at circle center (top-6 = 24px = h-12 ÷ 2) */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-slate-200 lg:block"
          />

          <ol
            className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:gap-8"
            aria-label="4-step process"
          >
            {STEPS.map((step, index) => (
              <StepCard
                key={step.title}
                step={step}
                isLast={index === STEPS.length - 1}
              />
            ))}
          </ol>
        </div>

      </div>
    </section>
  )
}
