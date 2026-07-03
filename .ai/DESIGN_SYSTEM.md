# Tekmorise — Design System

**Document version:** 1.0  
**Date:** 2026-06-27  
**Status:** Approved — Single Source of Truth

Every component, every spacing decision, every color choice in this project derives from this document. No exceptions.

---

## 1. Color Palette

### Philosophy
The Tekmorise palette is built around three zones:
- **Dark Zone** — primary backgrounds for hero sections, AI product surfaces, and high-impact moments.
- **Light Zone** — secondary backgrounds for content-dense sections, feature grids, and editorial areas.
- **Brand Zone** — the electric indigo-to-violet gradient that identifies Tekmorise as intelligent and premium.

### Brand Colors

```css
/* Primary brand gradient — indigo to violet */
--brand-500:       #5B4FE8;   /* Primary indigo */
--brand-600:       #4B3FD8;   /* Pressed / active state */
--brand-400:       #7B6FF8;   /* Hover tint */
--brand-300:       #A89FF8;   /* Disabled / subtle */

/* Gradient definition */
--gradient-brand:  linear-gradient(135deg, #5B4FE8 0%, #8B3FD8 100%);
--gradient-brand-hover: linear-gradient(135deg, #7B6FF8 0%, #A850E8 100%);

/* Accent — electric cyan for technical/developer surfaces */
--accent-500:      #00D4C8;   /* Primary teal-cyan */
--accent-400:      #33DDD3;
--accent-600:      #00AFA5;

/* Highlight — warm amber for key callouts and badges */
--highlight-500:   #F59E0B;
--highlight-400:   #FBBF24;
--highlight-600:   #D97706;
```

### Neutral Scale

```css
/* Dark zone — space backgrounds */
--neutral-950:     #06060F;   /* Deepest background */
--neutral-900:     #0D0D1A;   /* Primary dark background */
--neutral-850:     #11111F;   /* Card background (dark) */
--neutral-800:     #16162A;   /* Elevated card (dark) */
--neutral-700:     #1E1E35;   /* Border on dark */
--neutral-600:     #2A2A47;   /* Subtle border on dark */
--neutral-500:     #3D3D60;   /* Muted text on dark */

/* Mid-tone */
--neutral-400:     #6B6B9A;   /* Placeholder text */
--neutral-300:     #9B9BC0;   /* Secondary text (dark bg) */
--neutral-200:     #C4C4D8;   /* Secondary text (light bg) */

/* Light zone — editorial backgrounds */
--neutral-150:     #EEEEF8;   /* Subtle section tint */
--neutral-100:     #F4F4FC;   /* Light background */
--neutral-50:      #FAFAFF;   /* Near white */
--neutral-0:       #FFFFFF;   /* Pure white */
```

### Semantic Colors

```css
/* Success */
--success-500:     #10B981;
--success-100:     #D1FAE5;
--success-700:     #047857;

/* Warning */
--warning-500:     #F59E0B;
--warning-100:     #FEF3C7;
--warning-700:     #B45309;

/* Error / Destructive */
--error-500:       #EF4444;
--error-100:       #FEE2E2;
--error-700:       #B91C1C;

/* Info */
--info-500:        #3B82F6;
--info-100:        #DBEAFE;
--info-700:        #1D4ED8;
```

### Surface Colors

```css
/* Glass effect surfaces */
--surface-glass-dark:    rgba(255, 255, 255, 0.04);
--surface-glass-light:   rgba(91, 79, 232, 0.06);
--surface-overlay:       rgba(6, 6, 15, 0.72);    /* Modal backdrop */

/* Glow effects */
--glow-brand:     0 0 60px rgba(91, 79, 232, 0.35);
--glow-accent:    0 0 40px rgba(0, 212, 200, 0.25);
--glow-success:   0 0 30px rgba(16, 185, 129, 0.20);
```

### Channel Colors (Product Identity)

Each communication channel has a unique identity color for icons and product pages.

```css
--channel-sms:        #5B4FE8;   /* Brand indigo */
--channel-whatsapp:   #25D366;   /* WhatsApp green */
--channel-voice:      #F59E0B;   /* Amber */
--channel-email:      #3B82F6;   /* Blue */
--channel-push:       #EF4444;   /* Red */
--channel-chat:       #00D4C8;   /* Teal-cyan */
--channel-rcs:        #8B5CF6;   /* Violet */
```

