# Tekmorise — Animation System

**Document version:** 1.0  
**Date:** 2026-06-27  
**Status:** Approved — Single Source of Truth

---

## 1. Motion Philosophy

Animation at Tekmorise is **purposeful, precise, and restrained**.

Every motion either:
- **Communicates state** (loading, success, error, hover)
- **Guides attention** (what to look at next)
- **Provides feedback** (confirming an action occurred)
- **Establishes hierarchy** (entrance stagger reveals importance)

Motion that does none of these is deleted.

### Five Principles

**1. Motion is meaning.**  
Animation is not decoration. Every moving element tells the user something. If you cannot state what that animation communicates, remove it.

**2. Restraint is sophistication.**  
The most premium products move the least. Stripe, Linear, and Vercel are not animation-heavy — they are precise. A single well-timed micro-interaction outweighs a page full of bouncing elements.

**3. Speed signals character.**  
Fast, snappy transitions (150–250ms) feel responsive and technical. Slow, cinematic transitions (600–900ms) feel premium and editorial. Tekmorise uses fast interactions for UI feedback and cinematic motion for hero storytelling only.

**4. Continuity creates trust.**  
Motion must feel physically believable. Elements that appear from off-screen enter from a logical direction. Elements that expand do so from their origin point. Nothing appears from nowhere.

**5. Motion must never block.**  
No animation should delay a user's ability to interact. Content must be readable at rest. Animations enhance; they never gatekeep.

---

## 2. Duration Scale

All durations are multiples of 50ms. Do not use values outside this scale.

```css
--duration-instant:   0ms      /* State changes with no perceptible animation */
--duration-75:        75ms     /* Micro: color changes, opacity flickers */
--duration-150:       150ms    /* Fast: hover colors, focus rings, inline toggles */
--duration-200:       200ms    /* Default UI: button press, checkbox, radio */
--duration-250:       250ms    /* Slightly deliberate: tooltip in, dropdown in */
--duration-300:       300ms    /* Medium: tab indicator, card hover lift */
--duration-400:       400ms    /* Deliberate: accordion expand, modal in */
--duration-500:       500ms    /* Slow-medium: page element entrance */
--duration-600:       600ms    /* Slow: hero text reveal, section entrance */
--duration-800:       800ms    /* Cinematic: major hero visual animation */
--duration-1000:      1000ms   /* Full cinematic: complex hero sequences */
--duration-1500:      1500ms   /* Looping ambient: background blobs, particles */
```

### Usage Mapping

| Animation Type | Duration | Rationale |
|---|---|---|
| Focus ring appearance | 75ms | Must feel instant to keyboard users |
| Button color on hover | 150ms | Snappy, responsive |
| Button scale on press | 100ms in / 150ms out | Press fast, release deliberate |
| Tooltip appear | 200ms | Slightly deliberate, not jarring |
| Dropdown open | 200ms | Fast but visible |
| Dropdown close | 150ms | Closes faster than it opens |
| Card hover lift | 200ms | Responsive, physical |
| Modal appear | 300ms | Must feel considered |
| Modal dismiss | 200ms | Closes faster than it opens |
| Accordion expand | 350ms | Layout animation needs time |
| Tab indicator slide | 250ms | Smooth but quick |
| Page section entrance | 500–600ms | Cinematic, editorial |
| Hero headline reveal | 600–800ms | Premium, intentional |
| Number counter | 1200–2000ms | Long enough to feel like achievement |
| Background ambient | 4000–8000ms | Slow drift; never distracting |

---

## 3. Easing Scale

Custom easing curves define Tekmorise's motion personality. We do not use `ease`, `linear`, or `ease-in-out` from CSS defaults.

```css
/* Primary easings */
--ease-out-smooth:    cubic-bezier(0.16, 1, 0.3, 1);       /* Most common: natural deceleration */
--ease-out-expo:      cubic-bezier(0.19, 1, 0.22, 1);      /* Fast exit, long tail; hero reveals */
--ease-out-back:      cubic-bezier(0.34, 1.56, 0.64, 1);   /* Slight overshoot; playful confirm */
--ease-in-expo:       cubic-bezier(0.95, 0.05, 0.795, 0.035); /* Aggressive exit; dismissals */
--ease-in-out-smooth: cubic-bezier(0.45, 0, 0.55, 1);      /* Balanced; looping animations */
--ease-spring:        spring(1, 80, 10, 0);                 /* Framer Motion spring; physical */

/* Specialized */
--ease-bounce:        cubic-bezier(0.34, 1.56, 0.64, 1);   /* Success states, checkmarks */
--ease-sharp:         cubic-bezier(0.12, 0, 0.39, 0);      /* Elements that need to feel crisp */
```

