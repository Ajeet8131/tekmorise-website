import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CalendarDays, History, Clock } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { formatDate } from '@/lib/utils'
import { breadcrumbSchema, blogPostingSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { ArticleCard } from '@/components/blog/ArticleCard'
import type { ArticleSummary } from '@/components/blog/ArticleCard'
import { ArticleContent } from '@/components/blog/ArticleContent'
import { BlogHeroIllustration } from '@/components/blog/BlogHeroIllustration'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { AuthorBox } from '@/components/blog/AuthorBox'
import { NewsletterSection } from '@/components/blog/NewsletterSection'
import { getCategoryMeta } from '@/data/blog/categories'
import { getAllPosts, getPostBySlug, getRelatedPosts, getHeadings } from '@/data/blog/posts'

type Params = { slug: string }

/* ─── Static params — one entry per post; extend automatically as posts are added ─── */

export function generateStaticParams(): Params[] {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

// Slugs outside generateStaticParams 404 at the routing layer instead of
// falling through to a dynamically rendered notFound() call — the latter
// serves the correct not-found UI but returns HTTP 200 on self-hosted builds.
export const dynamicParams = false

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return constructMetadata({ noIndex: true })

  return constructMetadata({
    title: post.title,
    description: post.excerpt,
    canonical: `/resources/blog/${post.slug}`,
  })
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default async function BlogArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const headings = getHeadings(post.content)
  const relatedPosts = getRelatedPosts(post, 3)
  const { iconColor, iconBg } = getCategoryMeta(post.category)

  const relatedArticles: ArticleSummary[] = relatedPosts.map((p) => ({
    slug: p.slug,
    category: p.category,
    title: p.title,
    excerpt: p.excerpt,
    readingTime: p.readingTime,
  }))

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/resources/blog' },
          { name: post.title, url: `/resources/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        schema={blogPostingSchema({
          title: post.title,
          description: post.excerpt,
          url: `/resources/blog/${post.slug}`,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          image: '/images/og/default.png',
          authorName: post.author.name,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb
          items={[
            { label: 'Resources' },
            { label: 'Blog', href: '/resources/blog' },
            { label: post.title },
          ]}
        />

        {/* ─── Hero ──────────────────────────────────────────────────────── */}
        <section aria-labelledby="article-title" className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[760px] px-6 text-center lg:px-8">
            <span
              className={[
                'mb-5 inline-flex w-fit items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold',
                iconBg,
                iconColor,
              ].join(' ')}
            >
              {post.category}
            </span>
            <h1
              id="article-title"
              className="mb-5 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]"
            >
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed text-slate-600">{post.excerpt}</p>
          </div>

          {/* ─── Article Meta ───────────────────────────────────────────── */}
          <div className="mx-auto mt-10 max-w-[760px] border-y border-slate-100 px-6 py-5 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-xs font-bold text-white"
                  aria-hidden="true"
                >
                  {post.author.avatarInitials}
                </div>
                <div className="text-sm">
                  <p className="font-medium text-slate-900">{post.author.name}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
                    <time dateTime={post.publishedAt} className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatDate(post.publishedAt)}
                    </time>
                    {post.updatedAt !== post.publishedAt && (
                      <span className="inline-flex items-center gap-1">
                        <History className="h-3.5 w-3.5" aria-hidden="true" />
                        Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>
                </div>
              </div>
              <ShareButtons title={post.title} />
            </div>
          </div>
        </section>

        {/* ─── Featured Illustration ────────────────────────────────────── */}
        <section aria-label="Featured illustration" className="bg-white pb-16">
          <div className="mx-auto max-w-[1000px] px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-slate-100">
              <BlogHeroIllustration category={post.category} />
            </div>
          </div>
        </section>

        {/* ─── Table of Contents + Article Content ─────────────────────── */}
        <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 px-6 lg:grid-cols-[1fr_280px] lg:gap-14 lg:px-8">
            <div className="order-2 min-w-0 lg:order-1">
              <article>
                <ArticleContent blocks={post.content} />
              </article>

              {/* ─── Key Takeaways ────────────────────────────────────── */}
              <div className="mt-14 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-7">
                <h2 className="mb-4 text-lg font-bold text-slate-900">Key Takeaways</h2>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                      <span
                        className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="order-1 lg:order-2">
              <div className="lg:sticky lg:top-[104px]">
                <TableOfContents headings={headings} />
              </div>
            </aside>
          </div>
        </section>

        {/* ─── Related Articles ─────────────────────────────────────────── */}
        {relatedArticles.length > 0 && (
          <RevealSection>
            <section
              aria-labelledby="related-articles-heading"
              className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
            >
              <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                <div className="mb-12 text-center">
                  <h2
                    id="related-articles-heading"
                    className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                  >
                    Related Articles
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedArticles.map((article) => (
                    <ArticleCard key={article.title} article={article} />
                  ))}
                </div>
              </div>
            </section>
          </RevealSection>
        )}

        {/* ─── Author Box ──────────────────────────────────────────────── */}
        <RevealSection>
          <section aria-label="About the author" className="border-t border-slate-200 bg-white py-16 lg:py-20">
            <div className="mx-auto max-w-[760px] px-6 lg:px-8">
              <AuthorBox author={post.author} />
            </div>
          </section>
        </RevealSection>

        {/* ─── Newsletter ──────────────────────────────────────────────── */}
        <RevealSection>
          <NewsletterSection headingId="article-newsletter-heading" />
        </RevealSection>

        {/* ─── Final CTA ───────────────────────────────────────────────── */}
        <GradientCta
          headingId="article-final-cta-heading"
          heading="Stay Ahead with Business Technology Insights"
          description="Join our newsletter for practical guides on AI, automation, and customer communication — built for growing businesses."
          buttonLabel="Subscribe"
          buttonHref="#newsletter"
        />
      </main>
    </>
  )
}
