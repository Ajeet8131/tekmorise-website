import Link from 'next/link'
import { Clock } from 'lucide-react'
import { getCategoryMeta } from '@/data/blog/categories'
import { ComingSoonBadge } from '@/components/blog/ArticleCard'
import type { ArticleSummary } from '@/components/blog/ArticleCard'

export function FeaturedArticleCard({ article, headingId }: { article: ArticleSummary; headingId: string }) {
  const { Icon, iconColor, iconBg } = getCategoryMeta(article.category)

  const inner = (
    <div className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)] transition-shadow duration-200 hover:shadow-[0_20px_48px_rgba(79,70,229,0.09),0_6px_12px_rgba(0,0,0,0.05)] lg:grid-cols-2">
      <div className={['relative flex items-center justify-center p-12 lg:p-16', iconBg].join(' ')} aria-hidden="true">
        {!article.slug && (
          <div className="absolute right-5 top-5">
            <ComingSoonBadge />
          </div>
        )}
        <Icon
          className={['h-20 w-20 transition-transform duration-200 group-hover:scale-105', iconColor].join(' ')}
          strokeWidth={1.25}
        />
      </div>
      <div className="flex flex-col justify-center p-8 lg:p-12">
        <span className="mb-4 inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
          {article.category}
        </span>
        <h2
          id={headingId}
          className="mb-4 text-balance text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl"
        >
          {article.title}
        </h2>
        <p className="mb-6 text-base leading-relaxed text-slate-600">{article.excerpt}</p>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {article.readingTime}
        </div>
      </div>
    </div>
  )

  if (!article.slug) return inner

  return (
    <Link
      href={`/resources/blog/${article.slug}`}
      className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
    >
      {inner}
    </Link>
  )
}
