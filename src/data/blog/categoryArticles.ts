import type { ArticleSummary } from '@/components/blog/ArticleCard'
import { getAllPosts } from '@/data/blog/posts'

/**
 * Hand-authored placeholder cards (no `slug`, so ArticleCard renders them
 * "Coming Soon" and non-clickable) that round out each category grid until
 * real articles exist. "Industry Insights" is deliberately left with none —
 * it exercises the category page's empty state.
 */
const PLACEHOLDER_ARTICLES: Record<string, ArticleSummary[]> = {
  'AI & Automation': [
    {
      category: 'AI & Automation',
      title: '5 Signs Your Business Is Ready for AI Automation',
      excerpt:
        'Not every process needs AI. Here is how to tell which parts of your operation are genuinely ready for it.',
      readingTime: '5 min read',
      popularityScore: 40,
    },
    {
      category: 'AI & Automation',
      title: "AI Agents vs. Traditional Chatbots: What's Different?",
      excerpt:
        'The terms get used interchangeably, but the underlying capabilities — and what they can be trusted with — are not the same.',
      readingTime: '6 min read',
      popularityScore: 35,
    },
  ],
  'WhatsApp Business API': [
    {
      category: 'WhatsApp Business API',
      title: 'WhatsApp Catalog Messages: A Quick Start Guide',
      excerpt: 'How to turn your product catalog into a browsable, shoppable WhatsApp experience.',
      readingTime: '4 min read',
      popularityScore: 30,
    },
    {
      category: 'WhatsApp Business API',
      title: 'How to Get the WhatsApp Green Tick Verification',
      excerpt: 'What official business verification actually requires, and why it is worth pursuing.',
      readingTime: '5 min read',
      popularityScore: 28,
    },
  ],
  'Workflow Automation': [
    {
      category: 'Workflow Automation',
      title: '5 Workflows Every Growing Business Should Automate',
      excerpt:
        'From approvals to customer notifications, these are the repetitive processes that deliver the fastest return once automated.',
      readingTime: '5 min read',
      popularityScore: 50,
    },
    {
      category: 'Workflow Automation',
      title: "Approval Workflows That Don't Slow Your Team Down",
      excerpt: 'Designing approval chains that add accountability without adding friction.',
      readingTime: '6 min read',
      popularityScore: 33,
    },
    {
      category: 'Workflow Automation',
      title: 'No-Code Automation: Where to Start',
      excerpt: 'A practical starting point for teams automating their first workflow without engineering help.',
      readingTime: '4 min read',
      popularityScore: 22,
    },
  ],
  'Cloud Telephony': [
    {
      category: 'Cloud Telephony',
      title: 'Choosing Between Cloud PBX and Traditional Phone Systems',
      excerpt: 'What actually changes for your team — and your customers — when you move calling to the cloud.',
      readingTime: '6 min read',
      popularityScore: 27,
    },
  ],
  CRM: [
    {
      category: 'CRM',
      title: 'CRM Automation Rules Worth Setting Up on Day One',
      excerpt: 'The handful of automation rules that pay off immediately, before you touch anything more advanced.',
      readingTime: '5 min read',
      popularityScore: 31,
    },
  ],
  'Website Development': [
    {
      category: 'Website Development',
      title: 'Website Speed and Why It Impacts Conversions',
      excerpt:
        'Page speed is a ranking factor and a conversion factor. A practical look at what actually slows business websites down.',
      readingTime: '5 min read',
      popularityScore: 44,
    },
    {
      category: 'Website Development',
      title: 'A Simple Website Launch Checklist for Growing Businesses',
      excerpt: 'The non-negotiables to confirm before a new business website goes live.',
      readingTime: '4 min read',
      popularityScore: 26,
    },
  ],
  'Customer Communication': [
    {
      category: 'Customer Communication',
      title: 'Omnichannel Communication: A Practical Starting Guide',
      excerpt:
        'How to unify WhatsApp, SMS, email, and voice into one coherent customer conversation, without a total systems overhaul.',
      readingTime: '7 min read',
      popularityScore: 38,
    },
    {
      category: 'Customer Communication',
      title: 'Why Response Time Still Wins Customers',
      excerpt: 'Speed of first response correlates with satisfaction more than almost any other support metric.',
      readingTime: '4 min read',
      popularityScore: 29,
    },
  ],
  // 'Industry Insights' intentionally omitted — demonstrates the empty state.
}

/** Real posts + placeholders for a category, combined into one list. */
export function getArticlesForCategory(categoryTitle: string): ArticleSummary[] {
  const realArticles: ArticleSummary[] = getAllPosts()
    .filter((post) => post.category === categoryTitle)
    .map((post) => ({
      slug: post.slug,
      category: post.category,
      title: post.title,
      excerpt: post.excerpt,
      readingTime: post.readingTime,
      publishedAt: post.publishedAt,
      popularityScore: post.popularityScore,
    }))

  const placeholders = PLACEHOLDER_ARTICLES[categoryTitle] ?? []
  return [...realArticles, ...placeholders]
}

/** Unique tags from the category's real posts, capped for display. */
export function getPopularTagsForCategory(categoryTitle: string, limit = 8): string[] {
  const tags = getAllPosts()
    .filter((post) => post.category === categoryTitle)
    .flatMap((post) => post.tags)
  return Array.from(new Set(tags)).slice(0, limit)
}
