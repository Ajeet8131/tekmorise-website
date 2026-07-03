import type { ArticleSummary } from '@/components/blog/ArticleCard'

// Placeholder Help Center articles — no `slug`, so ArticleCard renders them
// "Coming Soon" and non-clickable until real how-to content and a
// /resources/help-center/[slug] article template exist.
export const HELP_ARTICLES: ArticleSummary[] = [
  {
    category: 'AI Communication Solutions',
    title: 'Getting Started',
    excerpt: 'A quick orientation to your Tekmorise account and where to find everything.',
    readingTime: '3 min read',
    popularityScore: 95,
  },
  {
    category: 'AI Communication Solutions',
    title: 'Create Your First Campaign',
    excerpt: 'Step-by-step instructions for launching your first messaging campaign.',
    readingTime: '5 min read',
    popularityScore: 88,
  },
  {
    category: 'WhatsApp Business API',
    title: 'Configure WhatsApp Business API',
    excerpt: 'Connect and verify your WhatsApp Business number for support and notifications.',
    readingTime: '6 min read',
    popularityScore: 82,
  },
  {
    category: 'CRM',
    title: 'Understanding CRM',
    excerpt: 'How contacts, deals, and conversations are organized inside your CRM.',
    readingTime: '4 min read',
    popularityScore: 74,
  },
  {
    category: 'Workflow Automation',
    title: 'Workflow Automation Basics',
    excerpt: 'The building blocks of a workflow — triggers, conditions, and actions.',
    readingTime: '5 min read',
    popularityScore: 69,
  },
  {
    category: 'Cloud Telephony',
    title: 'Setting Up Your First Call Flow',
    excerpt: 'Route incoming calls to the right team with a simple cloud IVR setup.',
    readingTime: '5 min read',
    popularityScore: 58,
  },
  {
    category: 'Account & Billing',
    title: 'Understanding Your Invoice',
    excerpt: 'A breakdown of what appears on your monthly Tekmorise invoice.',
    readingTime: '3 min read',
    popularityScore: 51,
  },
  {
    category: 'Website Development',
    title: 'Requesting a Website Change',
    excerpt: 'How to submit and track content or design change requests.',
    readingTime: '3 min read',
    popularityScore: 44,
  },
]
