import Link from 'next/link'
import type { BlogCategoryMeta } from '@/data/blog/categories'

const cardClass = [
  'group flex flex-col items-center gap-4 rounded-2xl border border-slate-100 bg-white p-6 text-center',
  'shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
  'transition-[transform,box-shadow,border-color] duration-200 ease-out [will-change:transform]',
  'hover:-translate-y-1 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(79,70,229,0.08),0_4px_8px_rgba(0,0,0,0.04)]',
].join(' ')

export function CategoryCard({ category }: { category: BlogCategoryMeta }) {
  const { Icon } = category
  return (
    <Link href={`/resources/category/${category.slug}`} className={cardClass}>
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
    </Link>
  )
}