### Easing Selection Guide

| Use Case | Easing |
|---|---|
| Element entering (opacity + translateY) | `--ease-out-smooth` |
| Hero headline word reveal | `--ease-out-expo` |
| Card lifting on hover | `--ease-out-smooth` |
| Modal/drawer entering | `--ease-out-smooth` |
| Element dismissing (exit) | `--ease-in-expo` |
| Success checkmark draw | `--ease-out-back` |
| Tab indicator sliding | `--ease-out-smooth` |
| Background blob drifting | `--ease-in-out-smooth` |
| Button press (scale down) | `--ease-sharp` |
| Button release (scale up) | `--ease-out-back` |
| Accordion height expand | `--ease-out-smooth` |
| Spring-based drag/sort | `--ease-spring` |

---

## 4. Scroll Reveal System

### Philosophy
Scroll reveals communicate that content is organized and worth discovering. They are triggered once — never on every scroll direction change. Elements do not hide themselves when scrolled past.

### Base Scroll Reveal Variant

All scroll reveals use a single standardized variant system via Framer Motion:

```
HIDDEN STATE:
  opacity: 0
  y: +24px (element below its resting position)

VISIBLE STATE:
  opacity: 1
  y: 0

DURATION: 600ms
EASING: --ease-out-smooth
TRIGGER: IntersectionObserver, threshold: 0.15 (15% visible)
```

### Stagger System

When multiple elements enter together, they stagger to create visual rhythm.

| Context | Stagger Delay | Notes |
|---|---|---|
| Feature grid (3 cards) | 80ms between each | Cards feel related, not simultaneous |
| Channel icon grid | 60ms between each | Faster; icons are lighter elements |
| Hero headline words | 40ms between words | Tight rhythm, feels like reading |
| Team grid | 100ms between members | Generous; faces deserve attention |
| Integration logos | 30ms between each | Quick; many items, keep it moving |
| Stat counters | 120ms between each | Let each number breathe |

### Reveal Direction by Section Type

| Section Type | Direction | Reasoning |
|---|---|---|
| Standard content sections | Bottom → up (y: +24px) | Universal reading direction |
| Side-by-side splits (left side) | Right → center (x: -32px) | Enters from its natural side |
| Side-by-side splits (right side) | Left → center (x: +32px) | Enters from its natural side |
| Full-width hero visual | Scale 0.95 → 1.0 + fade | Expands into view, not slides |
| Floating UI mockups | Bottom → up + slight rotation (2°) | Premium, dimensional feel |
| Stats row | Bottom → up, large stagger | Each stat draws attention |

### What Does NOT Use Scroll Reveal
- Navigation header
- Footer
- Legal pages (pure content; no motion distraction)
- Error pages
- Form confirmation pages
- Any element the user might need immediately (skip links, critical notices)

---

## 5. Hover System

Hover states are the primary micro-interaction surface. They must be fast, consistent, and physically believable.

### Universal Hover Properties

```
TRANSITION: all 200ms --ease-out-smooth
```

Every hoverable element changes at least one of: color, background, shadow, or transform.

### Hover Specifications by Component

**Button — Primary (gradient)**
```
DEFAULT: background: gradient-brand; shadow: none; scale: 1.0
HOVER:   background: gradient-brand-hover; shadow: glow-brand-sm; scale: 1.02
ACTIVE:  background: gradient-brand; scale: 0.98; transition: 100ms
```

**Button — Secondary (outline)**
```
DEFAULT: background: transparent; border: brand-500; color: brand-500
HOVER:   background: brand-500 at 8% opacity; border: brand-400; color: brand-400
ACTIVE:  background: brand-500 at 15% opacity; scale: 0.98
```

