import type { Metadata } from 'next'
import { BookOpen } from 'lucide-react'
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
import { FeaturedArticleCard } from '@/components/blog/FeaturedArticleCard'
import { CategoryCard } from '@/components/blog/CategoryCard'
import { NewsletterSection } from '@/components/blog/NewsletterSection'
import { BLOG_CATEGORIES } from '@/data/blog/categories'
import { getPostBySlug } from '@/data/blog/posts'

/* ─── Metadata ───────────────────────────────────────────────────────────── */

export const metadata: Metadata = constructMetadata({
  title: 'Knowledge Hub — Blog, Guides & Business Insights',
  description:
    'Explore expert articles, practical guides, and business insights on AI, automation, customer communication, CRM, and digital transformation from Tekmorise.',
  canonical: '/resources/blog',
})

/* ─── Data ───────────────────────────────────────────────────────────────── */

// Featured article and three of the six cards below point at real demo posts
// (built for the /resources/blog/[slug] template) — the rest are still pure
// placeholders awaiting content, shown with a "Coming Soon" badge.
const FEATURED_POST = getPostBySlug('whatsapp-business-api-guide')!
const FEATURED_ARTICLE: ArticleSummary = {
  slug: FEATURED_POST.slug,
  category: FEATURED_POST.category,
  title: FEATURED_POST.title,
  excerpt: FEATURED_POST.excerpt,
  readingTime: FEATURED_POST.readingTime,
}

const LATEST_ARTICLES: ArticleSummary[] = [
  (() => {
    const p = getPostBySlug('ai-assistants-changing-customer-support')!
    return { slug: p.slug, category: p.category, title: p.title, excerpt: p.excerpt, readingTime: p.readingTime }
  })(),
  {
    category: 'Workflow Automation',
    title: '5 Workflows Every Growing Business Should Automate',
    excerpt:
      'From approvals to customer notifications, these are the repetitive processes that deliver the fastest return once automated.',
    readingTime: '5 min read',
  },
  (() => {
    const p = getPostBySlug('choosing-a-crm-that-scales')!
    return { slug: p.slug, category: p.category, title: p.title, excerpt: p.excerpt, readingTime: p.readingTime }
  })(),
  (() => {
    const p = getPostBySlug('cloud-ivr-explained')!
    return { slug: p.slug, category: p.category, title: p.title, excerpt: p.excerpt, readingTime: p.readingTime }
  })(),
  {
    category: 'Website Development',
    title: 'Website Speed and Why It Impacts Conversions',
    excerpt:
      'Page speed is a ranking factor and a conversion factor. A practical look at what actually slows business websites down.',
    readingTime: '5 min read',
  },
  {
    category: 'Customer Communication',
    title: 'Omnichannel Communication: A Practical Starting Guide',
    excerpt:
      'How to unify WhatsApp, SMS, email, and voice into one coherent customer conversation, without a total systems overhaul.',
    readingTime: '7 min read',
  },
]

const POPULAR_TOPICS: string[] = [
  'WhatsApp API', 'AI Chatbots', 'Workflow Automation', 'CRM Integration',
  'Cloud IVR', 'Omnichannel Support', 'Business Automation', 'Digital Transformation',
  'Customer Experience', 'AI Voice Agents', 'SMS & RCS Messaging', 'Website Performance',
  'Lead Nurturing', 'Enterprise Communication',
]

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

function BlogHeroSection() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-indigo-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-violet-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[900px] px-6 text-center lg:px-8">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5">
          <BookOpen className="h-4 w-4 text-indigo-600" aria-hidden="true" strokeWidth={2} />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
            Knowledge Hub
          </span>
        </div>

        <h1
          id="blog-hero-heading"
          className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
        >
          Insights to Help Your Business Grow
        </h1>

        <p className="mx-auto max-w-[62ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
          Explore expert articles, practical guides, product updates, and business insights on AI,
          automation, customer communication, CRM, and digital transformation.
        </p>
      </div>
    </section>
  )
}

/* ─── Featured Article ────────────────────────────────────────────────────── */

function FeaturedArticleSection() {
  return (
    <section
      id="featured-article"
      aria-labelledby="blog-featured-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="mb-10 flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Featured Article
          </span>
        </div>
        <FeaturedArticleCard article={FEATURED_ARTICLE} headingId="blog-featured-heading" />
      </div>
    </section>
  )
}

/* ─── Blog Categories ─────────────────────────────────────────────────────── */

function BlogCategoriesSection() {
  return (
    <section
      aria-labelledby="blog-categories-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse By Topic"
          headingId="blog-categories-heading"
          heading="Blog Categories"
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

/* ─── Latest Articles ─────────────────────────────────────────────────────── */

function LatestArticlesSection() {
  return (
    <section
      id="latest-articles"
      aria-labelledby="blog-latest-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fresh Off the Press"
          headingId="blog-latest-heading"
          heading="Latest Articles"
          description="Sample topics from our upcoming Knowledge Hub — full articles are on the way."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST_ARTICLES.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Popular Topics ──────────────────────────────────────────────────────── */

function PopularTopicsSection() {
  return (
    <section
      aria-labelledby="blog-topics-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Trending"
          headingId="blog-topics-heading"
          heading="Popular Topics"
          description="Keywords and themes our upcoming articles will cover."
        />
        <div className="flex flex-wrap justify-center gap-3">
          {POPULAR_TOPICS.map((topic) => (
            <span
              key={topic}
              className={[
                'inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2',
                'text-sm font-medium text-slate-600',
                'transition-colors duration-150 hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700',
              ].join(' ')}
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Page export ────────────────────────────────────────────────────────── */

export default function BlogLandingPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/resources/blog' },
        ])}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Resources' }, { label: 'Blog' }]} />
        <BlogHeroSection />
        <RevealSection>
          <FeaturedArticleSection />
        </RevealSection>
        <RevealSection>
          <BlogCategoriesSection />
        </RevealSection>
        <RevealSection>
          <LatestArticlesSection />
        </RevealSection>
        <RevealSection>
          <PopularTopicsSection />
        </RevealSection>
        <RevealSection>
          <NewsletterSection headingId="blog-newsletter-heading" />
        </RevealSection>
        <GradientCta
          headingId="blog-final-cta-heading"
          heading="Stay Ahead with Business Technology Insights"
          description="Join our newsletter for practical guides on AI, automation, and customer communication — built for growing businesses."
          buttonLabel="Subscribe"
          buttonHref="#newsletter"
        />
      </main>
    </>
  )
}
