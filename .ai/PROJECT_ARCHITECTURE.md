# Tekmorise Website — Project Architecture

**Document version:** 1.0  
**Date:** 2026-06-27  
**Status:** Awaiting stakeholder approval

---

## 1. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSG + ISR + SSR in one; Vercel-native; best-in-class SEO control |
| Language | TypeScript (strict mode) | Type safety at enterprise scale; prevents prop-drilling errors |
| Styling | Tailwind CSS v3 + CSS Variables | Utility-first speed; design token mapping via CSS vars |
| Animation | Framer Motion | Production-grade, accessible animations; scroll-triggered |
| Content | MDX (via next-mdx-remote or Contentlayer) | Blog + docs in-repo; fast build; full component power in MD |
| CMS (optional) | Contentful or Sanity (Phase 2+) | For non-technical editors; content modelling for products |
| Icons | Lucide React + custom SVG set | Tree-shakeable; consistent stroke weight |
| Forms | React Hook Form + Zod | Validation at type level; minimal bundle |
| Analytics | GA4 + PostHog | Funnel tracking; session replay; open-source option |
| Hosting | Vercel (Edge Network) | Zero-config Next.js; preview URLs; CDN; Web Analytics built-in |
| CI/CD | GitHub Actions | Lint → Type-check → Build → Deploy on every PR |
| Monitoring | Vercel Speed Insights + Sentry | Real-user CWV; error tracking |

---

## 2. Rendering Strategy

| Page Type | Strategy | Reason |
|---|---|---|
| Home | SSG | Static; revalidate on content change |
| Product pages | SSG | Static; high-volume; cached at edge |
| Solution pages | SSG | Same as above |
| Pricing | SSG + ISR (60s) | Prices may update frequently |
| Blog posts | SSG + ISR | Content changes without redeploy |
| Case studies | SSG | Stable content |
| Developer docs | SSG | Stable; fast |
| Demo booking | Client-only form | Calendly/HubSpot embed |
| Changelog | ISR | Updated frequently |

---

## 3. Folder Structure

