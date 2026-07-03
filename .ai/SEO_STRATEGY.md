# Tekmorise — SEO Strategy

**Document version:** 1.0  
**Date:** 2026-06-27  
**Status:** Approved — Single Source of Truth

---

## 1. SEO Philosophy

Tekmorise's SEO strategy is built on three principles:

**Depth over breadth.** Fewer pages that thoroughly answer specific high-intent queries outperform hundreds of thin pages.

**Topical authority.** We must own the CPaaS topic cluster — not just rank for individual keywords. Google rewards sites that demonstrate comprehensive expertise in a domain.

**Intent alignment.** Every page is built for a specific user intent (informational, navigational, commercial, transactional). Content, structure, and CTAs must all align to that intent.

---

## 2. Technical SEO

### Crawling & Indexing

- **XML Sitemap:** Auto-generated via `src/app/sitemap.ts`. Submitted to Google Search Console and Bing Webmaster Tools on day one.
- **Robots.txt:** Generated via `src/app/robots.ts`. Disallow: `/api/`, `/legal/privacy/` (optional — review with legal). Allow: all marketing and content pages.
- **Canonical tags:** `rel="canonical"` on every page pointing to the preferred URL. Prevents duplicate content from query strings.
- **No-index rules:** Admin routes, preview URLs, and pagination beyond page 3 use `noindex` where appropriate.
- **Crawl budget:** Keep 404s at zero. Implement proper 301 redirects for any changed URLs. Monitor with Screaming Frog monthly.

### Rendering Strategy for SEO
- All public-facing pages must render full content without JavaScript (SSG/SSR).
- Verify with: `curl -s [URL] | grep "<h1>"` — H1 must appear in raw HTML.
- Avoid client-side-only rendering for any content that should be indexed.
- ISR revalidation keeps pricing and blog fresh without sacrificing indexability.

### Core Web Vitals (Ranking Signal)

| Metric | Target | Current Standard |
|---|---|---|
| LCP (Largest Contentful Paint) | < 2.0s (Good) | < 2.5s |
| FID (First Input Delay) | < 50ms (Good) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.05 (Good) | < 0.1 |
| INP (Interaction to Next Paint) | < 150ms (Good) | < 200ms |
| TTFB (Time to First Byte) | < 600ms | < 800ms |
| FCP (First Contentful Paint) | < 1.2s | < 1.8s |

**CLS prevention rules:**
- All images: explicit `width` and `height` attributes always set.
- Fonts: `next/font` with `display: optional` for body, `display: swap` for headings.
- Dynamic content (chat widgets, cookie banners): reserve layout space in CSS before they load.
- No injecting content above existing content after load.

### URL Canonicalization Rules
- All URLs: lowercase, hyphen-separated slugs. No underscores. No camelCase.
- Trailing slash: never (configure in `next.config.ts` → `trailingSlash: false`).
- `www` vs non-`www`: pick one; 301 redirect the other. Recommend non-`www` for Vercel.
- HTTPS always. HTTP → HTTPS 301 redirect enforced.

---

## 3. Information Architecture for SEO

The site structure creates **topic silos** — clusters of related content that reinforce each other's authority.

### Topic Silos

```
SILO 1: CPaaS Platform
  Hub: /products (overview)
  Spokes: /sms, /whatsapp, /voice, /email, /push, /in-app-chat, /rcs
  Support: Blog posts on SMS API, WhatsApp Business API, etc.

SILO 2: AI Communications
  Hub: /ai (overview, optional)
  Spokes: /ai-agent, /ai-copilot, /smart-ivr, /campaign-optimizer
  Support: Blog posts on AI IVR, conversational AI, etc.

SILO 3: Enterprise Solutions by Industry
  Hub: /solutions/industries
  Spokes: /fintech, /healthtech, /ecommerce, /edtech, /logistics, /travel
  Support: Case studies + blog posts per vertical

SILO 4: Use-Case Solutions
  Hub: /solutions/use-cases
  Spokes: /otp-authentication, /customer-support, /marketing-campaigns, /notifications, /chatbots
  Support: Blog posts on OTP APIs, chatbot guides, etc.

SILO 5: Developer Hub
  Hub: /developers
  Spokes: /quickstart, /sdks, /webhooks, /api-reference
  Support: Technical blog posts, tutorials
```

