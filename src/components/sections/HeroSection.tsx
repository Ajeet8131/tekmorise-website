import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

// ─── Homepage Hero Illustration — Tekmorise Platform Ecosystem Diagram ────────
//
// Ecosystem Diagram pattern per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub
// ("Tekmorise Platform") connected to a maximum of 6 satellite nodes. Three
// floating value-prop widgets (AI-Powered, Omnichannel, Secure & Reliable)
// frame the diagram — content only, no invented usage numbers (Sprint 35.4A)
// — and every connector's pulse dot travels outward from the hub to a
// channel, mirroring an automated action leaving the platform.
//
// Rendered eagerly (no next/dynamic, no lazy attribute) — this illustration
// sits above the fold and is LCP-relevant, so deferring it would hurt
// performance rather than help it. It is a single inline SVG with zero
// external assets, per the "prefer SVG, keep it lightweight" requirement.

const HERO_DIAGRAM_CSS = `
  .hero-n1,.hero-n2,.hero-n3,.hero-n4,.hero-n5,.hero-n6,.hero-hub,.hero-w1,.hero-w2,.hero-w3,.hero-ring,.hero-gear{will-change:transform}
  .hero-n1{animation:hero-float 4.2s ease-in-out infinite 0s}
  .hero-n2{animation:hero-float 4.5s ease-in-out infinite .5s}
  .hero-n3{animation:hero-float 4.7s ease-in-out infinite 1s}
  .hero-n4{animation:hero-float 4.1s ease-in-out infinite 1.5s}
  .hero-n5{animation:hero-float 4.6s ease-in-out infinite 2s}
  .hero-n6{animation:hero-float 4.3s ease-in-out infinite 2.5s}
  @keyframes hero-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  .hero-hub{animation:hero-hub-float 5.2s ease-in-out infinite}
  @keyframes hero-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .hero-w1{animation:hero-float 5.4s ease-in-out infinite 0s}
  .hero-w2{animation:hero-float 5.1s ease-in-out infinite .7s}
  .hero-w3{animation:hero-float 5.8s ease-in-out infinite 1.4s}
  .hero-ring{transform-origin:270px 310px;animation:hero-ring-spin 22s linear infinite}
  @keyframes hero-ring-spin{to{transform:rotate(360deg)}}
  .hero-conn{stroke-dasharray:5 8;animation:hero-dash 1.8s linear infinite}
  @keyframes hero-dash{to{stroke-dashoffset:-13}}
  .hero-glow{animation:hero-glow-pulse 3.2s ease-in-out infinite}
  @keyframes hero-glow-pulse{0%,100%{opacity:0.18}50%{opacity:0.4}}
  .hero-gear{transform-origin:center;animation:hero-gear-spin 9s linear infinite}
  @keyframes hero-gear-spin{to{transform:rotate(360deg)}}
  .hero-p1{offset-path:path('M 270,279 L 270,141');animation:hero-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .hero-p2{offset-path:path('M 333,283 Q 368,240 375,213');animation:hero-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite .43s}
  .hero-p3{offset-path:path('M 333,337 Q 368,375 375,407');animation:hero-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite .86s}
  .hero-p4{offset-path:path('M 270,341 L 270,479');animation:hero-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 1.29s}
  .hero-p5{offset-path:path('M 207,337 Q 172,375 165,407');animation:hero-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 1.72s}
  .hero-p6{offset-path:path('M 207,283 Q 172,240 165,213');animation:hero-pulse 2.6s cubic-bezier(0.4,0,0.6,1) infinite 2.15s}
  @keyframes hero-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media (prefers-reduced-motion: reduce) {
    .hero-n1,.hero-n2,.hero-n3,.hero-n4,.hero-n5,.hero-n6,.hero-hub,.hero-w1,.hero-w2,.hero-w3,.hero-ring,.hero-gear{animation:none;will-change:auto}
    .hero-conn{animation:none;stroke-dasharray:none}
    .hero-glow{animation:none;opacity:0.28}
    .hero-p1,.hero-p2,.hero-p3,.hero-p4,.hero-p5,.hero-p6{display:none}
  }
`

// ─── Satellite node — shared card anatomy (rect + accent bar + icon + labels) ─

type HeroNode = {
  className: string
  x: number
  y: number
  title: string
  subtitle: string
  accent: string
  iconBg: string
  glyph: React.ReactNode
  badge?: React.ReactNode
}

const NODE_W = 128
const NODE_H = 52

