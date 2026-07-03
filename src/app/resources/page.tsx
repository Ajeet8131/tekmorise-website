import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, LayoutGrid, LifeBuoy, Award } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { ArticleCard } from '@/components/blog/ArticleCard'
import type { ArticleSummary } from '@/components/blog/ArticleCard'
import { CategoryCard } from '@/components/blog/CategoryCard'
import { NewsletterSection } from '@/components/blog/NewsletterSection'
import { BLOG_CATEGORIES } from '@/data/blog/categories'
import { getAllPosts } from '@/data/blog/posts'
import type { BlogPost } from '@/data/blog/posts'
import { HELP_ARTICLES } from '@/data/helpCenter/articles'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export const metadata: Metadata = constructMetadata({
  title: 'Resources Hub',
  description:
    'Everything to help your business get more from Tekmorise — blog articles, category guides, Help Center support, and customer success stories, all in one place.',
  canonical: '/resources',
})

/* ─── Data ───────────────────────────────────────────────────────────────── */

function toSummary(post: BlogPost): ArticleSummary {
  return {
    slug: post.slug,
    category: post.category,
    title: post.title,
    excerpt: post.excerpt,
    readingTime: post.readingTime,
    publishedAt: post.publishedAt,
    popularityScore: post.popularityScore,
  }
}

const BLOG_SUMMARIES: ArticleSummary[] = getAllPosts().map(toSummary)

// Section 2 — the three most popular blog articles.
const FEATURED_ARTICLES: ArticleSummary[] = [...BLOG_SUMMARIES]
  .sort((a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0))
  .slice(0, 3)

// Section 6 — a mixed feed proving the same ArticleCard renders resources
// from more than one content domain (blog posts + Help Center articles).
// Published items first (newest first); undated placeholders trail, same
// convention as the category page's "Latest" sort.
const LATEST_RESOURCES: ArticleSummary[] = [
  ...[...BLOG_SUMMARIES].sort(
    (a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime(),
  ),
  ...HELP_ARTICLES,
].slice(0, 6)

/* ─── Shared section header ──────────────────────────────────────────────── */

function SectionHeader({
  eyebrow,
  headingId,
  heading,
  description,
}: {
  eyebrow: string
  headingId: string
  heading: string
  description?: string
}) {
  return (
    <div className="mb-14 text-center lg:mb-16">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
      >
        {heading}
      </h2>
      {description && (
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
      )}
    </div>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function ResourcesHero() {
  return (
    <section aria-labelledby="resources-hero-heading" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-violet-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[760px] px-6 text-center lg:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
          <LayoutGrid className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
            Resources
          </span>
        </div>

        <h1
          id="resources-hero-heading"
          className="mb-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
        >
          Everything You Need in One Place
        </h1>

        <p className="mx-auto max-w-[60ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
          Articles, category guides, Help Center support, and customer success stories —
          everything to help your business get more from Tekmorise.
        </p>
      </div>
    </section>
  )
}

/* ─── Featured Articles ───────────────────────────────────────────────────── */

function FeaturedArticlesSection() {
  return (
    <section aria-labelledby="resources-featured-heading" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="From the Blog"
          headingId="resources-featured-heading"
          heading="Featured Articles"
          description="Our most popular guides on AI, automation, and customer communication."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ARTICLES.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/resources/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors duration-150 hover:text-indigo-800"
          >
            Visit the Knowledge Hub
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Browse by Category ──────────────────────────────────────────────────── */

function BrowseByCategorySection() {
  return (
    <section aria-labelledby="resources-categories-heading" className="border-t border-slate-200 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse By Topic"
          headingId="resources-categories-heading"
          heading="Browse by Category"
          description="Find articles organized around the technology areas that matter most to your business."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {BLOG_CATEGORIES.map((category) => (
            <CategoryCard key={category.title} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Help Center + Customer Success Stories (promo cards) ───────────────── */

function ExploreMoreSection() {
  return (
    <section aria-label="More resources" className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">

          {/* Help Center */}
          <section
            aria-labelledby="resources-help-center-heading"
            className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)] lg:p-10"
          >
            <div
              className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100"
              aria-hidden="true"
            >
              <LifeBuoy className="h-6 w-6 text-indigo-600" strokeWidth={1.6} />
            </div>
            <h2 id="resources-help-center-heading" className="mb-3 text-2xl font-bold tracking-tight text-slate-900">
              Help Center
            </h2>
            <p className="mb-6 flex-1 text-base leading-relaxed text-slate-600">
              Search step-by-step guides, browse support articles by product, and find answers to
              the questions our team hears most often.
            </p>
            <Link
              href="/resources/help-center"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors duration-150 hover:text-indigo-800"
            >
              Visit the Help Center
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

          {/* Customer Success Stories */}
          <section
            aria-labelledby="resources-success-stories-heading"
            className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.04)] lg:p-10"
          >
            <div
              className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 ring-1 ring-violet-100"
              aria-hidden="true"
            >
              <Award className="h-6 w-6 text-violet-600" strokeWidth={1.6} />
            </div>
            <h2 id="resources-success-stories-heading" className="mb-3 text-2xl font-bold tracking-tight text-slate-900">
              Customer Success Stories
            </h2>
            <p className="mb-6 flex-1 text-base leading-relaxed text-slate-600">
              We publish only verified success stories with measurable outcomes. Real-world
              implementation stories are on the way.
            </p>
            <Link
              href="/resources/case-studies"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors duration-150 hover:text-indigo-800"
            >
              View Success Stories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

        </div>
      </div>
    </section>
  )
}

/* ─── Latest Resources ────────────────────────────────────────────────────── */

function LatestResourcesSection() {
  return (
    <section aria-labelledby="resources-latest-heading" className="border-t border-slate-200 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fresh Off the Press"
          headingId="resources-latest-heading"
          heading="Latest Resources"
          description="Recent additions from across the blog and Help Center."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST_RESOURCES.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function ResourcesHubPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Resources', url: '/resources' },
        ])}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Resources' }]} />
        <ResourcesHero />
        <RevealSection>
          <FeaturedArticlesSection />
        </RevealSection>
        <RevealSection>
          <BrowseByCategorySection />
        </RevealSection>
        <RevealSection>
          <ExploreMoreSection />
        </RevealSection>
        <RevealSection>
          <LatestResourcesSection />
        </RevealSection>
        <RevealSection>
          <NewsletterSection
            headingId="resources-newsletter-heading"
            heading="Never Miss an Update"
            description="Get new articles, guides, and product updates delivered straight to your inbox."
          />
        </RevealSection>
        <GradientCta
          headingId="resources-final-cta-heading"
          heading="Still Have Questions?"
          description="Our team is ready to help you find the right AI, automation, or communication solution for your business."
          buttonLabel="Contact Sales"
          buttonHref="/contact"
        />
      </main>
    </>
  )
}
