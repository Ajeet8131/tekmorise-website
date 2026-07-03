import { slugify } from '@/lib/utils'

/**
 * Content is modeled as a flat array of typed blocks rather than a rendered
 * HTML/JSX string. That keeps the article template a pure function of data —
 * so this array can later be produced by a Markdown/remark AST pass or a CMS
 * rich-text field without touching any component in the render path.
 */
export type BlogContentBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'quote'; text: string; attribution?: string }

export type BlogHeading = { id: string; level: 2 | 3; text: string }

export type BlogAuthor = {
  name: string
  role: string
  bio: string
  avatarInitials: string
}

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  tags: string[]
  publishedAt: string
  updatedAt: string
  readingTime: string
  author: BlogAuthor
  keyTakeaways: string[]
  content: BlogContentBlock[]
  /** Placeholder engagement metric driving "Popular" sort — swap for real
   * pageview/analytics data once that pipeline exists. */
  popularityScore: number
}

/* ─── Placeholder authors ────────────────────────────────────────────────── */

const ADITI_SHARMA: BlogAuthor = {
  name: 'Aditi Sharma',
  role: 'Content Lead, Tekmorise',
  bio: 'Aditi writes about business communication, automation, and the technology decisions growing teams face first.',
  avatarInitials: 'AS',
}

const ROHAN_VERMA: BlogAuthor = {
  name: 'Rohan Verma',
  role: 'Solutions Architect, Tekmorise',
  bio: 'Rohan works directly with customers on integration and platform architecture, and writes from that hands-on experience.',
  avatarInitials: 'RV',
}

/* ─── Posts ──────────────────────────────────────────────────────────────────
 * Sample content only — proves the template renders, links, and cross-links
 * correctly. Not final SEO copy; swap POSTS for a CMS/Markdown source later
 * without changing the [slug] template. */