function HeroSatelliteNode({ node }: { node: HeroNode }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 24
  const iconCy = y + NODE_H / 2
  return (
    <g className={node.className}>
      <rect x={x} y={y} width={NODE_W} height={NODE_H} rx="12" fill="white" fillOpacity="0.95" filter="url(#hero-node-shadow)" />
      <rect x={x} y={y} width={NODE_W} height={NODE_H} rx="12" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1.5" />
      <rect x={x} y={y + 8} width="3" height={NODE_H - 16} rx="1.5" fill={accent} />
      <circle cx={iconCx} cy={iconCy} r="11" fill={iconBg} />
      <g transform={`translate(${iconCx}, ${iconCy})`}>{glyph}</g>
      <text x={x + 44} y={y + 22} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">
        {title}
      </text>
      <text x={x + 44} y={y + 36} fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">
        {subtitle}
      </text>
      {badge}
    </g>
  )
}

// ─── Micro-badges — the "visual details" callouts, one per themed node ────────
// Kept to 4 of 6 nodes (spark, bell, gear, check) so the diagram stays within
// the "avoid clutter" budget — WhatsApp/Omnichannel already read as chat
// channels via their own glyph, so they don't need a duplicate accent.

function SparkBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#hero-widget-shadow)" />
      <circle r="9" fill="none" stroke="#8b5cf6" strokeOpacity="0.18" strokeWidth="1" />
      <path d="M0,-4.5 L1.1,-1.1 L4.5,0 L1.1,1.1 L0,4.5 L-1.1,1.1 L-4.5,0 L-1.1,-1.1 Z" fill="#8b5cf6" />
    </g>
  )
}

function BellBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#hero-widget-shadow)" />
      <circle r="9" fill="none" stroke="#d97706" strokeOpacity="0.18" strokeWidth="1" />
      <path d="M -2.6,1.6 C -2.6,-1.6 -1.6,-3.2 0,-3.2 C 1.6,-3.2 2.6,-1.6 2.6,1.6 L 3.4,2.8 L -3.4,2.8 Z" fill="none" stroke="#d97706" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M -0.9,3.6 C -0.9,4.2 -0.4,4.6 0,4.6 C 0.4,4.6 0.9,4.2 0.9,3.6" fill="none" stroke="#d97706" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  )
}

function GearBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#hero-widget-shadow)" />
      <circle r="9" fill="none" stroke="#10b981" strokeOpacity="0.18" strokeWidth="1" />
      <g className="hero-gear">
        <circle r="2.6" fill="none" stroke="#10b981" strokeWidth="1.2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line
            key={deg}
            x1="0" y1="-4.3" x2="0" y2="-5.6"
            stroke="#10b981" strokeWidth="1.2" strokeLinecap="round"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    </g>
  )
}

function CheckBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#hero-widget-shadow)" />
      <circle r="9" fill="none" stroke="#16a34a" strokeOpacity="0.2" strokeWidth="1" />
      <circle r="6.4" fill="#f0fdf4" />
      <polyline points="-3,0.2 -1,2.4 3.4,-2.6" fill="none" stroke="#16a34a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

// ─── Node glyphs — hand-drawn to match the icon each product uses site-wide ──
// (WhatsApp/CRM/Cloud Telephony glyphs mirror the ones already drawn for the
// About/Contact ecosystem diagrams; colors match src/constants/navigation.ts.)

const WhatsAppGlyph = (
  <path d="M -5,-5 h10 a3,3 0 0 1 3,3 v6 a3,3 0 0 1 -3,3 h-6 l-4,3 v-3 h0 a3,3 0 0 1 -3,-3 v-6 a3,3 0 0 1 3,-3 z" fill="none" stroke="#16a34a" strokeWidth="1.3" />
)

const LayersGlyph = (
  <g stroke="#4f46e5" strokeWidth="1.3" strokeLinejoin="round" fill="none">
    <path d="M 0,-5 L 6,-1.5 L 0,2 L -6,-1.5 Z" />
    <path d="M -6,1 L 0,4.5 L 6,1" />
  </g>
)

const PhoneGlyph = (
  <path
    d="M -4,-4.5 c1.5,-0.8 2.7,0 3.2,1 l0.9,1.8 c0.3,0.7 0,1.4 -0.5,1.8 l-0.8,0.6 c0.8,1.6 2,2.8 3.6,3.6 l0.6,-0.8 c0.4,-0.5 1.1,-0.8 1.8,-0.5 l1.8,0.9 c1,0.5 1.8,1.7 1,3.2 c-0.8,1.5 -2.5,2.1 -4,1.6 c-3.6,-1.2 -6.6,-4.2 -7.8,-7.8 c-0.5,-1.5 0.1,-3.2 1.6,-4 z"
    fill="none" stroke="#d97706" strokeWidth="1.3" strokeLinejoin="round"
  />
)

