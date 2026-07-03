/**
 * Category-adaptive featured illustration for blog articles. Replaces the
 * "Featured image placeholder — replace with a CMS asset" box with a
 * lightweight animated Ecosystem Diagram (see .ai/ILLUSTRATION_SYSTEM.md)
 * scaled to a 16:9 banner: one hub node + four satellite nodes, hand-built
 * inline SVG, same medium/motion vocabulary as every other illustration on
 * the site. Swapping `category` swaps icon glyphs, labels, and accent
 * colors only — the composition and animation grammar stay identical.
 */

type GlyphType =
  | 'sparkle'
  | 'networkDots'
  | 'chatBubble'
  | 'checkDouble'
  | 'bell'
  | 'flowPath'
  | 'bolt'
  | 'phoneWave'
  | 'usersPair'
  | 'barsTrend'
  | 'globeLines'
  | 'envelope'

type SatelliteConfig = {
  label: string
  glyph: GlyphType
  color: string
}

type CategoryConfig = {
  hubLabel: string
  hubSublabel: string
  hubGlyph: GlyphType
  hubFrom: string
  hubTo: string
  satellites: [SatelliteConfig, SatelliteConfig, SatelliteConfig, SatelliteConfig]
}

const CATEGORY_CONFIG: Record<string, CategoryConfig> = {
  'AI & Automation': {
    hubLabel: 'AI Core',
    hubSublabel: 'Learning · Adapting · Assisting',
    hubGlyph: 'sparkle',
    hubFrom: '#7c3aed',
    hubTo: '#8b5cf6',
    satellites: [
      { label: 'AI Nodes', glyph: 'networkDots', color: '#8b5cf6' },
      { label: 'Smart Assistant', glyph: 'chatBubble', color: '#6366f1' },
      { label: 'Predictive Insights', glyph: 'barsTrend', color: '#3b82f6' },
      { label: 'Auto-Workflows', glyph: 'flowPath', color: '#10b981' },
    ],
  },
  'WhatsApp Business API': {
    hubLabel: 'WhatsApp Hub',
    hubSublabel: 'Verified · Conversational · Automated',
    hubGlyph: 'chatBubble',
    hubFrom: '#16a34a',
    hubTo: '#25D366',
    satellites: [
      { label: 'Delivery Status', glyph: 'checkDouble', color: '#10b981' },
      { label: 'Broadcast Alerts', glyph: 'bell', color: '#f59e0b' },
      { label: 'Chat Automation', glyph: 'flowPath', color: '#0d9488' },
      { label: 'Multi-Agent Routing', glyph: 'networkDots', color: '#6366f1' },
    ],
  },
  'Workflow Automation': {
    hubLabel: 'Automation Engine',
    hubSublabel: 'Trigger · Route · Resolve',
    hubGlyph: 'flowPath',
    hubFrom: '#059669',
    hubTo: '#10b981',
    satellites: [
      { label: 'Triggers', glyph: 'bolt', color: '#f59e0b' },
      { label: 'Approvals', glyph: 'checkDouble', color: '#10b981' },
      { label: 'Notifications', glyph: 'bell', color: '#f97316' },
      { label: 'Integrations', glyph: 'networkDots', color: '#6366f1' },
    ],
  },
  'Cloud Telephony': {
    hubLabel: 'Voice Core',
    hubSublabel: 'Route · Connect · Resolve',
    hubGlyph: 'phoneWave',
    hubFrom: '#d97706',
    hubTo: '#f59e0b',
    satellites: [
      { label: 'Call Analytics', glyph: 'barsTrend', color: '#f59e0b' },
      { label: 'Smart Routing', glyph: 'flowPath', color: '#3b82f6' },
      { label: 'Callback Alerts', glyph: 'bell', color: '#f97316' },
      { label: 'SMS Updates', glyph: 'chatBubble', color: '#25D366' },
    ],
  },
  CRM: {
    hubLabel: 'Customer Hub',
    hubSublabel: 'Track · Nurture · Grow',
    hubGlyph: 'usersPair',
    hubFrom: '#4f46e5',
    hubTo: '#6366f1',
    satellites: [
      { label: 'Sales Pipeline', glyph: 'barsTrend', color: '#6366f1' },
      { label: 'Email Sync', glyph: 'envelope', color: '#3b82f6' },
      { label: 'Deal Tracking', glyph: 'checkDouble', color: '#10b981' },
      { label: 'Follow-up Reminders', glyph: 'bell', color: '#f59e0b' },
    ],
  },
  'Website Development': {
    hubLabel: 'Web Platform',
    hubSublabel: 'Build · Optimize · Convert',
    hubGlyph: 'globeLines',
    hubFrom: '#0284c7',
    hubTo: '#0ea5e9',
    satellites: [
      { label: 'Site Performance', glyph: 'bolt', color: '#f59e0b' },
      { label: 'SEO Analytics', glyph: 'barsTrend', color: '#0ea5e9' },
      { label: 'Secure Forms', glyph: 'checkDouble', color: '#10b981' },
      { label: 'API Integrations', glyph: 'networkDots', color: '#6366f1' },
    ],
  },
  'Customer Communication': {
    hubLabel: 'Omnichannel Hub',
    hubSublabel: 'One Conversation, Every Channel',
    hubGlyph: 'chatBubble',
    hubFrom: '#2563eb',
    hubTo: '#3b82f6',
    satellites: [
      { label: 'Voice', glyph: 'phoneWave', color: '#f59e0b' },
      { label: 'Email', glyph: 'envelope', color: '#3b82f6' },
      { label: 'WhatsApp', glyph: 'chatBubble', color: '#25D366' },
      { label: 'SMS & RCS', glyph: 'bell', color: '#8b5cf6' },
    ],
  },
  'Industry Insights': {
    hubLabel: 'Insights Core',
    hubSublabel: 'Observe · Compare · Forecast',
    hubGlyph: 'barsTrend',
    hubFrom: '#475569',
    hubTo: '#64748b',
    satellites: [
      { label: 'Market Trends', glyph: 'globeLines', color: '#0ea5e9' },
      { label: 'Benchmarks', glyph: 'networkDots', color: '#6366f1' },
      { label: 'Verified Data', glyph: 'checkDouble', color: '#10b981' },
      { label: 'Growth Signals', glyph: 'flowPath', color: '#f59e0b' },
    ],
  },
}

