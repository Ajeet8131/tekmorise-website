import Link from 'next/link'
import { Clock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BLOG_CATEGORIES } from '@/data/blog/categories'

export type ArticleSummary = {
  /** Present once the article has real content behind it — makes the card a link. */
  slug?: string
  category: string
  title: string
  excerpt: string
  readingTime: string
  /** ISO date — omitted for placeholder cards that aren't published yet. */
  publishedAt?: string
  /** Placeholder engagement metric driving "Popular" sort. */
  popularityScore?: number
}

/** Any category taxonomy this card can resolve an icon/color from — blog
 * categories, Help Center categories, or a future third domain. */
export type ArticleCategoryMeta = {
  title: string
  Icon: LucideIcon
  iconColor: string
  iconBg: string
}

export function ComingSoonBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
      Coming Soon
    </span>
  )
}

export function ArticleCard({
  article,
  categories = BLOG_CATEGORIES,
  hrefBase = '/resources/blog',
}: {
  article: ArticleSummary
  /** Category taxonomy to resolve `article.category`'s icon/color from. Defaults to blog categories. */
  categories?: ArticleCategoryMeta[]
  /** Base path the card links to when `article.slug` is present. */
  hrefBase?: string
}) {
  const meta = categories.find((c) => c.title === article.category) ?? categories[0]
  const { Icon, iconColor, iconBg } = meta!

  const card = (
    <div
      className={[
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white',
        'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
        'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(79,70,229,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
      ].join(' ')}
    >
      <div className={['relative flex h-40 items-center justify-center', iconBg].join(' ')} aria-hidden="true">
        {!article.slug && (
          <div className="absolute right-3 top-3">
            <ComingSoonBadge />
          </div>
        )}
        <Icon className={['h-12 w-12', iconColor].join(' ')} strokeWidth={1.25} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-3 inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
          {article.category}
        </span>
        <h3 className="mb-2.5 text-[1.0625rem] font-semibold leading-snug text-slate-900">
          {article.title}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-500">{article.excerpt}</p>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {article.readingTime}
        </div>
      </div>
    </div>
  )

  if (!article.slug) return card

  return (
    <Link
      href={`${hrefBase}/${article.slug}`}
      className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
    >
      {card}
    </Link>
  )
}