### Internal Silo Linking Rules
- Every spoke page links back to its hub page.
- Every hub page links to all its spoke pages.
- Spoke pages cross-link to related use-case pages (e.g., /whatsapp → /otp-authentication, /customer-support).
- Blog posts link to relevant product or solution pages as their primary "conversion link."

---

## 4. URL Strategy

### URL Patterns

| Page Type | Pattern | Example |
|---|---|---|
| Product | `/products/[channel]` | `/products/whatsapp` |
| AI product | `/products/[ai-product]` | `/products/ai-agent` |
| Industry | `/solutions/industries/[industry]` | `/solutions/industries/fintech` |
| Use case | `/solutions/use-cases/[use-case]` | `/solutions/use-cases/otp-authentication` |
| Blog post | `/blog/[slug]` | `/blog/whatsapp-business-api-guide` |
| Blog category | `/blog/category/[category]` | `/blog/category/sms` |
| Case study | `/case-studies/[slug]` | `/case-studies/[customer]-[outcome]` |
| Doc page | `/developers/[topic]` | `/developers/quickstart` |
| Legal | `/legal/[document]` | `/legal/privacy` |
| Company | `/[page]` | `/about`, `/careers`, `/pricing` |

### Slug Rules
- Maximum 5 words. Shorter is better for branded search.
- Include primary keyword in slug where natural.
- Never auto-generate from title — manually review all slugs before publishing.
- Once published, slugs never change. If page moves, implement 301 redirect.
- Avoid dates in product/solution URLs — content is evergreen.
- Blog posts may include year if timely: `/blog/2026-whatsapp-api-pricing`

---

## 5. Metadata Strategy

### Title Tag Formula

| Page Type | Formula | Example |
|---|---|---|
| Homepage | `{Brand Tagline} | {Brand Name}` | `AI-Powered CPaaS Platform \| Tekmorise` |
| Product | `{Product Name}: {Benefit} \| {Brand}` | `WhatsApp Business API: Send at Scale \| Tekmorise` |
| Industry | `{Industry} Communication Platform \| {Brand}` | `FinTech Communication Platform \| Tekmorise` |
| Use Case | `{Use Case} for Enterprise \| {Brand}` | `OTP Authentication API for Enterprise \| Tekmorise` |
| Blog post | `{Title} [{Year}] \| {Brand}` | `WhatsApp Business API Guide [2026] \| Tekmorise` |
| Case study | `How {Customer} {Outcome} with {Brand}` | `How Acme Cut Support Costs 40% with Tekmorise` |
| Pricing | `{Brand} Pricing — Transparent, Scalable Plans` | `Tekmorise Pricing — Transparent, Scalable Plans` |

**Rules:**
- Title: 50–60 characters (hard limit: 60 to avoid truncation).
- Brand name always at end after pipe separator.
- Primary keyword: in first 30 characters where natural.
- No keyword stuffing. Maximum one keyword repetition per title.

### Meta Description Formula

| Page Type | Formula | Length |
|---|---|---|
| Product | `{Action verb} {channel} {at scale/for enterprise}. {Key feature}. {Trust signal}. {Soft CTA}.` | 145–155 chars |
| Industry | `{Industry}-specific communication platform. {2 key capabilities}. {Compliance signal}. {CTA}.` | 145–155 chars |
| Blog | `{What this teaches}. {Key insight or stat}. {What reader will be able to do}.` | 145–155 chars |