```
tekmorise-website/
├── .ai/                          # Architecture & planning docs (not shipped)
├── .github/
│   └── workflows/
│       └── ci.yml                # Lint, typecheck, build
├── public/
│   ├── fonts/                    # Self-hosted variable fonts
│   ├── images/
│   │   ├── logos/                # Customer logos, partner logos
│   │   ├── og/                   # OG images per page
│   │   └── team/                 # Headshots
│   └── favicon.ico
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (marketing)/          # Route group: public-facing pages
│   │   │   ├── page.tsx          # / (Home)
│   │   │   ├── layout.tsx        # Shared layout: header + footer
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── pricing/
│   │   │   ├── integrations/
│   │   │   ├── partners/
│   │   │   ├── careers/
│   │   │   └── press/
│   │   ├── (products)/
│   │   │   ├── layout.tsx        # Product pages layout (breadcrumb, sidebar nav)
│   │   │   ├── sms/
│   │   │   ├── whatsapp/
│   │   │   ├── voice/
│   │   │   ├── email/
│   │   │   ├── push/
│   │   │   ├── in-app-chat/
│   │   │   ├── ai-agent/
│   │   │   ├── ai-copilot/
│   │   │   ├── smart-ivr/
│   │   │   ├── campaign-optimizer/
│   │   │   ├── omnichannel-inbox/
│   │   │   ├── campaign-manager/
│   │   │   ├── flow-builder/
│   │   │   └── analytics/
│   │   ├── (solutions)/
│   │   │   ├── layout.tsx
│   │   │   ├── fintech/
│   │   │   ├── healthtech/
│   │   │   ├── ecommerce/
│   │   │   ├── edtech/
│   │   │   ├── logistics/
│   │   │   ├── travel/
│   │   │   ├── otp-authentication/
│   │   │   ├── customer-support/
│   │   │   ├── marketing-campaigns/
│   │   │   ├── notifications/
│   │   │   └── chatbots/
│   │   ├── (developers)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx          # /developers hub landing
│   │   │   ├── quickstart/
│   │   │   ├── sdks/
│   │   │   ├── webhooks/
│   │   │   └── api-reference/
│   │   ├── blog/
│   │   │   ├── page.tsx          # Blog listing
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx      # Blog post
│   │   │   └── category/[cat]/
│   │   ├── case-studies/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   ├── changelog/
│   │   ├── legal/
│   │   │   ├── privacy/
│   │   │   ├── terms/
│   │   │   ├── sla/
│   │   │   └── cookies/
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── sitemap.ts            # next-sitemap or App Router sitemap
│   │   ├── robots.ts
│   │   └── layout.tsx            # Root layout: fonts, analytics, providers
│   ├── components/
│   │   ├── ui/                   # Primitive / headless components
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Tabs.tsx
│   │   │   ├── Accordion.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   └── CodeBlock.tsx
│   │   ├── layout/               # Structural layout components
│   │   │   ├── Header.tsx
│   │   │   ├── MegaMenu.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Breadcrumb.tsx
│   │   ├── sections/             # Page-level section components (composable)
│   │   │   ├── HeroSection.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   ├── ChannelShowcase.tsx
│   │   │   ├── AIHighlight.tsx
│   │   │   ├── StatsCounter.tsx
│   │   │   ├── FeatureGrid.tsx
│   │   │   ├── CaseStudyCards.tsx
│   │   │   ├── PricingTable.tsx
│   │   │   ├── PricingCalculator.tsx
│   │   │   ├── TestimonialSlider.tsx
│   │   │   ├── CTABanner.tsx
│   │   │   ├── IntegrationGrid.tsx
│   │   │   ├── FAQAccordion.tsx
│   │   │   ├── TeamGrid.tsx
│   │   │   ├── BlogGrid.tsx
│   │   │   └── ComparisonTable.tsx
│   │   ├── product/              # Components used exclusively in product pages
│   │   │   ├── ProductHero.tsx
│   │   │   ├── FeatureList.tsx
│   │   │   ├── ArchitectureDiagram.tsx
│   │   │   ├── UseCaseScenario.tsx
│   │   │   └── APISnippet.tsx
│   │   └── seo/
│   │       ├── JsonLd.tsx        # Generic JSON-LD schema injector
│   │       └── OgImage.tsx       # OG image template (next/og)
│   ├── content/                  # MDX source files (blog, docs, case studies)
│   │   ├── blog/
│   │   ├── case-studies/
│   │   └── docs/
│   ├── lib/
│   │   ├── fonts.ts              # next/font configuration
│   │   ├── metadata.ts           # Shared metadata factory
│   │   ├── analytics.ts          # GA4 + PostHog event helpers
│   │   ├── mdx.ts                # MDX processing utilities
│   │   ├── schema.ts             # JSON-LD schema builders
│   │   └── utils.ts              # cn(), formatDate(), etc.
│   ├── hooks/
│   │   ├── useIntersection.ts    # Scroll-triggered animation trigger
│   │   ├── useReducedMotion.ts   # Respects prefers-reduced-motion
│   │   └── useMediaQuery.ts
│   ├── styles/
│   │   ├── globals.css           # Tailwind base + CSS custom properties
│   │   └── tokens.css            # Design tokens as CSS vars
│   └── types/
│       ├── blog.ts
│       ├── case-study.ts
│       └── product.ts
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── .env.example
└── package.json
```

---

## 4. Complete Page Hierarchy

```
/ (Home)
├── /products
│   ├── /sms
│   ├── /rcs
│   ├── /whatsapp
│   ├── /voice
│   ├── /email
│   ├── /push-notifications
│   ├── /in-app-chat
│   ├── /ai-agent
│   ├── /ai-copilot
│   ├── /smart-ivr
│   ├── /campaign-optimizer
│   ├── /omnichannel-inbox
│   ├── /campaign-manager
│   ├── /flow-builder
│   └── /analytics
├── /solutions
│   ├── /industries
│   │   ├── /fintech
│   │   ├── /healthtech
│   │   ├── /ecommerce
│   │   ├── /edtech
│   │   ├── /logistics
│   │   └── /travel
│   └── /use-cases
│       ├── /otp-authentication
│       ├── /customer-support
│       ├── /marketing-campaigns
│       ├── /notifications
│       └── /chatbots
├── /pricing
├── /integrations
├── /developers
│   ├── /quickstart
│   ├── /sdks
│   ├── /webhooks
│   └── /api-reference
├── /blog
│   ├── /[slug]
│   └── /category/[category]
├── /case-studies
│   └── /[slug]
├── /changelog
├── /about
├── /team
├── /careers
│   └── /[job-id]
├── /press
├── /partners
├── /contact
├── /demo
└── /legal
    ├── /privacy
    ├── /terms
    ├── /sla
    └── /cookies
```

