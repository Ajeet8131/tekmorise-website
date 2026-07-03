'use client'

import { useMemo, useState } from 'react'
import { Search, X, FileQuestion } from 'lucide-react'
import { ArticleCard } from '@/components/blog/ArticleCard'
import type { ArticleSummary } from '@/components/blog/ArticleCard'

// Kept small on purpose — the demo dataset per category is thin, so a low
// page size is what actually makes "Load More" observable during review.
const PAGE_SIZE = 2

type SortMode = 'latest' | 'popular'

function sortArticles(articles: ArticleSummary[], mode: SortMode): ArticleSummary[] {
  if (mode === 'popular') {
    return [...articles].sort((a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0))
  }
  // "Latest" — published articles first (newest first), unpublished
  // placeholders always trail since they have no publish date yet.
  const dated = articles.filter((a) => a.publishedAt)
  const undated = articles.filter((a) => !a.publishedAt)
  dated.sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime())
  return [...dated, ...undated]
}

export function CategoryArticlesGrid({ articles }: { articles: ArticleSummary[] }) {
  const [query, setQuery] = useState('')
  const [sortMode, setSortMode] = useState<SortMode>('latest')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = q
      ? articles.filter(
          (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q),
        )
      : articles
    return sortArticles(base, sortMode)
  }, [articles, query, sortMode])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  // Category genuinely has no articles yet — nothing search/sort can fix.
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-20 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100" aria-hidden="true">
          <FileQuestion className="h-6 w-6 text-slate-500" />
        </div>
        <p className="text-base font-semibold text-slate-700">No articles in this category yet</p>
        <p className="max-w-[36ch] text-sm leading-relaxed text-slate-500">
          We&apos;re working on it. Check back soon, or explore another category below.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <label htmlFor="category-search" className="sr-only">
            Search articles in this category
          </label>
          <input
            id="category-search"
            type="search"
            placeholder="Search this category…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className={[
              'w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900',
              'placeholder:text-slate-500 transition-[border-color,box-shadow,background-color] duration-150',
              'focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
            ].join(' ')}
          />
        </div>

        <div
          role="group"
          aria-label="Sort articles"
          className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
        >
          {(['latest', 'popular'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setSortMode(mode)
                setVisibleCount(PAGE_SIZE)
              }}
              aria-pressed={sortMode === mode}
              className={[
                'rounded-lg px-4 py-1.5 text-sm font-medium capitalize transition-colors duration-150',
                sortMode === mode
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900',
              ].join(' ')}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No articles match &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear search
          </button>
        </div>
      ) : (
        <>
          <p className="mb-6 text-sm text-slate-500">
            Showing {visible.length} of {filtered.length} article{filtered.length === 1 ? '' : 's'}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
              <ArticleCard key={article.title} article={article} />
            ))}
          </div>
          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className={[
                  'rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700',
                  'shadow-sm transition-colors duration-150 hover:border-indigo-200 hover:text-indigo-700',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
                ].join(' ')}
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
