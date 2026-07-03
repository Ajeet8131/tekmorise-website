import { ShieldCheck, CalendarDays, Mail, Phone, MapPin } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ArticleContent } from '@/components/blog/ArticleContent'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { getHeadings } from '@/data/blog/posts'
import type { BlogContentBlock } from '@/data/blog/posts'
import { CONTACT_INFO, SUPPORT_EMAIL } from '@/constants'

/**
 * Shared shell for legal documents (Privacy Policy, Terms & Conditions, and
 * any future policy page) — hero with a "Last Updated" date, sticky desktop
 * Table of Contents, print-friendly single-column fallback, and a closing
 * contact block. Content is the same block schema the blog article template
 * and its ArticleContent renderer already use.
 */
export function LegalPageLayout({
  title,
  headingId,
  description,
  lastUpdated,
  breadcrumbLabel,
  canonicalPath,
  content,
  Icon = ShieldCheck,
}: {
  title: string
  headingId: string
  description: string
  lastUpdated: string
  breadcrumbLabel: string
  canonicalPath: string
  content: BlogContentBlock[]
  Icon?: LucideIcon
}) {
  const headings = getHeadings(content)

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: breadcrumbLabel, url: canonicalPath },
        ])}
      />
      <JsonLd
        schema={webPageSchema({
          name: title,
          description,
          url: canonicalPath,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: breadcrumbLabel }]} />

        {/* ─── Hero ────────────────────────────────────────────────────── */}
        <section aria-labelledby={headingId} className="border-b border-slate-100 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[760px] px-6 text-center lg:px-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
              <Icon className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
                Legal
              </span>
            </div>
            <h1
              id={headingId}
              className="mb-5 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl"
            >
              {title}
            </h1>
            <p className="mb-5 text-lg leading-relaxed text-slate-600">{description}</p>
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Last Updated: <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
            </p>
          </div>
        </section>

        {/* ─── Table of Contents + Content ─────────────────────────────── */}
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 px-6 print:!grid-cols-1 lg:grid-cols-[1fr_280px] lg:gap-14 lg:px-8">
            <div className="order-2 min-w-0 lg:order-1">
              <article aria-label={`${title} content`}>
                <ArticleContent blocks={content} />

                {/* Contact details referenced by every document's "Contact Information" section */}
                <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-3">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="flex items-start gap-3 rounded-lg transition-colors duration-150 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="text-sm text-slate-700">{SUPPORT_EMAIL}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-start gap-3 rounded-lg transition-colors duration-150 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="text-sm text-slate-700">{CONTACT_INFO.phone}</span>
                  </a>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="text-sm text-slate-700">{CONTACT_INFO.address}</span>
                  </div>
                </div>
              </article>
            </div>

            <aside className="order-1 print:hidden lg:order-2">
              <div className="lg:sticky lg:top-[104px]">
                <TableOfContents headings={headings} />
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  )
}