---

## 2. Typography

### Font Stack

```css
/* Primary — Inter Variable (headings + body) */
--font-sans: 'Inter Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Monospace — JetBrains Mono Variable (code blocks, API snippets) */
--font-mono: 'JetBrains Mono Variable', 'Fira Code', 'Cascadia Code', monospace;
```

Both fonts are self-hosted via `next/font/local`. No Google Fonts DNS lookups.

### Type Scale

| Token | Size | Line Height | Letter Spacing | Weight | Use |
|---|---|---|---|---|---|
| `--text-xs` | 12px / 0.75rem | 1.5 | +0.02em | 400/500 | Labels, timestamps, captions |
| `--text-sm` | 14px / 0.875rem | 1.5 | +0.01em | 400/500 | Secondary body, form labels |
| `--text-base` | 16px / 1rem | 1.6 | 0 | 400 | Primary body copy |
| `--text-lg` | 18px / 1.125rem | 1.6 | -0.01em | 400/500 | Lead paragraph, large body |
| `--text-xl` | 20px / 1.25rem | 1.5 | -0.01em | 500/600 | Card titles, small headings |
| `--text-2xl` | 24px / 1.5rem | 1.4 | -0.02em | 600 | H3 headings |
| `--text-3xl` | 30px / 1.875rem | 1.3 | -0.02em | 600/700 | H2 section headings |
| `--text-4xl` | 36px / 2.25rem | 1.2 | -0.03em | 700 | H2 large / H1 small |
| `--text-5xl` | 48px / 3rem | 1.1 | -0.03em | 700/800 | H1 standard |
| `--text-6xl` | 60px / 3.75rem | 1.05 | -0.04em | 800 | H1 large / hero |
| `--text-7xl` | 72px / 4.5rem | 1.0 | -0.04em | 800/900 | Hero display (desktop) |
| `--text-8xl` | 96px / 6rem | 0.95 | -0.05em | 900 | Oversized display (rare) |

### Responsive Typography

Hero headlines use fluid type via `clamp()`:

```css
--hero-headline: clamp(2.5rem, 6vw, 4.5rem);       /* 40px → 72px */
--hero-subheadline: clamp(1.125rem, 2vw, 1.375rem); /* 18px → 22px */
--section-headline: clamp(1.875rem, 4vw, 3rem);     /* 30px → 48px */
```

### Font Weights

| Token | Value | Use |
|---|---|---|
| `--weight-normal` | 400 | Body copy |
| `--weight-medium` | 500 | UI labels, secondary headings |
| `--weight-semibold` | 600 | Card titles, subheadings, CTAs |
| `--weight-bold` | 700 | Section headings, feature names |
| `--weight-extrabold` | 800 | Hero headline, display text |
| `--weight-black` | 900 | Max impact display (rare, hero only) |

---

## 3. Spacing System (8pt Grid)

All spacing is derived from a 4px base unit, organized in an 8pt rhythm. Every margin, padding, gap, and size must be a multiple of 4px (with 2px for micro adjustments only).

```css
--space-0:   0px
--space-0.5: 2px    /* Micro — icon internal padding only */
--space-1:   4px
--space-2:   8px
--space-3:   12px
--space-4:   16px
--space-5:   20px
--space-6:   24px
--space-7:   28px
--space-8:   32px
--space-10:  40px
--space-12:  48px
--space-14:  56px
--space-16:  64px
--space-20:  80px
--space-24:  96px
--space-28:  112px
--space-32:  128px
--space-36:  144px
--space-40:  160px
--space-48:  192px
--space-56:  224px
--space-64:  256px
```

### Section Vertical Rhythm

| Context | Top Padding | Bottom Padding |
|---|---|---|
| Hero section | 120px (--space-30) | 80px (--space-20) |
| Standard section | 80px (--space-20) | 80px (--space-20) |
| Dense section | 64px (--space-16) | 64px (--space-16) |
| Footer | 64px (--space-16) | 48px (--space-12) |
| Mobile (all) | 64px (--space-16) | 64px (--space-16) |

---

## 4. Grid System

### Layout Container

