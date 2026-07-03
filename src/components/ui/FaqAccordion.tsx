'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export type FaqItem = { question: string; answer: string }

// ─── Accordion item ───────────────────────────────────────────────────────────

function AccordionItem({
  id,
  item,
  isOpen,
  onToggle,
}: {
  id: string
  item: FaqItem
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div
      itemScope
      itemType="https://schema.org/Question"
      className={[
        'rounded-2xl border bg-white shadow-sm',
        'transition-[border-color] duration-200',
        isOpen ? 'border-indigo-100' : 'border-slate-200',
      ].join(' ')}
    >
      {/* Trigger — heading > button per ARIA accordion pattern */}
      <h3>
        <button
          id={`${id}-trigger`}
          aria-expanded={isOpen}
          aria-controls={`${id}-content`}
          onClick={onToggle}
          className={[
            'flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left',
            'transition-colors duration-150 hover:bg-slate-50',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500',
          ].join(' ')}
        >
          <span
            itemProp="name"
            className={[
              'text-base font-semibold leading-snug transition-colors duration-150',
              isOpen ? 'text-indigo-600' : 'text-slate-900',
            ].join(' ')}
          >
            {item.question}
          </span>
          <ChevronDown
            className={[
              'h-5 w-5 shrink-0 transition-[transform,color] duration-200 ease-out',
              isOpen ? 'rotate-180 text-indigo-500' : 'text-slate-500',
            ].join(' ')}
            aria-hidden="true"
          />
        </button>
      </h3>

      {/* Content — CSS Grid 0fr→1fr height animation, no keyframes required */}
      <div
        id={`${id}-content`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        itemScope
        itemType="https://schema.org/Answer"
        itemProp="acceptedAnswer"
        className={[
          'grid transition-[grid-template-rows] duration-200 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        ].join(' ')}
      >
        {/* min-h-0 lets the grid collapse the row to 0; overflow-hidden clips during animation */}
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-slate-100 px-6 py-5">
            <p itemProp="text" className="text-sm leading-relaxed text-slate-600">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── FAQ Accordion — generic, reusable across any FAQ list of any length ──────

export function FaqAccordion({
  faqs,
  idPrefix = 'faq',
  className = 'mx-auto max-w-3xl space-y-4',
}: {
  faqs: FaqItem[]
  idPrefix?: string
  className?: string
}) {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div itemScope itemType="https://schema.org/FAQPage" className={className}>
      {faqs.map((faq, index) => {
        const id = `${idPrefix}-${index + 1}`
        return (
          <AccordionItem
            key={id}
            id={id}
            item={faq}
            isOpen={openId === id}
            onToggle={() => toggle(id)}
          />
        )
      })}
    </div>
  )
}
