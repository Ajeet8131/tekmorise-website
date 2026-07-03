import { slugify } from '@/lib/utils'
import type { BlogContentBlock } from '@/data/blog/posts'

/**
 * Pure renderer over the block array — swapping the data source for
 * Markdown/CMS content later only means producing this same block shape.
 * Heading ids are derived with the same `slugify` used to build the Table of
 * Contents, so anchors and TOC links can never drift out of sync.
 */
export function ArticleContent({ blocks }: { blocks: BlogContentBlock[] }) {
  return (
    <div>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            const id = slugify(block.text)
            const className = 'scroll-mt-28 font-bold tracking-tight text-slate-900'
            return block.level === 2 ? (
              <h2 key={id} id={id} className={`mt-12 text-2xl ${className}`}>
                {block.text}
              </h2>
            ) : (
              <h3 key={id} id={id} className={`mt-8 text-xl ${className}`}>
                {block.text}
              </h3>
            )
          }
          case 'paragraph':
            return (
              <p key={index} className="mt-5 text-base leading-[1.8] text-slate-600">
                {block.text}
              </p>
            )
          case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul'
            return (
              <Tag
                key={index}
                className={[
                  'mt-5 space-y-2 pl-5 text-base leading-[1.8] text-slate-600',
                  block.ordered ? 'list-decimal' : 'list-disc',
                ].join(' ')}
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Tag>
            )
          }
          case 'quote':
            return (
              <blockquote
                key={index}
                className="mt-8 rounded-r-xl border-l-4 border-indigo-200 bg-indigo-50/50 py-4 pl-6 pr-4"
              >
                <p className="text-lg italic leading-relaxed text-slate-700">{block.text}</p>
                {block.attribution && (
                  <cite className="mt-2 block text-sm not-italic text-slate-500">
                    — {block.attribution}
                  </cite>
                )}
              </blockquote>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