```css
--container-max:    1280px;  /* Standard content max-width */
--container-wide:   1440px;  /* Full-bleed sections with inner content */
--container-narrow: 768px;   /* Blog posts, legal, focused reading */
--container-px:     24px;    /* Mobile horizontal padding */
--container-px-md:  48px;    /* Tablet horizontal padding */
--container-px-lg:  64px;    /* Desktop horizontal padding */
```

### Column Grid

12-column grid. Columns are fluid; gutters are fixed.

```css
--grid-columns:  12;
--grid-gutter:   24px;  /* Mobile */
--grid-gutter-md: 32px; /* Tablet */
--grid-gutter-lg: 32px; /* Desktop */
```

### Common Layout Patterns

| Pattern | Mobile | Tablet | Desktop |
|---|---|---|---|
| Feature grid | 1 col | 2 col | 3 col |
| Product card grid | 1 col | 2 col | 3–4 col |
| Pricing cards | 1 col | 2 col | 3 col |
| Blog grid | 1 col | 2 col | 3 col |
| Case study grid | 1 col | 2 col | 2 col (large cards) |
| Team grid | 2 col | 3 col | 4 col |
| Integration grid | 2 col | 4 col | 6 col |
| Two-column split | 1 col | 1 col | 6+6 / 5+7 / 4+8 |
| Three-column | 1 col | 3 col | 3 col |

---

## 5. Responsive Breakpoints

| Token | Value | Description |
|---|---|---|
| `xs` | 375px | Small phones (minimum supported) |
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets (portrait) |
| `lg` | 1024px | Tablets (landscape), small laptops |
| `xl` | 1280px | Desktop standard |
| `2xl` | 1440px | Large desktop |
| `3xl` | 1920px | Widescreen (max scale) |

**Design-first breakpoints:** Design at 375px and 1280px first. Fill in 768px and 1024px second.

---

## 6. Border Radius

```css
--radius-none:  0px
--radius-xs:    2px    /* Tags, tiny badges */
--radius-sm:    4px    /* Input fields, small buttons */
--radius-md:    8px    /* Standard buttons, cards */
--radius-lg:    12px   /* Large cards, modals */
--radius-xl:    16px   /* Feature cards, product cards */
--radius-2xl:   20px   /* Dashboard panels, large modals */
--radius-3xl:   24px   /* Hero cards, prominent panels */
--radius-4xl:   32px   /* Pill-shaped prominent elements */
--radius-full:  9999px /* Badges, avatar circles, pill buttons */
```

---

## 7. Shadow System

```css
/* Elevation shadows — light backgrounds */
--shadow-xs:    0 1px 2px rgba(0,0,0,0.05);
--shadow-sm:    0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
--shadow-md:    0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06);
--shadow-lg:    0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05);
--shadow-xl:    0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04);
--shadow-2xl:   0 25px 50px rgba(0,0,0,0.25);

/* Brand glow shadows — dark backgrounds */
--shadow-glow-brand:    0 0 0 1px rgba(91,79,232,0.3), 0 8px 32px rgba(91,79,232,0.25);
--shadow-glow-brand-lg: 0 0 0 1px rgba(91,79,232,0.4), 0 16px 64px rgba(91,79,232,0.35);
--shadow-glow-accent:   0 0 0 1px rgba(0,212,200,0.25), 0 8px 32px rgba(0,212,200,0.20);

/* Card hover lift */
--shadow-card-hover: 0 20px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(91,79,232,0.1);

/* Focus ring */
--shadow-focus: 0 0 0 3px rgba(91,79,232,0.4);
--shadow-focus-error: 0 0 0 3px rgba(239,68,68,0.4);
```

---

## 8. Button System

### Variants

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| `primary` | `--gradient-brand` | White | None | Primary CTA — one per page section |
| `secondary` | Transparent | `--brand-500` | `--brand-500` 1px | Secondary action |
| `ghost` | Transparent | `--neutral-200` | `--neutral-600` 1px | Tertiary, low-emphasis |
| `dark` | `--neutral-800` | White | `--neutral-700` 1px | On light backgrounds as contrast |
| `destructive` | `--error-500` | White | None | Delete, revoke actions only |
| `link` | None | `--brand-400` | None | Inline text CTAs |

### Sizes