**Total pages (launch):** ~70 indexed pages

---

## 5. Reusable Component Catalog

### UI Primitives
| Component | Description |
|---|---|
| `Button` | Variants: primary, secondary, ghost, destructive. Sizes: sm, md, lg. Loading state. |
| `Badge` | Variants: channel type, industry, status. Color-coded. |
| `Card` | Base container. Variants: default, elevated, bordered, glass. |
| `Input` / `Textarea` | Controlled + uncontrolled. Error state. |
| `Select` / `Combobox` | Accessible dropdown. |
| `Tabs` | Horizontal + vertical. Animated indicator. |
| `Accordion` | FAQ use-case. Animated expand/collapse. |
| `Modal` / `Drawer` | Focus trap. Escape to close. |
| `Tooltip` | Accessible hover/focus tooltip. |
| `CodeBlock` | Syntax highlighted. Language selector. Copy button. |
| `Avatar` | Image + fallback initials. Size variants. |
| `Separator` | Horizontal rule. |

### Layout Components
| Component | Description |
|---|---|
| `Section` | Full-width section wrapper. Padding presets (sm/md/lg/xl). |
| `Container` | Max-width centering (max-w-7xl). Responsive padding. |
| `Grid` | Responsive CSS Grid helper (2/3/4 col). |
| `Header` | Sticky, scroll-aware. Transparent → solid transition. |
| `MegaMenu` | Two-column dropdown: Products (with icons), Solutions. |
| `MobileNav` | Full-screen slide-in. Animated accordion submenus. |
| `Footer` | 4-column link grid, social icons, legal links, copyright. |
| `Breadcrumb` | Accessible. Auto-generated from route path. Schema.org markup. |

### Section Components (composable page blocks)
| Component | Props / Variants |
|---|---|
| `HeroSection` | headline, subheadline, ctaPrimary, ctaSecondary, visual (image/video/animation) |
| `TrustBar` | logos[], animated scroll or static grid |
| `ChannelShowcase` | channels[], animated icon grid with hover state |
| `AIHighlight` | Feature spotlight with animated demo preview |
| `StatsCounter` | stats[{value, label, prefix, suffix}], animated count-up |
| `FeatureGrid` | features[{icon, title, description}], 2–4 column |
| `CaseStudyCards` | studies[{logo, title, metric, industry}], filterable |
| `PricingTable` | plans[], monthly/annual toggle, CTA per plan |
| `PricingCalculator` | channel selector, volume slider, real-time cost output |
| `TestimonialSlider` | testimonials[], auto-play, keyboard nav |
| `CTABanner` | headline, subtext, ctaPrimary, ctaSecondary, background variant |
| `IntegrationGrid` | integrations[], searchable, category filter |
| `FAQAccordion` | faqs[{question, answer}], schema-ready |
| `TeamGrid` | members[{photo, name, title, linkedin}] |
| `BlogGrid` | posts[], filterable, pagination |
| `ComparisonTable` | rows[], columns[], checkmark/cross cells |

### Product-Specific Components
| Component | Description |
|---|---|
| `ProductHero` | Channel icon, headline, animated preview |
| `FeatureList` | Numbered or icon list with expand |
| `ArchitectureDiagram` | SVG flow diagram (static or animated) |
| `UseCaseScenario` | Step-by-step narrative with mockup |
| `APISnippet` | Multi-language code tabs (Node/Python/cURL) |

---

## 6. Animation Strategy

### Philosophy
- Animations must **serve meaning**, not distract.
- All animations respect `prefers-reduced-motion: reduce`.
- Default duration: 300–600ms. Easing: `easeOut` or spring.

### Animation Catalog

