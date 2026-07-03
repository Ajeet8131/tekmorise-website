import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

type BreadcrumbItem = {
  label: string
  href?: string
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="print:hidden border-b border-slate-100 bg-white px-6 py-3 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <ol className="flex flex-wrap items-center gap-1" role="list">
          <li>
            <Link
              href="/"
              aria-label="Home"
              className="inline-flex items-center rounded text-slate-500 transition-colors duration-150 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {items.map((item, i) => {
            const isLast = i === items.length - 1
            return (
              <li key={item.label} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3 shrink-0 text-slate-300" aria-hidden="true" />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="rounded text-[13px] text-slate-500 transition-colors duration-150 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="text-[13px] font-medium text-slate-700"
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
