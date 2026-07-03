# Tekmorise — Illustration & Visual Language System

**Document version:** 1.0
**Date:** 2026-07-02
**Status:** Approved — Single Source of Truth for all visual/illustration work
**Sprint:** 32.1 — Global Illustration & Visual Language System

This document defines **how Tekmorise illustrates**, independent of what any single page illustrates. It does not contain a single page-specific illustration. Every hero visual, section graphic, card icon, background pattern, and state illustration built from this point forward must be traceable to a rule in this document.

Companion documents: [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) (color/spacing/radius/shadow tokens, component rules) and [`ANIMATION_SYSTEM.md`](./ANIMATION_SYSTEM.md) (duration/easing scales, scroll reveal, hover system). This document is the visual-language layer that sits on top of both — it tells you *which* illustration to build and *how it should look*; the other two tell you the underlying tokens and motion mechanics it must obey.

---

## 0. Grounding — Why This Document Exists Now

Individual hero illustrations were already built ad hoc for the homepage, About, Contact, AI Solutions, and all 8 industry pages before this system was written down. Rather than invent a style from a blank page, this document **reverse-engineers and formalizes the pattern that already repeats correctly across those five implementations** — because five independent illustrations converging on the same structure (a central hub, orbiting satellite nodes, dashed connectors, floating stat widgets) is strong evidence that the pattern *is* the Tekmorise visual language, whether or not anyone had written it down yet.

Six product pages (`cloud-telephony`, `ai-solutions`, `website-development`, `workflow-automation`, `whatsapp-business-api`) currently render dashed-border placeholder boxes labeled "Visual placeholder — next sprint" or "Illustration — next sprint" in their `WhatIsSection` and `SolutionSection` slots. **This system exists to unblock those placeholders.** The next illustration sprint should read this document, then replace each placeholder with a composition built from the rules below — not invent a new style per page.

**One naming note for implementers:** `DESIGN_SYSTEM.md` §1 documents a `--brand-500 #5B4FE8` indigo/violet token palette and a dark-zone-primary philosophy. The illustrations actually shipped use Tailwind's default palette instead — `blue-600 (#2563EB)`, `indigo-600 (#4F46E5)`, `violet-600 (#7C3AED)`, and the `slate-*` neutral scale — on white/light backgrounds, not the custom `brand-*`/`neutral-*` tokens from `tokens.css`. This document codifies the palette **as actually shipped**, since that is what a new illustration must match to look consistent with the ~40 pages already live. Spacing, radius, shadow, duration, and easing tokens, by contrast, are followed faithfully in both docs and code — use those as documented.

---

## 1. Illustration Style

**Family name: "Ecosystem Diagram."** Every hero illustration built so far (Home, About, Contact, AI Solutions, all 8 industries) is a variation of one composition: a **central hub node** connected by **dashed lines** to **4–6 orbiting satellite cards**, each representing one product, channel, or actor in the story. This is the default illustration style for any new hero.

- **Medium:** Hand-built inline SVG (`viewBox`, no external image assets, no icon fonts). Zero raster images (`<img>`/`next/image`) exist anywhere in illustrations today — keep it that way. SVG scales losslessly, ships as part of the JS bundle with zero extra network requests, and can be animated with CSS keyframes scoped in a `<style>` tag inside the component.
- **Composition grammar:** one hub (the subject — "Tekmorise," "AI Core," "Support Team") in the visual center, 4–6 satellites arranged in a ring around it (top, upper-right, lower-right, bottom, lower-left, upper-left — an implicit clock face), connectors drawn hub-to-satellite only (never satellite-to-satellite — every story radiates from the platform, nothing routes around it).
- **Secondary style: "Floating Card Stack."** Used once, on the homepage hero, where five small white UI-mockup cards (chat, workflow, message stats, CRM, website) float at different depths with a light connecting-line lattice instead of a single hub. Reserve this variant for the homepage only, where the story is "everything Tekmorise does" rather than one product's ecosystem — using it elsewhere would dilute its meaning as *the* homepage signature.
- **Card-icon style ("Spot Icon"):** every feature/benefit/step/industry card across the entire site uses the same atomic unit — a single Lucide icon inside a small rounded, tinted square. This is not a full illustration; it is the site's icon-illustration hybrid and is documented separately in §9.
- **What we do not do:** no isometric buildings, no stock-illustration people/characters, no detailed device mockups (phones/laptops) beyond the abstract UI-mockup cards already established, no photography, no gradients-as-noise/grain textures, no hand-drawn/sketch style. If a new illustration needs a concept the Ecosystem Diagram or Spot Icon can't express, escalate it as a new pattern proposal rather than freelancing a one-off style.

