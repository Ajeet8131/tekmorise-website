# Tekmorise Website — Project Roadmap

**Document version:** 1.0  
**Date:** 2026-06-27  
**Status:** Awaiting stakeholder approval

---

## Overview

| Phase | Name | Duration | Goal |
|---|---|---|---|
| 0 | Foundation & Architecture | Week 1 | Repo, CI/CD, design system scaffolding |
| 1 | Core Marketing Site | Weeks 2–5 | Home, Nav, About, Contact, basic SEO |
| 2 | Product & Solutions Depth | Weeks 6–9 | All product pages, solutions pages, pricing |
| 3 | Developer Hub & Blog | Weeks 10–12 | Docs hub, blog, case studies |
| 4 | Performance, SEO & Launch | Weeks 13–14 | Lighthouse ≥ 95, sitemap, analytics, go-live |
| 5 | Post-Launch Iteration | Ongoing | A/B tests, content expansion, i18n |

---

## Phase 0 — Foundation & Architecture

**Duration:** Week 1  
**Goal:** Zero rework after this phase. Every subsequent engineer works inside a defined system.

### Milestones

| ID | Milestone | Deliverable |
|---|---|---|
| M0.1 | Repository initialized | Git repo, .gitignore, branch strategy defined |
| M0.2 | Tech stack locked | Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion |
| M0.3 | CI/CD pipeline live | GitHub Actions → Vercel (preview + prod) |
| M0.4 | Design tokens defined | Color palette, typography scale, spacing, shadows in CSS vars |
| M0.5 | Folder structure created | Per architecture document |
| M0.6 | Base component library | Button, Input, Badge, Card, Section, Container scaffolded |
| M0.7 | SEO infrastructure | next-seo or Metadata API wired, OG image template ready |
| M0.8 | Analytics wired | GA4 + PostHog initialized (no PII until cookie consent) |
| M0.9 | Cookie consent | CookieYes or Cookiebot script integrated |
| M0.10 | Planning docs approved | All .ai/ documents signed off |

### Risks
- Design tokens not finalized before dev starts → use a provisional palette; refactor in M1
- CI/CD environment variables (API keys) not available → use dummy env vars, document required secrets

---

## Phase 1 — Core Marketing Site

**Duration:** Weeks 2–5  
**Goal:** A fully shippable marketing site that communicates Tekmorise's value proposition and captures leads.

### Milestones

| ID | Milestone | Deliverable |
|---|---|---|
| M1.1 | Global layout | Header (mega-menu), Footer, mobile nav |
| M1.2 | Home page | Hero, trust bar, channel cards, AI highlight, stats, CTA sections |
| M1.3 | About Us | Mission, team, values |
| M1.4 | Contact / Demo | Demo booking form wired to HubSpot / Calendly |
| M1.5 | Legal pages | Privacy, ToS, Cookie Policy, SLA |
| M1.6 | 404 & 500 pages | Branded error pages |
| M1.7 | Responsive QA | All pages tested on 375px → 1920px |
| M1.8 | Basic SEO | Title, meta description, canonical, OG per page |

### Acceptance Criteria
- All pages render without JS (SSG/SSR)
- Lighthouse ≥ 85 on Home page
- Demo form submits successfully to CRM
- Mobile nav fully functional

---

## Phase 2 — Product & Solutions Depth

**Duration:** Weeks 6–9  
**Goal:** Every product and solution has a dedicated, SEO-optimized deep-dive page.

### Milestones

| ID | Milestone | Deliverable |
|---|---|---|
| M2.1 | Channel product pages | SMS, WhatsApp, Voice, Email, Push, In-App Chat (6 pages) |
| M2.2 | AI product pages | AI Agent, AI Copilot, Smart IVR, Campaign Optimizer (4 pages) |
| M2.3 | Platform pages | Inbox, Campaign Manager, Flow Builder, Analytics (4 pages) |
| M2.4 | Industry solutions | FinTech, HealthTech, E-Commerce, EdTech, Logistics, Travel (6 pages) |
| M2.5 | Use-case solutions | OTP/Auth, Customer Support, Marketing, Notifications, Chatbots (5 pages) |
| M2.6 | Pricing page | Tier cards, calculator (if data ready), FAQs |
| M2.7 | Integrations page | Partner ecosystem grid |
| M2.8 | Code snippet components | Syntax-highlighted snippets in product pages |