**Card (interactive)**
```
DEFAULT: transform: translateY(0); shadow: shadow-sm; border: neutral-700
HOVER:   transform: translateY(-4px); shadow: shadow-card-hover; border: brand-500 at 30%
ACTIVE:  transform: translateY(-2px)
```

**Navigation link**
```
DEFAULT: color: neutral-300; no underline
HOVER:   color: neutral-50; underline offset 3px, opacity 0→1 (150ms)
ACTIVE:  color: brand-400
```

**Channel icon card**
```
DEFAULT: grayscale(0.3); scale: 1.0; background: neutral-850
HOVER:   grayscale(0); scale: 1.05; background: channel-color at 10% opacity; glow channel-color
```

**Integration logo**
```
DEFAULT: grayscale(1); opacity: 0.6
HOVER:   grayscale(0); opacity: 1.0; scale: 1.05
```

**Blog card image**
```
DEFAULT: scale: 1.0; brightness: 1.0
HOVER:   scale: 1.04; brightness: 1.05 (via parent overflow: hidden)
```

**CTA secondary link**
```
DEFAULT: color: brand-400; underline: none
HOVER:   underline: solid; underline-offset: 3px; translateX: +4px (arrow moves right)
```

---

## 6. Hero Animation System

The homepage hero is Tekmorise's defining motion moment. It must feel premium without being showy.

### Hero Entrance Sequence (Homepage)

All timings relative to page load. Framer Motion `AnimatePresence` with `initial` mode.

```
T+0ms    → Badge ("AI-Powered CPaaS") fades in from top (y: -8px, opacity 0→1, 400ms, ease-out-smooth)
T+150ms  → Headline word 1 enters (y: +20px, opacity 0→1, 600ms, ease-out-expo)
T+190ms  → Headline word 2 enters (stagger +40ms each word)
T+230ms  → Headline word 3 enters
  ...    → (continue stagger for each word)
T+last-word+200ms → Subheadline paragraph fades + slides (y: +16px, opacity 0→1, 500ms)
T+last+300ms      → CTA buttons enter (y: +12px, stagger 80ms, 400ms each)
T+last+500ms      → Trust indicators (logo row) fade in (opacity 0→1, 300ms)
T+last+600ms      → Hero visual enters (scale 0.96→1, opacity 0→1, 800ms, ease-out-expo)
```

### Hero Visual Animation (Product Preview Mockup)

The hero visual (product UI mockup) has an ongoing ambient animation after entrance:

- **Float:** `translateY(0px → -8px → 0px)` — 4s sinusoidal loop, ease-in-out-smooth.
- **Subtle tilt:** `rotateX(2deg → 3deg → 2deg)` on mouse proximity (see Mouse Interactions section).
- **Glow pulse:** Brand glow shadow, opacity `0.35 → 0.55 → 0.35`, 3s loop.

### Inner UI Elements (within mockup)

The chat messages / data rows within the UI mockup animate to simulate live product activity:

- New chat bubble appears every 2.5s: `opacity 0→1 + y +8px→0`, 300ms.
- "Delivered" status badge updates: 300ms fade.
- Chart bar heights animate up: 600ms, stagger 100ms per bar.
- "Messages delivered" counter ticks up every 3s.

All inner UI animations loop. When `prefers-reduced-motion: reduce`, the mockup is a static screenshot.

---

## 7. Dashboard & Product UI Animations

Used in product preview sections embedded in marketing pages.

### Data Table Row Entrance
New rows insert from the top with push-down animation: existing rows `translateY(+rowHeight)` as new row fades in from `opacity 0, scaleY 0.8 → 1`. Duration: 250ms. Stagger: 30ms.

### Chart Animations
- **Bar chart:** Bars grow from baseline (height 0→100%), `ease-out-expo`, 600ms, stagger 80ms per bar.
- **Line chart:** SVG path `stroke-dashoffset` draw animation, 1200ms, `ease-in-out-smooth`.
- **Donut chart:** `stroke-dashoffset` from full circle to data value, 800ms, `ease-out-expo`.
- **Sparkline:** Path draw, 600ms, `ease-out-smooth`. Fills in left to right.

### Status Badge Transitions
When a status changes (e.g., Queued → Delivered):
- Old badge: `opacity 1→0, scale 1→0.85`, 150ms.
- New badge: `opacity 0→1, scale 0.85→1`, 200ms, 150ms delay.