const MessageSquareGlyph = (
  <g fill="none" stroke="#7c3aed" strokeWidth="1.3">
    <rect x="-6" y="-4.5" width="9" height="7" rx="2" />
    <rect x="-2" y="-1.5" width="9" height="7" rx="2" fill="#f5f3ff" />
  </g>
)

const WorkflowGlyph = (
  <g fill="#059669" stroke="#059669">
    <circle cx="0" cy="-4.5" r="1.6" strokeWidth="0" />
    <circle cx="-4.5" cy="3" r="1.6" strokeWidth="0" />
    <circle cx="4.5" cy="3" r="1.6" strokeWidth="0" />
    <line x1="0" y1="-4.5" x2="-4.5" y2="3" strokeWidth="1.3" />
    <line x1="0" y1="-4.5" x2="4.5" y2="3" strokeWidth="1.3" />
    <line x1="-4.5" y1="3" x2="4.5" y2="3" strokeWidth="1.3" />
  </g>
)

const UsersGlyph = (
  <g fill="none" stroke="#4f46e5" strokeWidth="1.3">
    <circle cx="0" cy="-3" r="2.6" />
    <path d="M -5,5.5 C -5,1.5 -2.8,-0.5 0,-0.5 C 2.8,-0.5 5,1.5 5,5.5" strokeLinecap="round" />
  </g>
)

// ─── Satellite node definitions (hexagon around the hub, clockwise from top) ──

const NODES: HeroNode[] = [
  {
    className: 'hero-n1',
    x: 206, y: 89,
    title: 'WhatsApp Business API',
    subtitle: 'Customer messaging',
    accent: '#16a34a',
    iconBg: '#dcfce7',
    glyph: WhatsAppGlyph,
  },
  {
    className: 'hero-n2',
    x: 375, y: 187,
    title: 'AI Communication',
    subtitle: 'Chat, voice & routing',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: LayersGlyph,
    badge: <SparkBadge cx={501} cy={185} />,
  },
  {
    className: 'hero-n3',
    x: 375, y: 381,
    title: 'Cloud Telephony',
    subtitle: 'Calls & IVR',
    accent: '#d97706',
    iconBg: '#fef3c7',
    glyph: PhoneGlyph,
    badge: <BellBadge cx={501} cy={379} />,
  },
  {
    className: 'hero-n4',
    x: 206, y: 479,
    title: 'Omnichannel Messaging',
    subtitle: 'WhatsApp, RCS, SMS, email',
    accent: '#7c3aed',
    iconBg: '#f5f3ff',
    glyph: MessageSquareGlyph,
  },
  {
    className: 'hero-n5',
    x: 37, y: 381,
    title: 'Workflow Automation',
    subtitle: 'Triggers & approvals',
    accent: '#059669',
    iconBg: '#d1fae5',
    glyph: WorkflowGlyph,
    badge: <GearBadge cx={163} cy={379} />,
  },
  {
    className: 'hero-n6',
    x: 37, y: 187,
    title: 'CRM',
    subtitle: 'Unified customer data',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: UsersGlyph,
    badge: <CheckBadge cx={163} cy={185} />,
  },
]

const CONNECTORS = [
  'M 270,279 L 270,141',
  'M 333,283 Q 368,240 375,213',
  'M 333,337 Q 368,375 375,407',
  'M 270,341 L 270,479',
  'M 207,337 Q 172,375 165,407',
  'M 207,283 Q 172,240 165,213',
]

// ─── Floating value-prop widgets — framing, no invented usage numbers ─────────

function StatWidget({
  className, x, y, w, accent, label, value, valueSize = 18,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; valueSize?: number
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="56" rx="12" fill="white" fillOpacity="0.97" filter="url(#hero-widget-shadow)" />
      <rect x={x} y={y} width={w} height="56" rx="12" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
      <rect x={x} y={y} width="3.5" height="56" rx="1.75" fill={accent} />
      <text x={x + 16} y={y + 22} fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" fontWeight="500">
        {label}
      </text>
      <text x={x + 16} y={y + 42} fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize={valueSize} fontWeight="800">
        {value}
      </text>
    </g>
  )
}

// ─── Full illustration assembly ───────────────────────────────────────────────