**Rules:**
- 145–155 characters (exactly). Under 145: missed opportunity. Over 160: truncated.
- Unique per page — no template-generated duplicates.
- Include primary keyword naturally in first 100 characters.
- End with an action phrase: "Learn how." / "Get started free." / "Explore the platform."

### Heading Structure Rules
- Exactly one `<h1>` per page.
- `<h1>` contains the primary keyword (or a natural variation).
- `<h2>` for major sections; `<h3>` for subsections within H2.
- Never skip levels (H1 → H3 is invalid).
- Headings must make sense out of context (screen reader navigation).

---

## 6. Structured Data (JSON-LD) Plan

All structured data injected via `<JsonLd />` component in `src/components/seo/JsonLd.tsx`.

### Schema Types by Page

| Page | Schema Types |
|---|---|
| All pages (root layout) | `Organization`, `WebSite` (with `SearchAction`) |
| Homepage | `Organization`, `WebSite`, `Service` |
| Product pages | `Product` (or `Service`), `FAQPage`, `BreadcrumbList` |
| Pricing page | `FAQPage`, `BreadcrumbList` |
| Blog posts | `BlogPosting`, `BreadcrumbList`, `Person` (author) |
| Case studies | `Article`, `BreadcrumbList` |
| Careers | `JobPosting` per listing |
| FAQ sections | `FAQPage` |
| All interior pages | `BreadcrumbList` |

