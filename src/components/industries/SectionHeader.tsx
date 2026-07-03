export function SectionHeader({
  eyebrow,
  headingId,
  heading,
  description,
}: {
  eyebrow: string
  headingId: string
  heading: string
  description: string
}) {
  return (
    <div className="mb-14 text-center lg:mb-16">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
      >
        {heading}
      </h2>
      <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
    </div>
  )
}