function HeroIllustration() {
  return (
    <figure
      role="img"
      aria-label="Tekmorise platform ecosystem diagram: Tekmorise Platform at the center, connected to WhatsApp Business API, AI Communication, Cloud Telephony, Omnichannel Messaging, Workflow Automation, and CRM — highlighting AI-powered automation, omnichannel reach, and enterprise-grade security"
      className="relative mx-auto w-full max-w-[520px] select-none"
    >
      <svg viewBox="0 0 540 605" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{HERO_DIAGRAM_CSS}</style>

          <linearGradient id="hero-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="hero-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="hero-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="hero-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <filter id="hero-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="hero-dot-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="hero-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="30" />
          </filter>

          <pattern id="hero-dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="hero-arrow" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#818cf8" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow — decorative canvas per ILLUSTRATION_SYSTEM.md §9 */}
        <rect width="540" height="605" fill="url(#hero-dots)" opacity="0.4" />
        <ellipse cx="270" cy="310" rx="150" ry="150" fill="#7c3aed" className="hero-glow" filter="url(#hero-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="hero-ring" cx="270" cy="310" r="128" fill="none" stroke="#a5b4fc" strokeOpacity="0.20" strokeWidth="1.2" strokeDasharray="7 18" />

        {/* Connector spokes — each colored to match the satellite it feeds, arrow points outward from the platform */}
        {CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.7" className="hero-conn" markerEnd="url(#hero-arrow)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered, signals live automated activity */}
        {NODES.map((node, i) => (
          <circle key={node.title} r="4.5" fill={node.accent} className={`hero-p${i + 1}`} filter="url(#hero-dot-glow)" />
        ))}

        {/* Satellite nodes */}
        {NODES.map((node) => (
          <HeroSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "Tekmorise Platform" */}
        <g className="hero-hub">
          <rect x="186" y="279" width="168" height="62" rx="16" fill="url(#hero-hub-grad)" filter="url(#hero-hub-shadow)" />
          <rect x="186" y="279" width="168" height="62" rx="16" fill="url(#hero-hub-shine)" />
          <rect x="186" y="279" width="168" height="62" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <rect x="200" y="290" width="28" height="16" rx="8" fill="rgba(255,255,255,0.22)" />
          <path d="M 208,296.5 h12 M 214,292.5 v8" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          <text x="270" y="304" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="13.5" fontWeight="700" letterSpacing="-0.2">
            Tekmorise
          </text>
          <text x="270" y="322" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" letterSpacing="0.5">
            PLATFORM
          </text>
        </g>

        {/* Floating value-prop widgets — framing, no invented usage numbers */}
        <StatWidget className="hero-w1" x={2} y={6} w={116} accent="#4f46e5" label="Communication" value="AI-Powered" valueSize={14} />
        <StatWidget className="hero-w2" x={422} y={6} w={116} accent="#16a34a" label="Reach" value="Omnichannel" valueSize={13} />
        <StatWidget className="hero-w3" x={170} y={545} w={200} accent="#0ea5e9" label="Infrastructure" value="Secure & Reliable" valueSize={15} />
      </svg>
    </figure>
  )
}

// ─── Trust indicator items ────────────────────────────────────────────────────

const TRUST_ITEMS = [
  'AI-Powered Solutions',
  'Enterprise-Ready Platform',
  'Built for Indian Businesses',
] as const

// ─── Hero Section ─────────────────────────────────────────────────────────────

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white" aria-labelledby="hero-heading">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[640px] w-[640px] rounded-full bg-blue-50/70 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-[440px] w-[440px] rounded-full bg-indigo-50/60 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-x-16 gap-y-16 lg:grid-cols-2">

          {/* ── Left column: content ── */}
          <div className="py-20 lg:py-28">

            {/* Eyebrow badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                AI-Powered Platform
              </span>
            </div>

            {/* H1 — one heading per page, SEO semantic */}
            <h1
              id="hero-heading"
              className="mb-6 text-balance text-4xl font-extrabold tracking-tight text-slate-900 [line-height:1.1] sm:text-5xl xl:text-[3.25rem]"
            >
              AI-Powered Communication & Business Automation{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                for Modern Businesses
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-slate-500">
              Empower your business with intelligent Workflow Automation, modern Website
              Development, AI Solutions, WhatsApp Business API, Cloud Telephony, RCS
              Messaging, Bulk SMS, Bulk E-mail, and CRM — all from one trusted technology
              partner.
            </p>

            {/* CTA buttons */}
            <div className="mb-12 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_4px_14px_rgba(37,99,235,0.35)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Contact Sales
              </Link>
              <Link
                href="/#solutions"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Explore Solutions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {TRUST_ITEMS.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                    <Check className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column: illustration (desktop only) ── */}
          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-20">
            <HeroIllustration />
          </div>

        </div>
      </div>
    </section>
  )
}
