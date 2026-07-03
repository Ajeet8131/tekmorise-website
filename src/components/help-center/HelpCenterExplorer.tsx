'use client'

import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { ArticleCard } from '@/components/blog/ArticleCard'
import type { ArticleSummary } from '@/components/blog/ArticleCard'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import type { FaqItem } from '@/components/ui/FaqAccordion'
import { HelpCenterSearch } from '@/components/help-center/HelpCenterSearch'
// Imported directly rather than passed as a prop — HelpCategory carries a
// LucideIcon component, and functions can't cross the server→client RSC
// boundary as serialized props (see the note atop constants/navigation.ts).
import { HELP_CATEGORIES } from '@/data/helpCenter/categories'
import type { HelpCategory } from '@/data/helpCenter/categories'

function matches(query: string, ...fields: string[]): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return fields.some((field) => field.toLowerCase().includes(q))
}

export function HelpCenterExplorer({
  articles,
  faqs,
}: {
  articles: ArticleSummary[]
  faqs: FaqItem[]
}) {
  const categories: HelpCategory[] = HELP_CATEGORIES
  const [query, setQuery] = useState('')

  const filteredArticles = useMemo(
    () =>
      [...articles]
        .filter((a) => matches(query, a.title, a.excerpt, a.category))
        .sort((a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0)),
    [articles, query],
  )

  const filteredFaqs = useMemo(
    () => faqs.filter((f) => matches(query, f.question, f.answer)),
    [faqs, query],
  )

  const handleCategoryClick = (category: HelpCategory) => {
    setQuery(category.title)
    document.getElementById('popular-articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const hasQuery = query.trim().length > 0
  const noResults = hasQuery && filteredArticles.length === 0 && filteredFaqs.length === 0

  return (
    <>
      {/* ─── Search Bar ──────────────────────────────────────────────────── */}
      <section aria-label="Search the Help Center" className="bg-white pb-20">
        <div className="mx-auto max-w-[900px] px-6 lg:px-8">
          <HelpCenterSearch value={query} onChange={setQuery} />
        </div>
      </section>

      {/* ─── Browse by Category ─────────────────────────────────────────── */}
      <section
        aria-labelledby="help-categories-heading"
        className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="mb-14 text-center lg:mb-16">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Browse By Category
              </span>
            </div>
            <h2
              id="help-categories-heading"
              className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What Do You Need Help With?
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              Select a category to filter articles below, or search for something specific above.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {categories.map((category) => {
              const { Icon } = category
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={[
                    'group flex flex-col items-center gap-4 rounded-2xl border border-slate-100 bg-white p-6 text-center',
                    'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
                    'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
                    'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(79,70,229,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-indigo-100/60',
                      'transition-transform duration-200 ease-out group-hover:scale-105',
                      category.iconBg,
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    <Icon className={['h-6 w-6', category.iconColor].join(' ')} strokeWidth={1.6} />
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{category.title}</p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Popular Articles ────────────────────────────────────────────── */}
      <section
        id="popular-articles"
        aria-labelledby="help-articles-heading"
        className="scroll-mt-20 border-t border-slate-200 bg-white py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Popular Articles
              </span>
            </div>
            <h2
              id="help-articles-heading"
              className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              {hasQuery ? `Results for "${query}"` : 'Most Read Articles'}
            </h2>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-8 py-16 text-center">
              <SearchX className="h-8 w-8 text-slate-300" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-700">No articles match your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.title}
                  article={article}
                  categories={categories}
                  hrefBase="/resources/help-center"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="help-faq-heading"
        className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="mb-16 text-center lg:mb-20">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                FAQ
              </span>
            </div>
            <h2
              id="help-faq-heading"
              className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
              The questions our support team hears most often.
            </p>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center">
              <SearchX className="h-8 w-8 text-slate-300" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-700">No FAQs match your search</p>
            </div>
          ) : (
            <FaqAccordion faqs={filteredFaqs} idPrefix="help-faq" />
          )}
        </div>
      </section>

      {noResults && (
        <div className="sr-only" role="status">
          No results found for {query}.
        </div>
      )}
    </>
  )
}