| Element | Animation | Trigger |
|---|---|---|
| Hero headline | Staggered word/line reveal (opacity + y) | Page mount |
| Hero visual | Parallax float + fade-in | Page mount |
| Stat counters | Count-up (0 → N) | Scroll into view |
| Channel icons | Stagger in from bottom | Scroll into view |
| Feature cards | Fade + slide in, staggered | Scroll into view |
| Mega menu | Fade + scale-from-top (origin top) | Hover/focus |
| Mobile nav | Slide in from right + backdrop fade | Toggle |
| Trust bar logos | Marquee scroll (infinite, pause on hover) | Auto |
| Code block | Typing animation (optional) | Scroll into view |
| CTA button | Subtle pulse on idle | Auto |
| Page transitions | Fade opacity | Route change |
| Accordion | Height + opacity expand | Click |
| Pricing toggle | Crossfade prices | Click |
| Tab indicator | Sliding underline | Click |
| Case study card | Lift (box-shadow + translateY) | Hover |
| Integration logos | Scale + grayscale → color | Hover |
| AI demo preview | Looping chat bubble sequence | Auto |

### Libraries & Techniques
- **Framer Motion** — primary animation library (declarative, layout animations)
- **CSS `@keyframes`** — marquee, simple pulses (no JS cost)
- **`IntersectionObserver`** via `useIntersection` hook — scroll triggers
- **`prefers-reduced-motion`** — all Framer Motion variants conditional on `useReducedMotion()`

---

## 7. SEO Architecture

### Technical SEO
- **App Router Metadata API** — `generateMetadata()` per route
- **Canonical URLs** — all pages; `rel="canonical"` enforced
- **OG + Twitter Cards** — per-page via `next/og` dynamic images
- **Sitemap** — `src/app/sitemap.ts` auto-generates all static + dynamic routes
- **Robots.txt** — `src/app/robots.ts` with `Disallow: /legal/` exception option
- **Structured Data (JSON-LD)**:
  - `Organization` — root layout
  - `WebSite` + `SearchAction` — root layout
  - `Product` — product pages
  - `FAQPage` — pricing, product pages
  - `BreadcrumbList` — all interior pages
  - `BlogPosting` — all blog posts
  - `Article` — case studies
  - `JobPosting` — careers

### On-Page SEO
- H1 per page (one only); H2/H3 logical hierarchy
- Title format: `{Page Topic} | Tekmorise — AI-Powered CPaaS`
- Meta description: 150–160 chars, includes primary keyword + brand
- Internal linking: product → solution → blog → case study cross-links
- Breadcrumbs on all pages below depth 1

### Content SEO
- 10 foundational pillar posts at launch targeting:
  - "whatsapp business api"
  - "cpaas platform"
  - "sms api india"
  - "ai ivr solution"
  - "otp verification api"
  - "omnichannel customer engagement"
  - "rcs messaging"
  - "voice broadcasting software"
  - "chatbot for customer support"
  - "enterprise communication platform"

### Performance → SEO
- LCP < 2.5s (directly affects Core Web Vitals ranking signal)
- No layout shift (CLS < 0.1) — skeleton loaders, explicit image dimensions
- Self-hosted fonts (no Google Fonts DNS lookup)

---

## 8. Performance Architecture

### Image Strategy
- All images: `next/image` with explicit `width`/`height`
- Format: WebP with AVIF fallback (Next.js handles automatically)
- Lazy load below fold; `priority` prop on LCP image only
- Logo SVGs inlined or sprite-sheeted

### Font Strategy
- Variable font (single file for all weights)
- `next/font/local` — zero CLS, self-hosted, preloaded
- Subset to Latin (reduce file size ~60%)

### Bundle Strategy
- Dynamic imports for heavy components: `CodeBlock`, `PricingCalculator`, `APISnippet`
- Route-level code splitting (automatic with App Router)
- Third-party scripts (GA4, chat widget) loaded with `next/script strategy="lazyOnload"`

### Caching Strategy
- Static pages: `Cache-Control: public, max-age=31536000, immutable` (Vercel default for SSG)
- ISR pages: `s-maxage=60, stale-while-revalidate=86400`
- API routes: `no-store` by default

### Performance Budget
| Metric | Target |
|---|---|
| JS bundle (initial) | < 150 KB gzipped |
| CSS bundle | < 20 KB gzipped |
| LCP image | < 200 KB |
| Total page weight (Home) | < 1 MB |
| Lighthouse Performance | ≥ 95 |