---

## 2. Perspective

- **Flat, frontal, 2D.** No isometric projection, no vanishing-point perspective, no simulated 3D rotation of shapes. Depth is communicated entirely through **shadow, blur, layering (z-index/opacity), and scale** — never through perspective transforms on the artwork itself.
- Interactive **3D tilt-on-hover** (documented in `ANIMATION_SYSTEM.md` §9, "Tilt Card") is a motion effect applied to the *card container*, not a property of the illustration's drawn perspective. Keep the SVG content flat even when its container tilts.
- Satellite/floating cards sit at implied depths via **size + shadow + blur radius**, not foreshortening: closer cards are drawn larger with a crisper shadow (`feDropShadow stdDeviation 3–7`); the hub is the largest and glows (see §8); ambient background blobs are the "furthest" layer and are heavily blurred (`blur-3xl`, 60–120px).

---

## 3. Color Palette

Illustrations draw from four color roles. Never introduce a hex value that isn't one of these roles.

| Role | Value(s) | Where it appears |
|---|---|---|
| **Canvas** | `white` / `slate-50` | SVG/section background |
| **Ink (structure)** | `slate-900` (headlines/labels), `slate-500`/`slate-400` (sublabels), `slate-200`/`slate-100` (hairline borders) | Node card borders, text inside nodes, hairline dividers |
| **Brand gradient (default hub)** | `indigo-600 → violet-600` (`#4F46E5 → #7C3AED`), or the page's product-specific pair — see below | Hub node fill, primary CTA buttons, accent bars on node cards |
| **Industry/product accent (per-page override)** | One saturated pair per industry/product, e.g. Retail = `orange-500 → amber-500` (`#F97316 → #F59E0B`), WhatsApp = `#25D366`, Voice/Telephony = `amber-600`, CRM = `indigo-600`, AI = `violet-600` | Hub gradient + connector line tint on that page only |

**Connector line colors are not monochrome.** Each spoke takes on the color of the satellite it connects to (e.g., in the Retail illustration: WhatsApp spoke is WhatsApp green `#25D366`, CRM spoke is indigo `#6366F1`, Website spoke is sky blue `#0EA5E9`). This is what makes a 6-spoke diagram scannable in under 5 seconds — color alone tells you which line belongs to which node before you've read a single label.

**Background blob tint always matches the page's accent**, at very low opacity so it reads as ambience, not content:
```
bg-{accent}-50/60   or   bg-{accent}-50/70   (60–70% opacity of the lightest tint step)
```
Two blobs per hero, positioned diagonally opposite (`-top-40 right-0` and `-bottom-20 -left-20`), one in the primary accent, one in a secondary/complementary tint. Never more than two; never a third color.

**Icon container tint pairing** (used on every card, everywhere — see §9): `bg-{color}-50` background + `ring-1 ring-{color}-100` + `text-{color}-600` icon. This 50/100/600 triplet is the single most repeated color pattern in the codebase and must be used verbatim for any new card.

**Per-industry theme object is the enforcement mechanism.** `src/types/industry.ts`'s `IndustryTheme` type (and each `src/data/industries/*.ts` file's theme constant) hard-codes every themed class as a **literal string** (`'bg-orange-50'`, not a template-constructed class). This is required — Tailwind's JIT compiler only detects classes that appear as complete literal strings in source. Any new per-page/per-industry illustration variant must follow this same literal-class theme-object pattern, never `` `bg-${color}-50` `` string interpolation.