### Acceptance Criteria
- Each page has unique title, meta, structured data (FAQ schema where applicable)
- All pages pass WCAG 2.1 AA color contrast
- Lighthouse ≥ 90 on all phase-2 pages

---

## Phase 3 — Developer Hub & Content

**Duration:** Weeks 10–12  
**Goal:** Attract and convert developers; build SEO content moat.

### Milestones

| ID | Milestone | Deliverable |
|---|---|---|
| M3.1 | Developer Hub landing | Overview, quickstart, SDK links, API key CTA |
| M3.2 | Documentation structure | Getting started, Authentication, Webhooks, Rate Limits |
| M3.3 | API Reference | Embedded Stoplight / Readme.io or OpenAPI viewer |
| M3.4 | Blog system | MDX-powered blog, categories, tags, author pages |
| M3.5 | Blog content (launch set) | 10 foundation articles covering key CPaaS keywords |
| M3.6 | Case studies | 2–3 customer case studies with metrics |
| M3.7 | Changelog page | Version history of platform updates |
| M3.8 | Partners page | Partner tiers, application form |

### Acceptance Criteria
- Blog RSS feed generated
- Sitemap includes all blog + case study URLs
- All blog images optimized (WebP)
- Developer quickstart code runs without error (tested)

---

## Phase 4 — Performance, SEO & Launch

**Duration:** Weeks 13–14  
**Goal:** Production-ready. Lighthouse ≥ 95. SEO infrastructure complete. Zero blocking bugs.

### Milestones

| ID | Milestone | Deliverable |
|---|---|---|
| M4.1 | Performance audit | All pages Lighthouse ≥ 95 (Perf, A11y, BP, SEO) |
| M4.2 | Core Web Vitals | LCP < 2.5s, CLS < 0.1, FID < 100ms verified in field |
| M4.3 | SEO final | Schema markup (Organization, Product, FAQPage, BreadcrumbList), hreflang ready |
| M4.4 | Sitemap + robots.txt | Auto-generated, submitted to Google Search Console |
| M4.5 | Security headers | CSP, HSTS, X-Frame-Options, Referrer-Policy configured |
| M4.6 | Accessibility audit | Axe / Wave full audit; zero critical violations |
| M4.7 | Cross-browser QA | Chrome, Firefox, Safari, Edge; iOS Safari, Android Chrome |
| M4.8 | Redirect map | All legacy URLs 301'd if migrating from old site |
| M4.9 | Soft launch | Staging domain with stakeholder sign-off |
| M4.10 | Production go-live | DNS cutover, monitoring alerts active |

---

## Phase 5 — Post-Launch Iteration (Ongoing)

**Cadence:** Bi-weekly sprints

| Initiative | Description |
|---|---|
| A/B Testing | Hero headline, CTA copy, pricing layout |
| Content Expansion | 4 blog posts/month; new case studies quarterly |
| Internationalization | Hindi, Arabic, Indonesian locale content |
| Conversion Optimization | Heatmaps (Hotjar), funnel analysis, form optimization |
| New Product Pages | As Tekmorise launches new products |
| Performance Monitoring | Monthly Lighthouse checks; CrUX data review |

---

## Dependencies & Critical Path

```
Design tokens → Component library → All page builds
Content (copy/assets) → Page builds → SEO audit → Launch
CRM integration → Demo form → Lead capture
Legal review → Legal pages → Launch
API docs (external tool) → Developer Hub → M3 complete
```

---

## Definition of Done (per page)

- [ ] Renders correctly on 375px, 768px, 1280px, 1920px
- [ ] Lighthouse score ≥ 95 (target) / 90 (minimum)
- [ ] Unique `<title>` and `<meta name="description">`
- [ ] OG image assigned
- [ ] Structured data validated (schema.org)
- [ ] All images have `alt` text
- [ ] All interactive elements keyboard-accessible
- [ ] No console errors
- [ ] Reviewed and approved by product owner