---

## 9. Design System Tokens

```
Colors:
  --brand-primary:     #[TBD — deep electric blue or violet]
  --brand-secondary:   #[TBD — accent gradient end]
  --brand-accent:      #[TBD — CTA orange or cyan]
  --neutral-900:       #0A0A0F   (near black — body text)
  --neutral-800:       #1A1A2E
  --neutral-100:       #F8F9FA   (light backgrounds)
  --surface-dark:      #0D0D1A   (dark section backgrounds)
  --surface-glass:     rgba(255,255,255,0.05)

Typography:
  --font-sans:         'Inter Variable' (headings + body)
  --font-mono:         'JetBrains Mono Variable' (code blocks)
  Scale: 12 / 14 / 16 / 18 / 20 / 24 / 30 / 36 / 48 / 60 / 72 / 96px

Spacing:
  4px base unit × 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80

Border radius:
  --radius-sm: 4px
  --radius-md: 8px
  --radius-lg: 12px
  --radius-xl: 16px
  --radius-2xl: 24px
  --radius-full: 9999px

Shadow:
  --shadow-sm, --shadow-md, --shadow-lg, --shadow-glow (brand color)

Z-index scale:
  base: 0, raised: 10, dropdown: 100, sticky: 200, modal: 300, toast: 400
```

---

## 10. Mega-Menu Structure

```
Products
├── Channels
│   ├── SMS & RCS
│   ├── WhatsApp Business
│   ├── Voice & IVR
│   ├── Email
│   ├── Push Notifications
│   └── In-App Chat
├── AI Products
│   ├── AI Conversational Agent
│   ├── AI Copilot
│   ├── Smart IVR
│   └── Campaign Optimizer
└── Platform
    ├── Omnichannel Inbox
    ├── Campaign Manager
    ├── Flow Builder
    └── Analytics

Solutions
├── By Industry
│   ├── FinTech
│   ├── HealthTech
│   ├── E-Commerce
│   ├── EdTech
│   ├── Logistics
│   └── Travel
└── By Use Case
    ├── OTP & Authentication
    ├── Customer Support
    ├── Marketing Campaigns
    ├── Notifications
    └── Chatbots

Developers
├── Documentation
├── API Reference
├── SDKs
└── Changelog

Pricing

Company
├── About
├── Team
├── Careers
├── Press
└── Partners
```

---

## 11. Third-Party Integrations

| Service | Purpose | Priority |
|---|---|---|
| HubSpot | CRM, demo form, lead capture | P0 |
| Calendly | Demo booking embed | P0 |
| Google Analytics 4 | Traffic analytics | P0 |
| Google Search Console | SEO monitoring | P0 |
| PostHog | Product analytics, session replay | P1 |
| Sentry | Frontend error tracking | P1 |
| Intercom / Freshchat | Live chat widget | P1 |
| CookieYes | Cookie consent banner | P0 |
| Vercel Speed Insights | Real-user CWV | P0 |
| Stoplight / Readme.io | API docs hosting | P1 |
| GitHub | SDK / sample app links | P0 |

---

## 12. Security Architecture

- HTTPS enforced (Vercel default)
- `Strict-Transport-Security` (HSTS) max-age 1 year
- `Content-Security-Policy` — allowlists for inline scripts (GA4, HubSpot, Intercom)
- `X-Frame-Options: DENY` — no embedding
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` — disable camera, microphone, geolocation
- All form inputs sanitized server-side; no raw HTML injection
- Dependency audit on every CI run (`npm audit`)
- Environment variables never exposed to client (prefix rule enforced by Next.js)

---

## 13. Branch & Deployment Strategy

```
main ──────────────────────────── Production (tekmorise.com)
  └── develop ─────────────────── Staging (staging.tekmorise.com)
        └── feature/xxx ─────────── Preview URLs (Vercel per-PR)
        └── hotfix/xxx
```

- All PRs require passing CI (lint, typecheck, build)
- Lighthouse CI check on every PR (fail if < 90)
- Semantic versioning for changelogs
- Protected `main` branch: require PR + 1 approval minimum