---

## 4. Gradient Usage

Gradients are reserved for **exactly three uses** — using one anywhere else dilutes what it signals:

1. **Hub nodes** (the subject of an Ecosystem Diagram) — `linearGradient`, 135°, brand or accent pair, plus a white-opacity "shine" overlay gradient (`stopOpacity 0.18 → 0`) layered on top for a subtle glossy highlight.
2. **Primary CTA buttons / gradient CTA sections** — `bg-gradient-to-r from-{accent}-600 to-{accent2}-600` (buttons) or `bg-gradient-to-br from-{accent}-600 via-{accent}-700 to-{accent2}-700` (full-bleed CTA sections). This is a UI-system rule shared with `DESIGN_SYSTEM.md` §8, not illustration-specific, but illustrations must not compete with it — never use the identical gradient on a decorative element sitting next to a CTA button.
3. **Small accent underline bars** on node/widget cards — a 3–4px-wide vertical bar on the left edge of a node card, solid brand color (not a gradient), signaling "this card belongs to the diagram" the way a colored spine identifies a book on a shelf.

**Never gradient:** body text, large background fills (use a flat tint + blur blob instead), icons (icons are always a single flat color), borders (borders are always flat `slate-100`/`slate-200` or a single accent tint).

---

## 5. Icon Style