---

## 8. Number Counter Animations

Used in the "Stats" section of the homepage and product pages.

### Counter Specification

```
START VALUE: 0 (or a nearby round number for large values)
END VALUE:   Target metric
DURATION:    1800ms (configurable)
EASING:      Custom ease-out: t → 1 - (1-t)^3 (cubic ease-out)
TRIGGER:     IntersectionObserver — starts when counter enters viewport
RUNS ONCE:   Yes — does not restart on re-entry
```

### Counter Formatting During Animation
- Integer values: count up without decimal.
- Decimal values: show 1 decimal place only in final 20% of animation.
- Suffix ("%", "+", "B", "M") appears from the start.
- Prefix ("$", "~") appears from the start.
- Separator commas: added once value crosses 1,000.

### Counter Appearance Entrance
Before counting begins, the number zero and the suffix appear via scroll reveal (y+16px, opacity 0→1, 400ms). Then the count begins 200ms after entrance.

---

## 9. Card Interactions (Detailed)

### Tilt Card (AI / Feature highlight cards)

Premium cards use a subtle 3D tilt on mouse move. Only on desktop (no touch equivalent).

```
TILT RANGE:    ±6 degrees on X axis, ±4 degrees on Y axis
EASING:        spring(stiffness: 300, damping: 30)
PERSPECTIVE:   1200px (applied to parent container)
GLOW FOLLOW:   A radial gradient overlay follows cursor within the card
               (from rgba(91,79,232,0) to rgba(91,79,232,0.15))
EXIT:          Returns to 0,0 on mouseleave, 400ms ease-out-smooth
```

### Flip Card (Not used on product pages; optional for pricing features)
Not recommended for primary surfaces. Reserved for interactive comparison cards only.

### Stack Card (Case studies)
Multiple cards stacked with slight y-offset and scale:
- Card 1 (top): z-index 3, scale 1.0, y 0
- Card 2 (middle): z-index 2, scale 0.97, y +12px
- Card 3 (bottom): z-index 1, scale 0.94, y +24px

On hover of the stack: cards fan out with stagger `translateY(-8px, -16px, -24px)`, each with 80ms delay.

---

## 10. Mouse / Cursor Interactions

### Magnetic Button Effect (Primary CTAs only)

On desktop, primary CTA buttons have a magnetic attraction to the cursor when within 60px.

```
DETECTION RADIUS: 60px from button edge
PULL STRENGTH:    0.3× (button moves 30% of the distance to cursor)
TRANSITION:       spring(stiffness: 250, damping: 25)
EXIT:             Returns to origin when cursor leaves radius, 400ms ease-out-smooth
```

### Custom Cursor (Optional — Phase 2)

On product/AI sections, a custom cursor dot replaces the default cursor:
- Default state: 8px dot, `--brand-500` color.
- Hover over interactive: dot expands to 32px, mix-blend-mode: `exclusion`.
- Hover over image/mockup: dot becomes a "Drag" or "Expand" label pill.

Decision: Custom cursor is a Phase 2 enhancement, not Phase 1 requirement.

### Parallax (Limited use)

Parallax is used in exactly two places:
1. **Hero section:** The background gradient blob moves at `0.3×` scroll speed (subtle depth).
2. **Product mockup:** The hero visual moves at `0.15×` scroll speed relative to the headline.

Parallax is disabled for all other sections. Parallax is disabled entirely when `prefers-reduced-motion: reduce`.

---

## 11. Background Animations

### Gradient Blob Animation (Hero, AI sections)

Soft, slow-moving gradient blobs create ambient depth on dark backgrounds.

```
SHAPE:       CSS border-radius morphing (blob shape, not circle)
COLORS:      brand-500 at 25% opacity, brand-300 at 15% opacity
SIZE:        600–900px diameter
ANIMATION:
  - Position: drifts slowly in a figure-8 pattern, 12s loop
  - Shape: border-radius morphs between 8 values, 8s loop
  - Opacity: pulses between 0.2 and 0.35, 6s loop
BLUR:        80–120px (CSS filter: blur())
PERFORMANCE: Rendered via CSS animation only (no JS). Uses GPU-composited properties only (transform, opacity, filter).
COUNT:       Maximum 3 blobs per section.
```