| Size | Height | Padding H | Font | Icon |
|---|---|---|---|---|
| `xs` | 28px | 10px | 12px/500 | 14px |
| `sm` | 36px | 14px | 14px/500 | 16px |
| `md` | 44px | 20px | 15px/600 | 18px |
| `lg` | 52px | 24px | 16px/600 | 20px |
| `xl` | 60px | 32px | 18px/600 | 22px |

### Button Rules
- Border radius: `--radius-md` (8px) for sm/md; `--radius-lg` (12px) for lg/xl; `--radius-full` for pill variant.
- Minimum touch target: 44×44px (WCAG 2.1 AA).
- Focus state: `--shadow-focus` ring always visible on keyboard focus.
- Loading state: spinner icon replaces leading icon; text becomes "Loading…"; disabled styling.
- Icon-only buttons must have `aria-label`.
- Never use disabled state to hide affordance — explain why via tooltip.
- The primary button on any page section is always gradient; use at most one per visual group.

---

## 9. Card System

### Base Card Properties

```css
card-base {
  border-radius: var(--radius-xl);      /* 16px */
  border: 1px solid;
  padding: var(--space-6);              /* 24px */
  transition: box-shadow 200ms ease, transform 200ms ease, border-color 200ms ease;
}
```

### Card Variants

| Variant | Background | Border | Shadow | Use |
|---|---|---|---|---|
| `default-light` | `--neutral-0` | `--neutral-150` | `--shadow-sm` | Feature cards, blog cards |
| `default-dark` | `--neutral-850` | `--neutral-700` | None | Feature cards on dark sections |
| `elevated-light` | `--neutral-0` | `--neutral-150` | `--shadow-md` | Pricing cards, case studies |
| `elevated-dark` | `--neutral-800` | `--neutral-700` | `--shadow-glow-brand` | Product cards on dark sections |
| `glass` | `--surface-glass-dark` | `rgba(255,255,255,0.08)` | `--shadow-glow-brand` | Hero overlays, AI section |
| `outline` | Transparent | `--brand-500` | None | Selected state, highlighted |
| `gradient-border` | `--neutral-850` | Gradient border via `::before` | `--shadow-glow-brand` | Premium/featured cards |

### Card Interaction Rules
- Hover on interactive cards: `translateY(-4px)` + `--shadow-card-hover`.
- Focus-visible on card links: full `--shadow-focus` outline.
- Cards with click actions must be fully keyboard accessible.
- Images within cards: always `object-fit: cover`, explicit aspect-ratio.
- Card padding scales with screen size: 16px (mobile), 24px (tablet+).

---

## 10. Input & Form System

### Input Base

```css
input-base {
  height: 44px;
  padding: 0 var(--space-4);           /* 0 16px */
  font-size: var(--text-sm);
  border-radius: var(--radius-md);
  border: 1.5px solid var(--neutral-600);
  background: var(--neutral-850);
  color: var(--neutral-50);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
```

### Input States

| State | Border Color | Shadow | Background |
|---|---|---|---|
| Default | `--neutral-600` | None | `--neutral-850` |
| Hover | `--neutral-500` | None | `--neutral-800` |
| Focus | `--brand-500` | `--shadow-focus` | `--neutral-800` |
| Filled | `--neutral-500` | None | `--neutral-850` |
| Error | `--error-500` | `--shadow-focus-error` | `--neutral-850` |
| Disabled | `--neutral-700` | None | `--neutral-900` |
| Read-only | `--neutral-700` | None | `--neutral-900` |

### Input Sizes

| Size | Height | Font | Use |
|---|---|---|---|
| `sm` | 36px | 13px | Compact filter bars |
| `md` | 44px | 14px | Standard forms |
| `lg` | 52px | 16px | Hero search, prominent forms |

### Form Layout Rules
- Label always above the input, never inside as placeholder-only.
- Placeholder text is supplementary — never the only label.
- Error message appears below the field in `--error-500` color, preceded by an error icon.
- Helper text appears below the field in `--neutral-400` color.
- Required fields: asterisk (`*`) in `--error-500` after label text.
- Spacing between form fields: `--space-6` (24px).
- Group related fields under a `<fieldset>` with a `<legend>`.
- Submit button: full-width on mobile; auto-width on desktop.
- Form sections: separated by `--space-10` (40px) with an optional `<hr>`.

---

## 11. Table System

### Table Anatomy