- **Library:** Lucide React exclusively — no mixing in other icon sets, no custom hand-drawn icon glyphs. This matches `DESIGN_SYSTEM.md` §12.
- **Stroke width:** `1.25`–`1.75` inside illustrations and spot-icon cards (softer, lighter than the interface default of 1.5–2px used in nav/buttons) — illustration icons should feel slightly more delicate than UI chrome icons, since they're supporting a bigger composition rather than standing alone as a click target.
- **Color:** always a single flat `{color}-600` (never gradient, never multi-color, never the icon's "brand" color like WhatsApp green applied to a generic Lucide icon — brand colors are reserved for connector lines and hub gradients, not for recoloring a generic icon glyph).
- **Container:** every icon that appears in a card sits inside a rounded square/container, per §9 — a bare icon floating with no container is only acceptable *inside* an SVG illustration's node cards (where the container is the node card itself) or as a purely decorative `aria-hidden` micro-element (e.g., a badge dot).
- **Accessibility:** every illustrative icon is `aria-hidden="true"`. If the icon is the *only* content conveying meaning (e.g., an icon-only button), it gets `aria-label` on the interactive parent, never `alt` text on the icon itself (Lucide icons are inline SVGs, not `<img>`).

---

## 6. Line Thickness

A strict three-tier stroke system, used consistently across every illustration built so far:

| Tier | Stroke width | Use |
|---|---|---|
| **Connector lines** (hub-to-satellite spokes) | `1.5–1.8px` | Dashed (`stroke-dasharray: 5 8`), animated |
| **Node/card borders** | `1–1.5px` | Solid, low-opacity tint (e.g., `rgba(79,70,229,0.10)`) |
| **Accent bars / dividers** | `3–4px` (as a filled rect, not a stroked line) | Left-edge card spine, hairline section dividers |
| **Decorative rings** (rotating dashed ring around a hub) | `1.2–1.5px` | Dashed, very low opacity (`strokeOpacity 0.16–0.20`) |

Icon glyph strokes (§5) are a separate, thinner tier (1.25–1.75) since they're rendered at small sizes (16–24px) where a thick stroke would look clumsy. Never let a decorative illustration line get thicker than a node border — the hierarchy is: icon stroke < node border < connector line < accent bar.

---

## 7. Shadow Style

Two parallel shadow systems — CSS `box-shadow` for HTML elements (cards, buttons) and SVG `feDropShadow` filters for illustration nodes — tuned to look identical:

**SVG node shadow** (small cards inside a diagram):
```xml
<filter id="{name}-shadow" x="-10%" y="-10%" width="120%" height="130%">
  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
</filter>
```

**SVG hub shadow** (the central node — larger, tinted to the hub's own gradient color, not black):
```xml
<filter id="{name}-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
  <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="{hub-color}" floodOpacity="0.28" />
</filter>
```

**SVG floating-widget shadow** (corner stat cards, slightly softer than node shadow):
```xml
<filter id="{name}-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
  <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.10" />
</filter>
```

**Matching CSS card shadow** (for HTML cards sitting adjacent to or replacing SVG content): use the existing scale from `DESIGN_SYSTEM.md` §7 (`--shadow-sm`/`--shadow-md`) at rest and `--shadow-card-hover` on hover — do not invent new shadow values for illustration-adjacent HTML cards.

**Rule of thumb:** the hub always gets the most prominent, most tinted shadow (it's the visual anchor); satellite nodes get a light neutral shadow; floating corner widgets get the softest shadow of the three, since they're meant to feel like they're hovering slightly apart from the main composition.

---

## 8. Card Illustrations

Three recurring card types, used verbatim across pages:

1. **Diagram node card** (inside an SVG hub-and-spoke illustration): rounded rect (`rx 10–14`), white fill at 93–96% opacity, colored left-edge accent bar (§4.3), a small circular icon badge, a bold label line + a muted sublabel line. Size: roughly 110×44–160×54px depending on label length.
2. **Floating stat widget** (pinned to the four corners of a hero illustration): rounded rect (`rx 10–12`), white fill ~97% opacity, colored top hairline + left accent bar, a muted label ("Clients Served"), a large bold number (18–20px), and a colored trend/context line below it ("↑ Growing globally"). Always exactly one metric per widget — never combine two stats in one widget card.
3. **HTML spot-icon card** (feature/benefit/step/industry/product cards outside any SVG — the single most common card on the site): `rounded-2xl border border-slate-100 bg-white p-6/p-7`, a `mb-5/mb-6` icon container (`h-11/h-12 w-11/w-12 rounded-xl bg-{color}-50 ring-1 ring-{color}-100`), an `h3` title, a muted body paragraph. Hover: `-translate-y-1` to `-1.5`, border tints to the accent color, shadow deepens, icon container `scale-105`. This card is documented fully as a component pattern — new illustration work should never redesign it, only reuse it.

---

## 9. Background Patterns

Two patterns, used in specific contexts — never combine both in the same section:

**Gradient blob pair** (hero sections, light backgrounds):
```
Blob 1: absolute -top-40 right-0, h-[560–640px] w-[560–640px], rounded-full, bg-{accent}-50/60-70, blur-3xl
Blob 2: absolute -bottom-20/-32 -left-20/-24, h-[380–440px] w-[380–440px], rounded-full, bg-{accent2}-50/50-60, blur-3xl
```
Wrapping container: `pointer-events-none absolute inset-0` + `aria-hidden="true"`. Exactly two blobs, diagonally opposite corners, always `aria-hidden` and `pointer-events-none`.

**Dot grid** (behind ecosystem diagrams, and at low opacity behind gradient CTA sections):
```xml
<pattern id="{name}-dots" width="20-24" height="20-24" patternUnits="userSpaceOnUse">
  <circle cx="10-12" cy="10-12" r="0.7-1" fill="#e2e8f0 (light) or rgba(255,255,255,0.8) (on gradient)" />
</pattern>
```
On white backgrounds behind an illustration: full opacity dot fill at `#e2e8f0`/`#cbd5e1`. On a gradient CTA section: white dots at `opacity-[0.06]` — barely visible, just enough to add texture without competing with the headline.

Never introduce a third background pattern type (no noise textures, no diagonal stripes, no grid lines) without updating this document first.

---

## 10. Decorative Elements

Reusable micro-elements that dress a composition without being full illustrations:

- **Eyebrow badge:** pill (`rounded-full border border-{color}-100 bg-{color}-50 px-4 py-1.5`), a small dot or Lucide icon + uppercase tracked label. Appears above every hero H1 and every section H2.
- **"You're here" / active-state badge:** solid pill, `bg-{color}-500 text-white`, used exactly once per grid to mark the current page in a cross-navigation grid (e.g., the active industry in `IndustryRelated`).
- **"Coming Soon" badge:** `bg-slate-900/80 text-white`, backdrop-blur, top-right corner overlay on a card whose content doesn't exist yet. Pairs with the dashed-border placeholder pattern in §11.
- **Connector arrowheads:** small `<marker>` polylines at 55% stroke opacity, used only on directional flow diagrams (not on symmetric hub-and-spoke diagrams, where direction is implied by "spoke points outward from hub" and an arrowhead would be redundant).
- **Pulse/glow rings:** a low-opacity dashed circle around a hub, animated (see §12), signals "this node is active/alive" — reserve for the single most important node in a composition, never apply to more than one element per illustration.

---

## 11. Empty States

Every empty/not-yet-built state uses one shared visual pattern:

```
Container: rounded-2xl border-2 border-dashed border-slate-200/300, bg-white/slate-50
Icon: centered, h-12–16 w-12–16 container, bg-slate-100, icon text-slate-400
Message: text-sm/base text-slate-400/700, conversational tone ("No articles match your search", "Map integration coming soon")
Optional action: link or button addressing the empty state directly
```

This is the exact pattern already used for: the blog article featured-image placeholder, the contact page's map placeholder, category pages with zero articles, help center "no results," and every "next sprint" illustration slot currently sitting in the product pages. **When filling a "next sprint" placeholder with a real illustration, this dashed box is what gets replaced** — the replacement should be an Ecosystem Diagram (§1) or a spot-icon composition, sized to the same container dimensions the placeholder already occupies so no layout shift occurs.

Match `DESIGN_SYSTEM.md` §15 for the full empty-state component structure (headline + body + action) when the empty state is data-driven (e.g., search with no results) rather than a static "illustration not built yet" placeholder.

---

## 12. Success States

```
Icon: CheckCircle2, centered in a circular container — bg-green-50, ring-4 ring-green-50, icon text-green-500, h-16 w-16 outer / h-8 w-8 icon
Headline: h3, "Message Sent!" — short, human, present-tense confirmation
Body: 1 sentence, reassurance + next expectation ("Our team will review your message and get back to you within one business day.")
Action: a single low-emphasis text link to reset/continue ("Send another message")
```
No confetti, no full-screen takeover, no gradient — success is quiet and confirmed, not celebrated. This matches the Animation System's "motion is meaning" principle (§1 of `ANIMATION_SYSTEM.md`): a checkmark draw-in (`stroke-dashoffset`, `--ease-out-back`) is the only motion a success state needs.

---

## 13. Error States

Two contexts, two treatments — do not merge them:

**Inline field error** (form validation):
```
Border: border-red-300, focus:border-red-400, focus:ring-red-500/20
Message: AlertCircle icon (h-3.5 w-3.5) + text-red-600, text-xs font-medium, role="alert"
Placement: directly below the field, never a toast/modal for field-level errors
```

**Page-level error** (`error.tsx`, `not-found.tsx`): same visual grammar as an empty state (§11) — icon in a tinted container, headline, one sentence of explanation, one primary recovery action (never leave a dead end). Use `error-500`/`red` tinting for `error.tsx`, neutral `slate` tinting for `not-found.tsx` (a 404 is not a failure, just a missing address — don't alarm the user with red for it).

---

## 14. Hero Illustration Principles

Every hero illustration — current and future — must satisfy all five:

1. **Tell a business story, not a feature list.** The hub is never a generic "product" — it's the actor at the center of the story ("Tekmorise," "AI Core," "Support Team," a themed industry hub). Satellites are the concrete things that actor touches (WhatsApp, CRM, Voice, a customer). If a satellite can't be explained in 3–4 words plus one icon, it's too abstract for this format — simplify or cut it.
2. **Show automation and communication happening, not sitting still.** Every shipped hero has at least one of: a marching-ants connector (data flowing), a traveling pulse dot (a message in transit), or a live-updating widget number. A perfectly static diagram fails this principle even if the artwork is otherwise correct — motion is what signals "platform," not "poster."
3. **Readable in 5 seconds.** Hard cap: 1 hub + 4–6 satellites + up to 3 corner stat widgets. Label text at two tiers only (bold ~10–11px title, muted ~8.5–9.5px sublabel) — no illustration should require the viewer to read a paragraph to understand what it depicts. If you can't summarize the whole diagram in one sentence (see the `aria-label` requirement below), it's too complex.
4. **Avoid unnecessary complexity.** No more than 6 satellite nodes, no more than 3 floating widgets, no more than 2 background blobs, no more than one pulsing/glowing element. When a new page's story genuinely needs more than 6 things shown, group them (e.g., "Messaging + Voice" as one satellite) rather than adding a 7th node.
5. **Follow the same visual language.** Palette (§3), gradients (§4), shadows (§7), line weights (§6), and motion (§17) must match this document exactly. A new hero should be recognizably "a Tekmorise diagram" even with the logo cropped out.

**Accessibility requirement (non-negotiable, already the pattern in every shipped hero):** wrap the entire decorative SVG in a `<figure role="img" aria-label="...">` with a plain-English one-sentence description of the whole diagram (e.g., *"AI ecosystem diagram: AI Core at center connected to AI Chatbot, AI Voice Agent, Analytics, CRM, WhatsApp Automation, and Workflow Automation modules"*), and mark every element inside the SVG itself `aria-hidden="true"`. The `aria-label` is the illustration's real alt text — screen reader users get the "5-second summary" as one sentence instead of parsing dozens of hidden nodes.

---

## 15. Section Illustration Principles

| Section type | Illustration approach |
|---|---|
| **Features** | Spot-icon cards only (§9.3) — a grid of 3–6 cards, one icon each. Never a full Ecosystem Diagram for a feature grid; that composition is reserved for hero moments. |
| **Process / How It Works** | Numbered step cards in a horizontal (desktop) / vertical (mobile) timeline, connected by a single straight hairline (not dashed — process is sequential/linear, not radial like a hub-and-spoke, so the connector style must visually differ). Step bubble: solid gradient/brand circle, white bold number, `ring-4 ring-white` (or the section's own background color) so it "punches through" the connector line. `sr-only` "Step N:" prefix precedes the visible title for screen readers. |
| **Benefits / Why Choose** | Spot-icon cards (§9.3), same as Features — these two section types are visually identical by design; the difference is copy, not illustration. |
| **CTA** | No illustration inside the CTA card itself beyond the dot-grid background (§10) and the two soft white decorative circles (`bg-white/10`, top-right + bottom-left, same diagonal-pair rule as hero blobs). The CTA's job is the headline and button, not a competing visual. |
| **Empty States** | Per §11 — dashed container, single centered icon, no illustration composition. |

A new "What Is X" split-layout section (the pattern already sitting behind 5 "next sprint" placeholders) should use a **simplified single-concept Ecosystem Diagram** — one hub, 3–4 satellites max, no corner widgets — since it's illustrating one product's internal concept rather than the whole-page hero story, and needs to fit a narrower half-width column.

---

## 16. Animation Principles

All illustration motion inherits its duration/easing vocabulary from `ANIMATION_SYSTEM.md` — this section states which of those primitives apply specifically to illustrations, not a competing set of values.

**Hover animations**
- Card lift: `translateY(-4px to -6px)`, shadow deepens, border tints to accent — `200ms`, `ease-out-smooth`. (Matches `ANIMATION_SYSTEM.md` §5.)
- Icon container inside a hovered card: `scale-105`, same duration.
- Illustration nodes themselves are **not** interactive/hoverable — only their HTML card counterparts are. Don't wire hover states onto SVG diagram nodes; they're decorative, not clickable.

**Floating elements**
- Each satellite/widget gets its own `translateY(0 → -6px to -8px → 0)` loop, `ease-in-out`, `3.8–4.8s` period, with a **per-element phase offset** (`0s, 0.4s, 0.8s, 1.2s...` staggered by roughly 0.4–0.6s per element) so the whole composition never moves in unison — synchronized floating reads as robotic; staggered floating reads as organic.
- Hub float (if the hub floats): slightly slower and shorter travel than satellites (`5s period`, `-4px` amplitude) — the hub should feel anchored/heavier than what orbits it.

**Micro interactions**
- Marching-ants connector: `stroke-dasharray: 5 8`, `stroke-dashoffset` animated to `-13 to -22`, linear, `1.4–2s` loop.
- Traveling pulse dot: a small filled circle animated along an explicit `offset-path` matching the connector's curve, `cubic-bezier(0.4,0,0.6,1)`, `~2.8s` loop, opacity ramps in/out at the path's start/end (`0% → 12% opacity in, 82–100% opacity out`) so it doesn't pop in/out abruptly; stagger each spoke's pulse by `~0.47s × spoke index`.
- Hub glow pulse: `opacity 0.16–0.25 ↔ 0.44–0.55`, `ease-in-out`, `2.8–3.5s` loop.
- Rotating dashed ring around a hub: `rotate(360deg)`, linear, `16–32s` loop (slow enough to read as ambient, never as a spinner).

**Scroll reveal**
- Illustrations follow the same `RevealSection` wrapper and variant as their parent section (`ANIMATION_SYSTEM.md` §4) — fade + `y:+24px`, `600ms`, `ease-out-smooth`, triggered once at 15% visibility. Hero illustrations are the one exception already established: they render immediately (no scroll-reveal delay) since they're always above the fold.

**Loading animations**
- Illustrations never have their own loading/skeleton state — they render immediately with the page shell (they're inline SVG/CSS, not fetched assets). Only data-driven content near an illustration (e.g., a live stat) uses the skeleton/shimmer pattern from `DESIGN_SYSTEM.md` §16.

**Keep it subtle, professional — the ceiling, not the floor:**
- Maximum **one** glow/pulse element per illustration.
- Maximum **3** simultaneous ambient animation "voices" per hero (e.g., float + marching-ants + one pulse dot set counts as 3, not each individual node counting separately) — matches the `ANIMATION_SYSTEM.md` §15 hero animation budget of 4 total.
- Every illustration animation must degrade under `prefers-reduced-motion: reduce` to fully static (see the `@media` block pattern already present in every shipped illustration file) — this is not optional, it is the same rule as `ANIMATION_SYSTEM.md` §16 applied to SVG/CSS keyframes instead of Framer Motion variants.
- If an animation doesn't communicate "this platform is alive and working," cut it — restraint is the house style (`ANIMATION_SYSTEM.md` §1, principle 2).

---

## 17. Illustration Construction Checklist

Use this when building any new illustration from this system:

1. **Pick the composition:** Ecosystem Diagram (default, §1) or Floating Card Stack (homepage-only) or Spot Icon (cards).
2. **Pick the hub/subject and 4–6 satellites** that each pass the "3–4 words + one icon" test (§14.1).
3. **Assign colors:** brand gradient or the page's accent pair for the hub; per-satellite connector tint matching each satellite's own icon color (§3).
4. **Draw at the established scale:** `viewBox 0 0 540–560 480–530`, node cards ~110×44–160×54px, hub ~100–116px diameter.
5. **Apply the three-tier shadow filters** (§7) — node, hub, widget.
6. **Add motion:** float (staggered), one glow pulse (hub only), marching-ants connectors, optional traveling pulse dots — scoped in a component-local `<style>` block, each keyframe name prefixed with a short page code (e.g., `retail-`, `wf-`, `ai-`) to avoid collisions since these are global `<style>` tags, not CSS Modules.
7. **Wrap in `<figure role="img" aria-label="one-sentence summary">`,** mark every internal element `aria-hidden="true"`.
8. **Add the `@media (prefers-reduced-motion: reduce)` block** disabling every animation class defined in step 6.
9. **Size to fit the placeholder it's replacing** (if applicable) so no layout shift occurs — check the dashed-box container's `min-h-[...]` value in the page you're editing.
10. **Verify against §14's five hero principles** (or §15's section-type row) before calling it done.