### Particle Grid (Developer / API sections)

A subtle dot-grid overlay on dark backgrounds creates a technical aesthetic.

```
TYPE:        CSS background-image: radial-gradient dots
DOT SIZE:    1px
DOT COLOR:   neutral-700 (very subtle)
DOT SPACING: 32px grid
ANIMATION:   Slow fade-in on section entrance (opacity 0→0.6, 1000ms)
             Optional: dots near cursor brighten (JS, Phase 2 only)
PERFORMANCE: Pure CSS background-image — zero DOM elements.
```

### Animated Gradient Border (Premium cards, CTA buttons)

A rotating gradient border creates a premium "energy" effect on hero CTA buttons and featured pricing cards.

```css
@keyframes gradient-border-rotate {
  0%   { --gradient-angle: 0deg; }
  100% { --gradient-angle: 360deg; }
}
/* Applied via conic-gradient on ::before pseudo-element */
/* Duration: 4s, linear, infinite */
/* Only on elements with class="gradient-border" */
```

---

## 12. Loading Animations

### Page Load Sequence
No blocking splash screens. Content loads in a staggered sequence:

1. Layout (header, footer skeleton): renders immediately.
2. Hero section: renders first (priority content).
3. Below-fold sections: lazy loaded, skeleton shown until hydrated.
4. Third-party scripts (chat widget, analytics): loaded after user interaction begins.

### Spinner
Used for button loading states and single-action operations.

```css
@keyframes tekmorise-spin {
  0%   { transform: rotate(0deg); stroke-dashoffset: 60; }
  50%  { stroke-dashoffset: 15; }
  100% { transform: rotate(360deg); stroke-dashoffset: 60; }
}
```

- 20px diameter SVG circle.
- Stroke: `--brand-400`.
- Duration: 1000ms, linear, infinite.
- Appears with `opacity 0→1, 150ms` — never pops in.

### Progress Bar (top of page, route transitions)

A thin (2px) brand-gradient progress bar appears at the top of the page during navigation.

```
START:    0% width, opacity 1
PROGRESS: Eases to 70% width at 300ms (fake progress)
COMPLETE: Jumps to 100% at 100ms, then opacity 0→0 at 200ms
COLOR:    --gradient-brand
```

---

## 13. Page Transitions

### Route Change Animation

App Router page transitions use Framer Motion `AnimatePresence`.

**Exiting page:**
```
opacity: 1 → 0
duration: 200ms
easing: ease-in
```

**Entering page:**
```
opacity: 0 → 1
y: +12px → 0
duration: 350ms
easing: --ease-out-smooth
delay: 50ms after exit completes
```

**Not used:** Slide transitions (page-level sliding is disorienting for content sites). Fade is the only page-level transition.

### In-Page Section Anchoring
When a user clicks a nav anchor link (e.g., `#pricing`), the page scrolls smoothly with:
- `scroll-behavior: smooth` in CSS
- Offset: 80px (header height) via scroll-margin-top on target sections

---

## 14. Micro-Interactions

### Checkmark Success
After form submit success:
1. Button text fades out (100ms).
2. Checkmark SVG draws itself: `stroke-dashoffset` from 20→0, 400ms, `--ease-out-back`.
3. Button background transitions from gradient → `--success-500` (300ms).
4. After 2s: resets or navigates.

### Toggle Switch
```
TRACK:    background transitions from --neutral-600 → --brand-500 (200ms)
THUMB:    translateX from 0px → 20px (200ms, --ease-out-back)
SCALE:    thumb briefly scales to 1.1 at midpoint of travel (spring)
```

### Copy-to-Clipboard (Code blocks)
1. User clicks copy icon.
2. Icon swaps from "copy" to "check" — morphs via opacity cross-fade (150ms).
3. "Copied!" tooltip appears above button (`opacity 0→1, y -4px→-8px`, 200ms).
4. After 2000ms: icon reverts, tooltip dismisses.

