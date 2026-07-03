import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { FeaturedArticleCard } from '@/components/blog/FeaturedArticleCard'
import { CategoryArticlesGrid } from '@/components/blog/CategoryArticlesGrid'
import { CategoryCard } from '@/components/blog/CategoryCard'
import { NewsletterSection } from '@/components/blog/NewsletterSection'
import { BLOG_CATEGORIES, getCategoryBySlug } from '@/data/blog/categories'
import { getArticlesForCategory, getPopularTagsForCategory } from '@/data/blog/categoryArticles'

type Params = { slug: string }

/* ─── Static params — one entry per category ─────────────────────────────── */

export function generateStaticParams(): Params[] {
  return BLOG_CATEGORIES.map((category) => ({ slug: category.slug }))
}

// Unknown category slugs 404 at the routing layer rather than falling
// through to a dynamically rendered notFound() call (see the article
// template's [slug]/page.tsx for why that distinction matters).
export const dynamicParams = false

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) return constructMetadata({ noIndex: true })

  return constructMetadata({
    title: `${category.title} Articles & Guides`,
    description: category.description,
    canonical: `/resources/category/${category.slug}`,
  })
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default async function BlogCategoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const category = getCategoryBySlug(slug)
  if (!category) notFound()

  const { Icon: CategoryIcon } = category
  const articles = getArticlesForCategory(category.title)
  const tags = getPopularTagsForCategory(category.title)
  const relatedCategories = BLOG_CATEGORIES.filter((c) => c.slug !== category.slug)

  // Highlight the single most popular article above the full listing below.
  const [featured] = [...articles].sort(
    (a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0),
  )

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/resources/blog' },
          { name: category.title, url: `/resources/category/${category.slug}` },
        ])}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb
          items={[
            { label: 'Resources' },
            { label: 'Blog', href: '/resources/blog' },
            { label: category.title },
          ]}
        />

        {/* ─── Category Hero ────────────────────────────────────────────── */}
        <section aria-labelledby="category-hero-heading" className="relative overflow-hidden bg-white py-20 lg:py-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-indigo-50/60 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-[760px] px-6 text-center lg:px-8">
            <div
              className={[
                'mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-1 ring-indigo-100/60',
                category.iconBg,
              ].join(' ')}
              aria-hidden="true"
            >
              <CategoryIcon className={['h-7 w-7', category.iconColor].join(' ')} strokeWidth={1.5} />
            </div>
            <h1
              id="category-hero-heading"
              className="mb-4 text-balance text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl"
            >
              {category.title}
            </h1>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
              {articles.length} {articles.length === 1 ? 'Article' : 'Articles'}
            </span>

            {/* ─── Category Description ─────────────────────────────────── */}
            <p className="mx-auto mt-6 max-w-[60ch] text-lg leading-relaxed text-slate-600">
              {category.description}
            </p>
          </div>
        </section>

        {/* ─── Featured Article ─────────────────────────────────────────── */}
        {featured && (
          <RevealSection>
            <section aria-labelledby="category-featured-heading" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32">
              <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                <div className="mb-10 flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Featured in {category.title}
                  </span>
                </div>
                <FeaturedArticleCard article={featured} headingId="category-featured-heading" />
              </div>
            </section>
          </RevealSection>
        )}

        {/* ─── Articles Grid ────────────────────────────────────────────── */}
        <RevealSection>
          <section aria-labelledby="category-articles-heading" className="border-t border-slate-200 bg-white py-24 lg:py-32">
            <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="mb-10 text-center">
                <h2
                  id="category-articles-heading"
                  className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                >
                  All {category.title} Articles
                </h2>
              </div>
              <CategoryArticlesGrid articles={articles} />
            </div>
          </section>
        </RevealSection>

        {/* ─── Popular Tags ─────────────────────────────────────────────── */}
        {tags.length > 0 && (
          <RevealSection>
            <section aria-labelledby="category-tags-heading" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32">
              <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
                <div className="mb-10 text-center">
                  <h2
                    id="category-tags-heading"
                    className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                  >
                    Popular Tags
                  </h2>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={[
                        'inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2',
                        'text-sm font-medium text-slate-600',
                        'transition-colors duration-150 hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700',
                      ].join(' ')}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </RevealSection>
        )}

        {/* ─── Related Categories ───────────────────────────────────────── */}
        <RevealSection>
          <section aria-labelledby="category-related-heading" className="border-t border-slate-200 bg-white py-24 lg:py-32">
            <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="mb-10 text-center">
                <h2
                  id="category-related-heading"
                  className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                >
                  Related Categories
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                {relatedCategories.map((c) => (
                  <CategoryCard key={c.title} category={c} />
                ))}
              </div>
            </div>
          </section>
        </RevealSection>

        {/* ─── Newsletter ───────────────────────────────────────────────── */}
        <RevealSection>
          <NewsletterSection headingId="category-newsletter-heading" />
        </RevealSection>

        {/* ─── Final CTA ─────────────────────────────────────────────────── */}
        <GradientCta
          headingId="category-final-cta-heading"
          heading="Stay Ahead with Business Technology Insights"
          description="Join our newsletter for practical guides on AI, automation, and customer communication — built for growing businesses."
          buttonLabel="Subscribe"
          buttonHref="#newsletter"
        />
      </main>
    </>
  )
}
