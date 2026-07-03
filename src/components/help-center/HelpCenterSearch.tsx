'use client'

import { Search, X } from 'lucide-react'

/**
 * Reusable Help Center search input — a controlled component with no
 * knowledge of what it searches. Any future surface (this page, a category
 * page, a docs/API guides section) can drop it in and wire its own query
 * handling via `value`/`onChange`.
 */
export function HelpCenterSearch({
  value,
  onChange,
  placeholder = 'Search for articles, guides, and answers…',
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <Search
        className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
        aria-hidden="true"
      />
      <label htmlFor="help-center-search" className="sr-only">
        Search the Help Center
      </label>
      <input
        id="help-center-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={[
          'w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-12 text-base text-slate-900',
          'placeholder:text-slate-500 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)]',
          'transition-[border-color,box-shadow] duration-150',
          'focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
        ].join(' ')}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