### Form Field Focus
```
DEFAULT:  border-color: --neutral-600; shadow: none
FOCUS:    border-color: --brand-500; shadow: --shadow-focus (150ms)
TYPING:   label animates to top of field (if floating label pattern is used)
ERROR:    border-color transitions to --error-500; shadow: --shadow-focus-error (150ms)
SUCCESS:  border-color transitions to --success-500 (150ms)
```

### Navigation Active State (Mega-menu)
- Active nav item: a 2px underline expands from center → full width (200ms, `--ease-out-smooth`).
- On desktop: mega-menu enters with `opacity 0→1, y -8px→0, scaleY 0.97→1` (200ms).
- On mobile: full-width panel slides in from the right (300ms, `--ease-out-smooth`).

### Notification / Toast
Enter: slides in from the right (`x: +100% → 0`, 300ms, `--ease-out-smooth`).  
Auto-dismiss: after 4s, slides out (`x: 0 → +100%`, 200ms, `--ease-in-expo`).  
Stack: subsequent toasts push existing ones down with spring layout animation.

---

## 15. Performance Constraints

### GPU-Composited Properties Only for Animation
Only animate these properties (handled by GPU, no layout/paint cost):
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (blur, brightness — use sparingly)
- `clip-path` (use sparingly — repaints on some browsers)

**Never animate:**
- `width`, `height`, `top`, `left`, `right`, `bottom`
- `margin`, `padding`
- `border-width`
- `background-color` (for heavy animations — use opacity overlay instead)
- `box-shadow` (for heavy animations — use opacity overlay instead)

For color and shadow transitions on hover (short, infrequent): CSS transition on `background-color` and `box-shadow` is acceptable at ≤ 200ms.

### Animation Budget

| Page Zone | Max Simultaneous Animations |
|---|---|
| Hero section | 4 (headline, visual, CTA, background blob) |
| Any content section | 2 (scroll reveal stagger counts as 1) |
| Background ambient (total page) | 3 blobs max |
| Interactive hover states | Unlimited (triggered one at a time) |

### Will-Change

```css
/* Only apply to elements that animate frequently */
.hero-visual { will-change: transform; }
.card-hover  { will-change: transform, box-shadow; }
.blob        { will-change: transform, border-radius; }

/* Remove will-change after animation completes for infrequent animations */
```

### Intersection Observer Settings
```javascript
{
  threshold: 0.15,      /* Trigger when 15% visible */
  rootMargin: '0px',    /* No offset from viewport */
}
```

Do not use `rootMargin: '-100px'` — elements near viewport edge should still trigger.

---

## 16. Reduced Motion Accessibility

When `@media (prefers-reduced-motion: reduce)` is detected:

### What Changes

| Feature | Default | Reduced Motion |
|---|---|---|
| Scroll reveal | Fade + slide in | Fade only (no slide) |
| Hero headline stagger | Word-by-word | All words appear instantly |
| Page transition | Fade + slide | Instant (no animation) |
| Blob backgrounds | Animated drift | Static |
| Number counters | Count up from 0 | Jump to final value instantly |
| Card hover | Lift + shadow change | Shadow change only (no transform) |
| Marquee logo scroll | Auto-scrolling | Static row |
| Product UI demo | Animated chat sequence | Static screenshot |
| Parallax | Active | Disabled |
| Magnetic button | Active | Disabled |
| Custom cursor | Active | Disabled |
| Loading spinner | Spinning | Pulsing (opacity) |
| Background gradient animation | Active | Static |

### Implementation Pattern (Framer Motion)

```typescript
import { useReducedMotion } from 'framer-motion'

function AnimatedCard() {
  const shouldReduceMotion = useReducedMotion()

  const variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return <motion.div variants={variants} initial="hidden" whileInView="visible" />
}
```

### CSS Reduced Motion

For CSS-only animations (blobs, marquee, spinners):

```css
@media (prefers-reduced-motion: reduce) {
  .blob,
  .marquee-track,
  .gradient-border,
  .hero-float {
    animation: none !important;
    transition: none !important;
  }

  .counter {
    /* Jump to final value via CSS custom property */
    counter-reset: count var(--final-value);
  }
}
```

### Testing Reduced Motion
1. Chrome DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`.
2. System-level: macOS → Accessibility → Display → Reduce Motion.
3. Automated: Playwright/Cypress tests with `prefers-reduced-motion: reduce` emulation on critical pages.