| Element | Style |
|---|---|
| Header row | `--neutral-800` bg; `--neutral-300` text; 12px/600; uppercase; letter-spacing +0.05em |
| Data row | Transparent bg; `--neutral-100` / `--neutral-50` text |
| Row hover | `--neutral-800` bg (dark) / `--neutral-100` bg (light) |
| Divider | `1px solid --neutral-700` (dark) / `--neutral-150` (light) |
| Cell padding | 12px 16px |
| First column | Semibold, `--neutral-50` (dark) / `--neutral-900` (light) |
| Checkmark cell | `--success-500` checkmark icon |
| Cross cell | `--neutral-500` dash or `--error-500` cross |

### Comparison Table (Pricing / Competitor)
- Sticky header row on scroll.
- Plan name in column header with badge (Popular, Enterprise).
- Feature group headings span all columns.
- Scrollable horizontally on mobile.

---

## 12. Icon System

### Icon Library
- **Primary:** Lucide React (stroke-based, consistent 1.5px stroke weight, 24px default).
- **Custom brand icons:** SVG set for communication channels (SMS, WhatsApp, Voice, etc.) and platform features.
- **Spot illustrations:** Custom SVG compositions (see Section 13).

### Icon Sizes

| Token | Size | Use |
|---|---|---|
| `--icon-xs` | 12px | Inline with `--text-xs` labels |
| `--icon-sm` | 16px | Inline with body text |
| `--icon-md` | 20px | Button icons, nav items |
| `--icon-lg` | 24px | Feature list icons, card headers |
| `--icon-xl` | 32px | Section intro icons |
| `--icon-2xl` | 48px | Empty states, product icons |
| `--icon-hero` | 64–80px | Product page hero icons |

### Icon Color Rules
- Icons inherit text color by default.
- Interactive icons: `--brand-400` on hover.
- Success/error icons: use semantic colors.
- Channel icons: use their dedicated `--channel-{name}` color.
- Dark bg icons: `--neutral-300` default; `--neutral-50` on hover.
- Icons must have `aria-hidden="true"` if decorative; `aria-label` if interactive.

---

## 13. Illustrations & Visuals

### Illustration Style
- **Style:** Flat with depth — minimal 3D perspective, no realistic renders.
- **Line weight:** Consistent 1.5–2px strokes.
- **Palette:** Brand gradient + channel colors + neutrals only.
- **Geometry:** Rounded corners matching `--radius-lg` or `--radius-xl`.
- **Complexity:** Simple enough to read at 40px; detailed enough to reward closer inspection.

### Visual Types

| Type | Description | Use |
|---|---|---|
| Channel icons | Geometric icon set, each in its channel color, rounded square container | Product pages, nav |
| Product mockups | Dark-theme UI screenshots (Figma → optimized PNG/WebP) | Hero sections, feature sections |
| Architecture diagrams | SVG flowcharts with branded nodes and arrows | Product deep-dive pages |
| Spot illustrations | Single-concept SVG compositions (e.g., a chatbot conversation) | Empty states, feature cards |
| Abstract blobs | Soft gradient blobs as background decoration | Hero section, AI section |
| Animated previews | Lottie or CSS-animated sequences (chat bubbles, data flows) | AI product sections |

### Photography (if used)
- Tone: high-contrast, editorial-quality.
- People: diverse, professional, not stock-photo-generic.
- Office/team: authentic environments.
- Never use: clip-art, watermarked images, low-resolution assets, or photos of generic call center headsets.

---

## 14. Dashboard UI Style

Product preview UIs embedded in marketing pages must follow this aesthetic to signal product quality.

### Dashboard Surface Rules
- Background: `--neutral-900` with `--neutral-850` panels.
- Panel border: `1px solid --neutral-700`.
- Panel radius: `--radius-2xl` (20px).
- Typography in UI: `--text-xs` and `--text-sm` only; `--font-mono` for data values.
- Chart colors: brand gradient for primary series; `--accent-500` for secondary; channel colors for channel-specific data.
- Status badges: always use semantic colors with background tint (e.g., `--success-100` bg, `--success-700` text for light; `--success-500` text on dark).
- Sparkline charts: `--brand-500` line, `rgba(91,79,232,0.1)` area fill.
- Table rows: alternating transparent / `rgba(255,255,255,0.02)`.

---

## 15. Empty States

