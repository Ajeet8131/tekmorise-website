'use client'

import { useEffect, useState } from 'react'
import { ListTree } from 'lucide-react'
import type { BlogHeading } from '@/data/blog/posts'

export function TableOfContents({ headings }: { headings: BlogHeading[] }) {
  const [activeId, setActiveId] = useState<string | undefined>(headings[0]?.id)

  useEffect(() => {
    if (headings.length === 0) return

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost heading currently intersecting the tracking band.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      // Track a band just under the sticky header so the "active" heading
      // updates right as it reaches reading position, not when it first appears.
      { rootMargin: '-96px 0px -70% 0px', threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
        <ListTree className="h-4 w-4" aria-hidden="true" />
        On This Page
      </div>
      <ul className="space-y-1 border-l border-slate-100">
        {headings.map((heading) => {
          const isActive = heading.id === activeId
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={[
                  '-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors duration-150',
                  heading.level === 3 ? 'pl-7' : '',
                  isActive
                    ? 'border-indigo-500 font-medium text-indigo-600'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900',
                ].join(' ')}
              >
                {heading.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
