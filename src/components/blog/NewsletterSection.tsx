import { NewsletterForm } from '@/components/blog/NewsletterForm'

export function NewsletterSection({
  headingId = 'newsletter-heading',
  heading = 'Never Miss an Update',
  description = 'Get new articles, guides, and product updates delivered straight to your inbox.',
}: {
  headingId?: string
  heading?: string
  description?: string
}) {
  return (
    <section
      id="newsletter"
      aria-labelledby={headingId}
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[640px] px-6 text-center lg:px-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Newsletter
          </span>
        </div>
        <h2
          id={headingId}
          className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          {heading}
        </h2>
        <p className="mb-10 text-lg leading-relaxed text-slate-600">{description}</p>
        <NewsletterForm />
      </div>
    </section>
  )
}