### Structure
Every empty state has:
1. Illustration or icon (48–64px)
2. Headline (H3 size, `--text-xl`)
3. Body explanation (1–2 sentences, `--text-sm`, `--neutral-400`)
4. Primary action button (always present)
5. Optional secondary link

### Empty State Rules
- Never show a raw empty container with no message.
- Illustration must match the context (e.g., no messages → empty chat bubble icon).
- Headline: conversational, not error-sounding ("No messages yet" not "0 Messages Found").
- Action button: directly addresses the empty state ("Send First Message").
- On dark backgrounds: use `--surface-glass-dark` container for the empty state.

---

## 16. Loading States

### Loading Patterns

| Pattern | When to Use |
|---|---|
| Skeleton screen | Lists, cards, tables — anything with known layout |
| Spinner | Single-action loading (form submit, delete confirmation) |
| Progress bar | File uploads, multi-step flows |
| Shimmer | Initial page load for content-rich sections |
| Inline spinner | Button loading state |

### Skeleton Style
- Color: `--neutral-800` base, `--neutral-700` shimmer.
- Animation: `shimmer` keyframe — left-to-right gradient sweep, 1.5s, infinite.
- Border radius: match the element being loaded.
- Accessibility: `aria-busy="true"` on the container; `aria-label="Loading..."`.

### Shimmer Keyframe
```css
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.skeleton {
  background: linear-gradient(
    90deg,
    var(--neutral-800) 25%,
    var(--neutral-700) 50%,
    var(--neutral-800) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
```

---

## 17. Component Rules

### General Rules
1. Every interactive component has distinct states: default, hover, focus, active, disabled.
2. Focus states must be visible without color alone (shape, ring, or underline).
3. No component relies on color alone to convey state or meaning.
4. Touch targets: minimum 44×44px on all interactive elements.
5. Text inside components never overflows — all text nodes handle truncation gracefully.
6. Dark mode is the hero and default on AI / product sections; light mode is default on content sections.
7. All motion within components respects `prefers-reduced-motion`.
8. Components do not dictate their own margin — spacing is controlled by their parent layout.
9. Theming via CSS custom properties — no hardcoded hex values in component code.
10. Every component exported from `components/ui/` has a corresponding Storybook story (Phase 2+).

### Composition Rules
- Components are built small and composed up — not built with all variants monolithically.
- Props drive variant, not className overrides.
- Complex components (MegaMenu, PricingCalculator) are built in `components/sections/`; they use `components/ui/` primitives.
- No component imports from another section-level component (no circular deps).

---

## 18. Accessibility Rules

### Color Contrast
| Text Type | Minimum Ratio | Target |
|---|---|---|
| Normal text (< 18px) | 4.5:1 | 7:1 |
| Large text (≥ 18px bold, ≥ 24px) | 3:1 | 4.5:1 |
| UI components & focus indicators | 3:1 | 4.5:1 |
| Decorative elements | None | N/A |

### Keyboard Navigation
- Tab order follows visual reading order.
- All interactive elements reachable by Tab.
- Dropdown menus: Arrow keys to navigate items; Escape to close.
- Modals: focus trapped inside; Tab cycles only within modal; Escape closes.
- Sliders: Arrow keys adjust value; Home/End for min/max.

### Screen Reader
- All images have descriptive `alt` text (or `alt=""` if decorative).
- Icons inside buttons: icon is `aria-hidden="true"`; button has `aria-label`.
- Form inputs: always associated with `<label>` via `for`/`id` or `aria-labelledby`.
- Error messages: `role="alert"` or `aria-live="polite"`.
- Dynamic content changes: `aria-live` region for real-time updates.
- Page landmark regions: `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>` semantic elements.

### Motion Accessibility
- All animations conditional on `prefers-reduced-motion: no-preference`.
- When `prefers-reduced-motion: reduce` is set: instant transitions, no parallax, no auto-play animations, counter values jump to final immediately.

### WCAG Checklist (minimum AA)
- 1.1.1 Non-text content
- 1.3.1 Info and relationships
- 1.4.1 Use of color
- 1.4.3 Contrast (minimum)
- 2.1.1 Keyboard
- 2.4.3 Focus order
- 2.4.7 Focus visible
- 3.3.1 Error identification
- 3.3.2 Labels or instructions
- 4.1.2 Name, role, value