### Organization Schema (root)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Tekmorise",
  "url": "https://tekmorise.com",
  "logo": "https://tekmorise.com/images/logo.png",
  "sameAs": [
    "https://linkedin.com/company/tekmorise",
    "https://twitter.com/tekmorise",
    "https://github.com/tekmorise"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "sales@tekmorise.com"
  }
}
```

### BreadcrumbList Schema (all interior pages)

Auto-generated from URL path. `/solutions/industries/fintech` → `Home > Solutions > Industries > FinTech`

### FAQPage Schema

Applied to all FAQ accordion sections. Each Q/A pair maps to a `Question` + `acceptedAnswer`.

### BlogPosting Schema

Required fields: `headline`, `datePublished`, `dateModified`, `author` (with `@type: Person`), `image`, `description`, `publisher`.

---

## 7. Keyword Strategy & Clustering

### Primary Keyword Targets (Commercial Intent)

| Keyword | Monthly Volume* | Difficulty | Page |
|---|---|---|---|
| cpaas platform | 2,400 | High | Homepage |
| whatsapp business api | 18,000 | High | /products/whatsapp |
| sms api india | 5,400 | Medium | /products/sms |
| otp verification api | 3,600 | Medium | /solutions/use-cases/otp-authentication |
| ai ivr solution | 1,200 | Low-Medium | /products/smart-ivr |
| omnichannel messaging platform | 1,900 | Medium | /products/omnichannel-inbox |
| rcs messaging platform | 880 | Low | /products/rcs |
| voice broadcasting software | 1,300 | Low | /products/voice |
| enterprise communication platform | 2,900 | High | Homepage / About |
| conversational ai platform | 4,400 | High | /products/ai-agent |

*Volumes indicative; validate with Ahrefs/Semrush at campaign start.

### Long-Tail Keyword Clusters

**Cluster 1 — WhatsApp API**
- "how to get whatsapp business api"
- "whatsapp business api pricing india"
- "whatsapp otp api"
- "whatsapp chatbot api"
- "whatsapp broadcast api"

Target with: Blog series + /products/whatsapp

**Cluster 2 — OTP & Authentication**
- "otp api for website"
- "sms otp verification api"
- "whatsapp otp authentication"
- "2fa sms api"
- "otp delivery rate"

Target with: /solutions/use-cases/otp-authentication + blog posts

**Cluster 3 — AI Customer Support**
- "ai chatbot for customer support"
- "ai powered ivr"
- "automated customer support platform"
- "reduce support ticket volume ai"
- "conversational ai for enterprise"

Target with: /products/ai-agent, /products/ai-copilot + blog series

**Cluster 4 — Industry-Specific**
- "fintech communication platform"
- "healthcare patient communication software"
- "ecommerce sms marketing api"
- "logistics tracking sms"
- "edtech student engagement platform"

Target with: /solutions/industries/[vertical]

**Cluster 5 — Developer / API**
- "messaging api documentation"
- "send sms with rest api"
- "whatsapp api python"
- "webhook sms delivery receipt"
- "cpaas api comparison"

Target with: /developers + blog tutorials

---

## 8. Blog Content Strategy

### Purpose
The blog is Tekmorise's primary organic traffic engine and thought leadership surface. It targets three audiences:
1. **Technical buyers** (developers evaluating APIs)
2. **Business buyers** (evaluating platforms)
3. **Researchers** (content that ranks for awareness-stage queries)

### Blog Categories

| Category | Target Audience | SEO Intent |
|---|---|---|
| Guides & Tutorials | Developers | Informational + Transactional |
| Industry Insights | Business buyers | Informational |
| Product Updates | Existing customers + researchers | Navigational |
| Case Studies / Success Stories | All | Commercial |
| Comparisons | Evaluators | Commercial |
| Best Practices | Technical evaluators | Informational |

### Launch Blog Articles (10 Foundation Posts)

These 10 articles must be live on day one. They seed topical authority and create internal linking foundations.

| # | Title | Target Keyword | Intent |
|---|---|---|---|
| 1 | "The Complete WhatsApp Business API Guide for 2026" | whatsapp business api | Informational |
| 2 | "CPaaS vs CCaaS: What's the Difference and Which Do You Need?" | cpaas vs ccaas | Informational |
| 3 | "How to Send OTP via SMS API: A Developer's Guide" | sms otp api | Informational / Transactional |
| 4 | "AI-Powered IVR: Why Smart IVR is Replacing Traditional Call Trees" | ai ivr solution | Informational |
| 5 | "Omnichannel Messaging: How to Unify SMS, WhatsApp, and Email" | omnichannel messaging | Informational |
| 6 | "WhatsApp Business API Pricing: What You Actually Pay in 2026" | whatsapp api pricing | Commercial |
| 7 | "RCS Messaging: The Future of Business SMS (and How to Get Started)" | rcs messaging | Informational |
| 8 | "Best Practices for Enterprise SMS Delivery Rates" | sms delivery rate | Informational |
| 9 | "How Conversational AI is Transforming Customer Support in FinTech" | conversational ai fintech | Informational |
| 10 | "WhatsApp Chatbot vs Live Chat: Which Converts Better?" | whatsapp chatbot | Commercial |

### Ongoing Blog Cadence

| Volume | Cadence | Quality Standard |
|---|---|---|
| 4 posts/month | Weekly | 1,500–3,000 words, original research preferred |
| 1 comparison/month | Monthly | Deep competitor-adjacent comparison |
| 1 customer story/quarter | Quarterly | Verified metrics, customer-approved |

### Blog Article SEO Requirements (per post)

- [ ] Primary keyword in H1, first paragraph, and one H2.
- [ ] Long-tail keywords distributed naturally through H2/H3 subheadings.
- [ ] Featured image: 1200×630px, alt text with primary keyword.
- [ ] Internal links: minimum 3 to relevant product/solution pages.
- [ ] External links: 1–2 to high-authority sources (official docs, research papers).
- [ ] Meta title: 50–60 chars, keyword-leading.
- [ ] Meta description: 145–155 chars, includes keyword + soft CTA.
- [ ] `BlogPosting` schema applied.
- [ ] Author profile linked (real person with profile page — E-E-A-T signal).
- [ ] `datePublished` + `dateModified` accurate.
- [ ] Table of contents for posts > 2,000 words.

---

## 9. E-E-A-T Strategy

Google's quality rater guidelines evaluate pages on Experience, Expertise, Authoritativeness, and Trustworthiness. This is a critical signal for enterprise SaaS.

### Experience
- Case studies with real customer names, logos (with permission), and verifiable metrics.
- Author bios on blog posts: years of experience, domain expertise, past publications.
- Product screenshots from real Tekmorise UI (not mockups) on product pages.

### Expertise
- Technical blog content written by or reviewed by Tekmorise engineers.
- Industry-specific content reviewed by domain experts (e.g., FinTech compliance content reviewed by a compliance officer).
- API documentation and developer guides authored by the API team.

### Authoritativeness
- LinkedIn profiles for all blog authors linked from author bio page.
- Press mentions listed on `/press` page with outbound links.
- Industry certifications (SOC 2, ISO 27001) listed on dedicated security page.
- Partner ecosystem page with recognized brand logos.

### Trustworthiness
- Privacy Policy and Terms linked in footer — every page.
- Status page accessible from footer and developer hub.
- Contact information (real company address, support email) on Contact page.
- CookieYes consent banner live from day one.
- HTTPS on all pages — Vercel default.
- No dark patterns: clear unsubscribe, no bait-and-switch pricing.

---

## 10. Internal Linking Architecture

### Linking Rules

1. Every blog post links to at least 3 product/solution pages (contextual anchor text — not "click here").
2. Every product page links to at least 2 related use-case or industry pages.
3. Every industry page links to its most relevant 3–4 product pages.
4. The homepage links to all primary hub pages (products, solutions, developers, pricing, blog).
5. Breadcrumbs on all interior pages provide topical context links.
6. Related articles section at the bottom of every blog post (3 suggestions, same cluster).

### Anchor Text Strategy
- Exact match: use sparingly, maximum once per page for the primary keyword.
- Partial match: preferred for most internal links ("WhatsApp OTP guide," not "WhatsApp OTP API documentation page").
- Branded: always acceptable ("see Tekmorise's WhatsApp Business API").
- Generic: never ("click here," "read more," "this page").

### Link Equity Priority

Pages that should receive the most internal links (in order):

1. Homepage
2. /products/whatsapp (highest traffic potential)
3. /solutions/use-cases/otp-authentication (high commercial intent)
4. /products/ai-agent (differentiation product)
5. /pricing
6. /developers

---

## 11. SEO Monitoring & Reporting

### Tools
- **Google Search Console:** Impressions, clicks, average position, indexing errors, CWV field data.
- **Google Analytics 4:** Organic traffic, landing pages, conversion paths.
- **Ahrefs or Semrush:** Keyword rankings, backlink monitoring, competitor gap analysis.
- **Vercel Speed Insights:** Real-user CWV by page.
- **Screaming Frog:** Monthly technical crawl (broken links, duplicate content, missing meta).

### Monthly SEO Checklist
- [ ] Review Search Console for coverage errors.
- [ ] Check CWV field data — address any pages entering "Poor" status.
- [ ] Review top 20 keyword positions — identify pages that dropped > 5 positions.
- [ ] Review new pages: indexed within 7 days? If not, investigate.
- [ ] Submit any new sitemap URLs if dynamic generation missed them.
- [ ] Check for and resolve any 404 errors from inbound links.
- [ ] Review backlink profile — disavow any toxic links.

### KPIs

| KPI | Target (Month 3) | Target (Month 6) | Target (Month 12) |
|---|---|---|---|
| Organic sessions/month | 5,000 | 20,000 | 75,000 |
| Indexed pages | 60+ | 80+ | 120+ |
| Keywords in top 10 | 15 | 50 | 150 |
| Organic demo requests | 10/month | 40/month | 150/month |
| Domain Rating (Ahrefs) | — | 20+ | 35+ |
| Average LCP (CrUX) | < 2.0s | < 2.0s | < 2.0s |