const POSTS: BlogPost[] = [
  {
    slug: 'whatsapp-business-api-guide',
    title: 'The Complete WhatsApp Business API Guide',
    excerpt:
      'Everything business teams need to know before adopting the WhatsApp Business API — use cases, message types, verification, and how to plan a rollout that customers actually engage with.',
    category: 'WhatsApp Business API',
    tags: ['WhatsApp API', 'Omnichannel Support', 'Business Automation'],
    publishedAt: '2026-05-12',
    updatedAt: '2026-06-18',
    readingTime: '8 min read',
    popularityScore: 92,
    author: ADITI_SHARMA,
    keyTakeaways: [
      'The WhatsApp Business API is built for verified businesses sending structured, opted-in messages at scale.',
      'Template messages and session messages follow different rules — plan your message types before rollout.',
      'A phased rollout (support, then notifications, then marketing) reduces risk and builds internal confidence.',
      'Verification and quality rating directly affect your sending limits, so treat them as launch requirements.',
    ],
    content: [
      { type: 'heading', level: 2, text: 'What the WhatsApp Business API is for' },
      {
        type: 'paragraph',
        text: 'The WhatsApp Business API is designed for companies that need to send and receive messages at a scale the regular WhatsApp Business app cannot support — think order updates, appointment reminders, and support conversations handled by a whole team rather than one phone.',
      },
      {
        type: 'paragraph',
        text: 'Unlike the consumer app, access goes through an approved Business Solution Provider, which is also what gives you multi-agent support, automation, and CRM integration.',
      },
      { type: 'heading', level: 3, text: 'Template messages vs. session messages' },
      {
        type: 'paragraph',
        text: 'Template messages are pre-approved formats you can send outside a 24-hour customer-initiated window — order confirmations and reminders are common examples. Session messages are free-form replies allowed only within 24 hours of the customer\'s last message.',
      },
      {
        type: 'list',
        items: [
          'Template messages require Meta approval before use.',
          'Session messages can be conversational and dynamic.',
          'Mixing both correctly is what makes a support flow feel natural.',
        ],
      },
      { type: 'heading', level: 3, text: 'Verification and sending limits' },
      {
        type: 'paragraph',
        text: 'New numbers start with a limited daily conversation cap that increases as your quality rating and usage history improve. Getting the Green Tick business verification is optional but improves customer trust.',
      },
      { type: 'heading', level: 2, text: 'Planning a rollout that customers engage with' },
      {
        type: 'paragraph',
        text: 'Businesses that succeed with WhatsApp usually start narrow — one use case, one team — before expanding. Support and order updates tend to have the highest opt-in and read rates.',
      },
      {
        type: 'quote',
        text: 'Start with the conversation your customers are already trying to have with you — most support tickets are really just status questions.',
        attribution: 'Tekmorise Solutions Team',
      },
      { type: 'heading', level: 2, text: 'Getting started checklist' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Choose a Business Solution Provider and register your number.',
          'Define your first two or three use cases and draft templates.',
          'Connect your CRM or helpdesk so conversations have context.',
          'Submit templates for approval and test in a sandbox environment.',
          'Launch to a small customer segment before rolling out fully.',
        ],
      },
    ],
  },
  {
    slug: 'choosing-a-crm-that-scales',
    title: 'Choosing a CRM That Scales With Your Business',
    excerpt:
      'What to look for in a CRM platform if you expect your team, customer base, and communication channels to keep growing.',
    category: 'CRM',
    tags: ['CRM Integration', 'Business Automation', 'Customer Experience'],
    publishedAt: '2026-04-28',
    updatedAt: '2026-04-28',
    readingTime: '7 min read',
    popularityScore: 78,
    author: ROHAN_VERMA,
    keyTakeaways: [
      'Pick a CRM around your data model, not your current headcount — growth changes both fast.',
      'Native channel integrations (WhatsApp, email, voice) matter more than a long feature list.',
      'Automation and permissions should be configurable without engineering involvement.',
      'Migration cost is a hidden factor — evaluate export flexibility on day one.',
    ],
    content: [
      { type: 'heading', level: 2, text: 'Start with your data model, not your team size' },
      {
        type: 'paragraph',
        text: 'Most CRM evaluations start with feature checklists. A better starting point is your data: how many contact types you have, how communication channels map to records, and how ownership should work as more people join.',
      },
      { type: 'heading', level: 2, text: 'Channel integration is the real differentiator' },
      {
        type: 'paragraph',
        text: 'A CRM that only stores contact details is a database, not a growth tool. Look for native support for the channels your customers actually use — WhatsApp, email, and voice — so conversations and records stay in sync automatically.',
      },
      {
        type: 'list',
        items: [
          'Two-way sync with your messaging and calling platforms.',
          'Shared inboxes so no conversation is owned by only one person.',
          'Automatic activity logging without manual data entry.',
        ],
      },
      { type: 'heading', level: 2, text: 'Automation and permissions should not require engineering' },
      {
        type: 'paragraph',
        text: 'As teams grow, so does the need for rules — lead routing, escalation, approval steps. If every change requires a developer, the CRM will always lag behind how the business actually operates.',
      },
      { type: 'heading', level: 2, text: 'Plan your exit before you sign the contract' },
      {
        type: 'paragraph',
        text: 'Migration cost is rarely discussed during a CRM evaluation, but it is one of the biggest reasons businesses stay with a platform that no longer fits. Confirm you can export your full data model, not just a contact list, before committing.',
      },
    ],
  },
  {
    slug: 'ai-assistants-changing-customer-support',
    title: 'How AI Assistants Are Changing Customer Support',
    excerpt:
      'A look at how AI-powered assistants are handling first-response support, freeing up human agents for higher-value conversations.',
    category: 'AI & Automation',
    tags: ['AI Chatbots', 'Customer Experience', 'Business Automation'],
    publishedAt: '2026-06-02',
    updatedAt: '2026-06-02',
    readingTime: '6 min read',
    popularityScore: 88,
    author: ADITI_SHARMA,
    keyTakeaways: [
      'AI assistants perform best on high-volume, well-defined questions, not open-ended escalations.',
      'A clear handoff to a human agent is more important than trying to automate everything.',
      'Response quality depends heavily on the knowledge base the assistant is grounded in.',
      'Measuring deflection rate alongside customer satisfaction avoids optimizing for the wrong outcome.',
    ],
    content: [
      { type: 'heading', level: 2, text: 'Where AI assistants add the most value today' },
      {
        type: 'paragraph',
        text: 'The clearest wins for AI assistants are high-volume, well-defined questions — order status, account details, and common troubleshooting steps. These are exactly the tickets that burn out human support teams without needing human judgment.',
      },
      { type: 'heading', level: 2, text: 'Handoff matters more than automation coverage' },
      {
        type: 'paragraph',
        text: 'Businesses that get the most value from AI assistants design a clean, fast handoff to a human agent for anything ambiguous, emotional, or high-stakes — rather than trying to push automation coverage as high as possible.',
      },
      {
        type: 'quote',
        text: 'The goal isn\'t replacing agents. It\'s making sure the questions that reach a human are the ones that actually need one.',
      },
      { type: 'heading', level: 2, text: 'What determines response quality' },
      {
        type: 'paragraph',
        text: 'An AI assistant is only as good as what it is grounded in. Teams that maintain an accurate, current knowledge base see far better results than teams that rely on the model\'s general training alone.',
      },
      { type: 'heading', level: 2, text: 'Measuring success the right way' },
      {
        type: 'list',
        items: [
          'Deflection rate — how many conversations are resolved without a human.',
          'Customer satisfaction on AI-handled conversations specifically.',
          'Time-to-handoff for conversations that do need an agent.',
        ],
      },
    ],
  },
  {
    slug: 'cloud-ivr-explained',
    title: 'What Is Cloud IVR and Why Does It Matter?',
    excerpt:
      'Cloud-based IVR systems are replacing rigid call trees. Here is what that means for call routing and customer experience.',
    category: 'Cloud Telephony',
    tags: ['Cloud IVR', 'Customer Experience', 'Enterprise Communication'],
    publishedAt: '2026-03-15',
    updatedAt: '2026-05-30',
    readingTime: '6 min read',
    popularityScore: 65,
    author: ROHAN_VERMA,
    keyTakeaways: [
      'Cloud IVR separates call logic from hardware, so routing changes take minutes, not a service ticket.',
      'Dynamic routing based on caller data reduces transfers and average handle time.',
      'Cloud IVR integrates with CRM data, unlike traditional on-premise call trees.',
      'Analytics from cloud IVR reveal where callers drop off, not just call volume.',
    ],
    content: [
      { type: 'heading', level: 2, text: 'From rigid call trees to cloud-based routing' },
      {
        type: 'paragraph',
        text: 'Traditional IVR systems live on physical hardware and require a vendor ticket for even small changes. Cloud IVR moves that logic into software, so routing rules, greetings, and menus can be updated directly by the business.',
      },
      { type: 'heading', level: 2, text: 'Dynamic routing based on who is calling' },
      {
        type: 'paragraph',
        text: 'Because cloud IVR can read caller data — account status, past interactions, even CRM records — it can route a call intelligently instead of relying on the caller to navigate a static menu.',
      },
      {
        type: 'list',
        items: [
          'Route high-value customers directly to a dedicated queue.',
          'Skip menu options entirely for known account numbers.',
          'Offer callback instead of hold time during peak volume.',
        ],
      },
      { type: 'heading', level: 2, text: 'What the analytics actually tell you' },
      {
        type: 'paragraph',
        text: 'Call volume alone does not explain customer experience. Cloud IVR analytics show where callers abandon a menu, which options are misused, and which routing paths lead to the fastest resolutions.',
      },
    ],
  },
]

/* ─── Accessors ──────────────────────────────────────────────────────────── */

export function getAllPosts(): BlogPost[] {
  return POSTS
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug)
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = POSTS.filter((p) => p.slug !== post.slug)
  const sameCategory = others.filter((p) => p.category === post.category)
  const rest = others.filter((p) => p.category !== post.category)
  return [...sameCategory, ...rest].slice(0, limit)
}

/** Derives a Table of Contents from any content-block array — ids are
 * slugified from heading text, so there is exactly one source of truth.
 * Works for blog posts, the privacy policy, or any future block-based
 * content (docs, API guides) sharing this same schema. */
export function getHeadings(blocks: BlogContentBlock[]): BlogHeading[] {
  return blocks
    .filter((block): block is Extract<BlogContentBlock, { type: 'heading' }> => block.type === 'heading')
    .map((block) => ({ id: slugify(block.text), level: block.level, text: block.text }))
}