const DEFAULT_CATEGORY = 'AI & Automation'

function Glyph({ type, cx, cy, color }: { type: GlyphType; cx: number; cy: number; color: string }) {
  switch (type) {
    case 'sparkle':
      return (
        <g fill={color} stroke="none">
          <path
            d={`M ${cx},${cy - 6} L ${cx + 1.6},${cy - 1.6} L ${cx + 6},${cy} L ${cx + 1.6},${cy + 1.6} L ${cx},${cy + 6} L ${cx - 1.6},${cy + 1.6} L ${cx - 6},${cy} L ${cx - 1.6},${cy - 1.6} Z`}
          />
          <circle cx={cx - 8} cy={cy - 6} r="1.3" fillOpacity="0.6" />
          <circle cx={cx + 8} cy={cy + 5.5} r="1" fillOpacity="0.6" />
        </g>
      )
    case 'networkDots':
      return (
        <g>
          <path
            d={`M ${cx - 5},${cy + 4} L ${cx},${cy - 5} L ${cx + 5},${cy + 4} Z`}
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <circle cx={cx} cy={cy - 5} r="2" fill={color} />
          <circle cx={cx - 5} cy={cy + 4} r="2" fill={color} />
          <circle cx={cx + 5} cy={cy + 4} r="2" fill={color} />
        </g>
      )
    case 'chatBubble':
      return (
        <g>
          <path
            d={`M ${cx - 7},${cy - 5} Q ${cx - 7},${cy - 7} ${cx - 5},${cy - 7} L ${cx + 5},${cy - 7} Q ${cx + 7},${cy - 7} ${cx + 7},${cy - 5} L ${cx + 7},${cy + 1} Q ${cx + 7},${cy + 3} ${cx + 5},${cy + 3} L ${cx - 1},${cy + 3} L ${cx - 4},${cy + 6} L ${cx - 3},${cy + 3} L ${cx - 5},${cy + 3} Q ${cx - 7},${cy + 3} ${cx - 7},${cy + 1} Z`}
            fill="none"
            stroke={color}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx={cx - 2.6} cy={cy - 2} r="0.9" fill={color} />
          <circle cx={cx} cy={cy - 2} r="0.9" fill={color} />
          <circle cx={cx + 2.6} cy={cy - 2} r="0.9" fill={color} />
        </g>
      )
    case 'checkDouble':
      return (
        <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${cx - 8},${cy} L ${cx - 5},${cy + 3.5} L ${cx + 1},${cy - 4}`} />
          <path d={`M ${cx - 3},${cy} L ${cx},${cy + 3.5} L ${cx + 6},${cy - 4}`} />
        </g>
      )
    case 'bell':
      return (
        <g>
          <path
            d={`M ${cx - 4.5},${cy + 2} Q ${cx - 5},${cy - 4} ${cx},${cy - 5.5} Q ${cx + 5},${cy - 4} ${cx + 4.5},${cy + 2} L ${cx + 5.5},${cy + 3.5} L ${cx - 5.5},${cy + 3.5} Z`}
            fill="none"
            stroke={color}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d={`M ${cx - 2},${cy + 3.5} Q ${cx - 2},${cy + 5.5} ${cx},${cy + 5.5} Q ${cx + 2},${cy + 5.5} ${cx + 2},${cy + 3.5}`}
            fill="none"
            stroke={color}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy - 6} r="1" fill={color} />
        </g>
      )
    case 'flowPath':
      return (
        <g>
          <circle cx={cx - 7} cy={cy} r="1.8" fill={color} />
          <path
            d={`M ${cx - 5},${cy} L ${cx + 2},${cy - 4}`}
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d={`M ${cx - 5},${cy} L ${cx + 2},${cy + 4}`}
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <circle cx={cx + 4} cy={cy - 4} r="1.6" fill={color} />
          <circle cx={cx + 4} cy={cy + 4} r="1.6" fill={color} />
        </g>
      )
    case 'bolt':
      return (
        <path
          d={`M ${cx + 1.5},${cy - 7} L ${cx - 4},${cy + 1} L ${cx - 0.5},${cy + 1} L ${cx - 1.5},${cy + 7} L ${cx + 4.5},${cy - 1} L ${cx + 1},${cy - 1} Z`}
          fill={color}
        />
      )
    case 'phoneWave':
      return (
        <g>
          <path
            d={`M ${cx - 6},${cy - 4} Q ${cx - 6},${cy - 6} ${cx - 4},${cy - 6} L ${cx - 3},${cy - 6} Q ${cx - 2},${cy - 6} ${cx - 2},${cy - 5} L ${cx - 2},${cy - 3} Q ${cx - 2},${cy - 2} ${cx - 3},${cy - 2} L ${cx - 3.5},${cy - 2} Q ${cx - 3},${cy} ${cx - 1.5},${cy + 1.5} Q ${cx},${cy + 3} ${cx + 2},${cy + 3.5} L ${cx + 2},${cy + 3} Q ${cx + 2},${cy + 2} ${cx + 3},${cy + 2} L ${cx + 5},${cy + 2} Q ${cx + 6},${cy + 2} ${cx + 6},${cy + 3} L ${cx + 6},${cy + 5} Q ${cx + 6},${cy + 7} ${cx + 4},${cy + 7} Q ${cx - 6},${cy + 5} ${cx - 6},${cy - 4} Z`}
            fill={color}
          />
          <path d={`M ${cx + 3},${cy - 6} Q ${cx + 6},${cy - 3} ${cx + 3},${cy}`} fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
        </g>
      )
    case 'usersPair':
      return (
        <g fill={color}>
          <circle cx={cx - 2} cy={cy - 3} r="2.6" />
          <path d={`M ${cx - 6.5},${cy + 5.5} Q ${cx - 6.5},${cy + 1} ${cx - 2},${cy + 1} Q ${cx + 2.5},${cy + 1} ${cx + 2.5},${cy + 5.5}`} />
          <circle cx={cx + 5} cy={cy - 4} r="2" fillOpacity="0.55" />
          <path d={`M ${cx + 1.5},${cy + 5.5} Q ${cx + 1.5},${cy + 2} ${cx + 5},${cy + 2} Q ${cx + 8.2},${cy + 2} ${cx + 8.2},${cy + 5.5}`} fillOpacity="0.55" />
        </g>
      )
    case 'barsTrend':
      return (
        <g>
          <rect x={cx - 7} y={cy} width="3" height="6.5" rx="1" fill={color} fillOpacity="0.55" />
          <rect x={cx - 2} y={cy - 4} width="3" height="10.5" rx="1" fill={color} fillOpacity="0.75" />
          <rect x={cx + 3} y={cy - 7} width="3" height="13.5" rx="1" fill={color} />
          <path
            d={`M ${cx - 7},${cy - 2} L ${cx - 2},${cy - 6} L ${cx + 3},${cy - 9}`}
            fill="none"
            stroke={color}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      )
    case 'globeLines':
      return (
        <g fill="none" stroke={color} strokeWidth="1.2">
          <circle cx={cx} cy={cy} r="7" />
          <path d={`M ${cx - 7},${cy} Q ${cx},${cy - 4} ${cx + 7},${cy}`} strokeOpacity="0.6" />
          <path d={`M ${cx - 7},${cy} Q ${cx},${cy + 4} ${cx + 7},${cy}`} strokeOpacity="0.6" />
          <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} strokeOpacity="0.6" />
        </g>
      )
    case 'envelope':
      return (
        <g fill="none" stroke={color} strokeWidth="1.3" strokeLinejoin="round">
          <rect x={cx - 7.5} y={cy - 5} width="15" height="10.5" rx="1.5" />
          <path d={`M ${cx - 7.5},${cy - 4.3} L ${cx},${cy + 1.5} L ${cx + 7.5},${cy - 4.3}`} strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

function Node({
  x,
  y,
  width,
  height,
  glyph,
  color,
  label,
  className,
}: {
  x: number
  y: number
  width: number
  height: number
  glyph: GlyphType
  color: string
  label: string
  className?: string
}) {
  const iconCx = x + 24
  const iconCy = y + height / 2
  return (
    <g className={className}>
      <rect x={x} y={y} width={width} height={height} rx="12" fill="white" fillOpacity="0.95" filter="url(#bhi-shadow)" />
      <rect x={x} y={y} width="3" height={height} rx="1.5" fill={color} />
      <rect x={x} y={y} width={width} height={height} rx="12" fill="none" stroke={color} strokeOpacity="0.12" strokeWidth="1.3" />
      <circle cx={iconCx} cy={iconCy} r="10" fill={color} fillOpacity="0.12" />
      <Glyph type={glyph} cx={iconCx} cy={iconCy} color={color} />
      <text
        x={x + 42}
        y={iconCy + 4}
        fill="#0f172a"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="12.5"
        fontWeight="600"
      >
        {label}
      </text>
    </g>
  )
}

export function BlogHeroIllustration({ category }: { category: string }) {
  const config = CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG[DEFAULT_CATEGORY]!
  const { hubLabel, hubSublabel, hubGlyph, hubFrom, hubTo, satellites } = config
  const [tl, tr, bl, br] = satellites

  const ariaLabel = `${hubLabel} illustration: ${hubLabel} connected to ${satellites.map((s) => s.label).join(', ')}`

  const hubX = 500
  const hubY = 281
  const hubW = 250
  const hubH = 100

  const nodeW = 196
  const nodeH = 58
  const tlPos = { x: 34, y: 50 }
  const trPos = { x: 770, y: 50 }
  const blPos = { x: 34, y: 454 }
  const brPos = { x: 770, y: 454 }

  return (
    <figure role="img" aria-label={ariaLabel} className="relative aspect-video w-full">
      <style>{`
        @keyframes bhi-dash { to { stroke-dashoffset: -20; } }
        @keyframes bhi-float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes bhi-pulse { 0%, 100% { opacity: 0.16; } 50% { opacity: 0.42; } }
        @keyframes bhi-travel { 0% { offset-distance: 0%; opacity: 0; } 12% { opacity: 1; } 82% { opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }
        .bhi-conn { stroke-dasharray: 5 8; animation: bhi-dash 1.6s linear infinite; }
        .bhi-n1 { animation: bhi-float 4.2s ease-in-out infinite; }
        .bhi-n2 { animation: bhi-float 4.6s ease-in-out infinite 0.45s; }
        .bhi-n3 { animation: bhi-float 4s ease-in-out infinite 0.9s; }
        .bhi-n4 { animation: bhi-float 4.4s ease-in-out infinite 1.35s; }
        .bhi-glow { animation: bhi-pulse 3.2s ease-in-out infinite; }
        .bhi-pulse-dot {
          offset-path: path('M 390,270 Q 300,170 230,112');
          animation: bhi-travel 2.8s cubic-bezier(0.4,0,0.6,1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .bhi-conn, .bhi-n1, .bhi-n2, .bhi-n3, .bhi-n4, .bhi-glow, .bhi-pulse-dot {
            animation: none;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 1000 562"
        width="1000"
        height="562"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bhi-hub-grad" x1={hubX - hubW / 2} y1={hubY - hubH / 2} x2={hubX + hubW / 2} y2={hubY + hubH / 2} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={hubFrom} />
            <stop offset="100%" stopColor={hubTo} />
          </linearGradient>
          <linearGradient id="bhi-hub-shine" x1={hubX - hubW / 2} y1={hubY - hubH / 2} x2={hubX - hubW / 2} y2={hubY - hubH / 2 + 40} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <pattern id="bhi-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="0.9" fill="#e2e8f0" />
          </pattern>
          <filter id="bhi-shadow" x="-10%" y="-10%" width="120%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="bhi-hub-shadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor={hubTo} floodOpacity="0.26" />
          </filter>
        </defs>

        {/* Canvas + ambient background */}
        <rect x="0" y="0" width="1000" height="562" fill="white" />
        <rect x="0" y="0" width="1000" height="562" fill="url(#bhi-dots)" />
        <circle cx="960" cy="40" r="220" fill={hubTo} fillOpacity="0.06" />
        <circle cx="30" cy="530" r="180" fill={tl.color} fillOpacity="0.06" />

        {/* Connectors */}
        <path className="bhi-conn" d="M 390,245 Q 300,160 230,108" stroke={tl.color} strokeWidth="1.6" />
        <path className="bhi-conn" d="M 610,245 Q 700,160 770,108" stroke={tr.color} strokeWidth="1.6" />
        <path className="bhi-conn" d="M 390,317 Q 300,402 230,454" stroke={bl.color} strokeWidth="1.6" />
        <path className="bhi-conn" d="M 610,317 Q 700,402 770,454" stroke={br.color} strokeWidth="1.6" />

        {/* Traveling pulse dot on one connector */}
        <circle className="bhi-pulse-dot" r="3.5" fill={tl.color} style={{ offsetRotate: '0deg' }} />

        {/* Hub glow */}
        <ellipse className="bhi-glow" cx={hubX} cy={hubY} rx="150" ry="90" fill="none" stroke={hubTo} strokeWidth="48" strokeOpacity="0.1" />

        {/* Hub node */}
        <rect x={hubX - hubW / 2} y={hubY - hubH / 2} width={hubW} height={hubH} rx="20" fill="url(#bhi-hub-grad)" filter="url(#bhi-hub-shadow)" />
        <rect x={hubX - hubW / 2} y={hubY - hubH / 2} width={hubW} height={40} rx="20" fill="url(#bhi-hub-shine)" />
        <rect x={hubX - hubW / 2} y={hubY - hubH / 2} width={hubW} height={hubH} rx="20" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

        <circle cx={hubX - hubW / 2 + 32} cy={hubY} r="16" fill="rgba(255,255,255,0.18)" />
        <Glyph type={hubGlyph} cx={hubX - hubW / 2 + 32} cy={hubY} color="white" />

        <text x={hubX + 12} y={hubY - 4} textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="16" fontWeight="700" letterSpacing="-0.2">
          {hubLabel}
        </text>
        <text x={hubX + 12} y={hubY + 16} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5">
          {hubSublabel}
        </text>

        {/* Satellite nodes */}
        <Node className="bhi-n1" x={tlPos.x} y={tlPos.y} width={nodeW} height={nodeH} glyph={tl.glyph} color={tl.color} label={tl.label} />
        <Node className="bhi-n2" x={trPos.x} y={trPos.y} width={nodeW} height={nodeH} glyph={tr.glyph} color={tr.color} label={tr.label} />
        <Node className="bhi-n3" x={blPos.x} y={blPos.y} width={nodeW} height={nodeH} glyph={bl.glyph} color={bl.color} label={bl.label} />
        <Node className="bhi-n4" x={brPos.x} y={brPos.y} width={nodeW} height={nodeH} glyph={br.glyph} color={br.color} label={br.label} />
      </svg>
    </figure>
  )
}
