import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Globe,
  Shield,
  Search,
  Smartphone,
  TrendingUp,
  Zap,
  Lightbulb,
  Code2,
  Rocket,
  Palette,
  ShoppingCart,
  MousePointerClick,
  Check,
  Heart,
  GraduationCap,
  Building2,
  ShoppingBag,
  UtensilsCrossed,
  Plane,
  Dumbbell,
  Sparkles,
  BarChart3,
  Factory,
  HardHat,
  Wrench,
  Briefcase,
  RefreshCw,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { constructMetadata } from '@/lib/metadata'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { GradientCta } from '@/components/ui/GradientCta'
import { RelatedSolutions } from '@/components/sections/RelatedSolutions'

// ─── Metadata ─────────────────────────────────────────────────────────────────

const WEBSITE_DEV_SEO = {
  title: 'Website Development Services That Drive Business Growth',
  description:
    'Build modern, fast, SEO-optimized, conversion-focused websites that strengthen your brand, generate quality leads, and grow your business online.',
  canonical: '/website-development',
}

export const metadata: Metadata = constructMetadata(WEBSITE_DEV_SEO)

// ─── Types ────────────────────────────────────────────────────────────────────

type Card = { Icon: LucideIcon; title: string; description: string }
type Step = { Icon: LucideIcon; number: number; title: string; description: string }
type ServiceAlt = {
  Icon: LucideIcon
  accent: string
  title: string
  description: string
  features: string[]
}
type Industry = { Icon: LucideIcon; name: string; description: string }
type PricingPlan = { name: string; subtitle: string; price: string; priceSub: string; features: string[]; ctaLabel: string; isPopular?: boolean }

// ─── Data ─────────────────────────────────────────────────────────────────────

const BENEFITS: Card[] = [
  {
    Icon: Search,
    title: 'SEO Optimized',
    description:
      'Every website is built with technical SEO from day one — clean structure, fast load times, metadata, and schema markup to help you rank higher on Google.',
  },
  {
    Icon: Smartphone,
    title: 'Mobile Responsive',
    description:
      'Your website will look and work perfectly on every device — mobile, tablet, and desktop — delivering a seamless experience to every visitor.',
  },
  {
    Icon: Zap,
    title: 'Fast Loading',
    description:
      'Optimized code, compressed assets, and modern frameworks ensure your website loads in under 2 seconds, reducing bounce rates and improving rankings.',
  },
  {
    Icon: Shield,
    title: 'Secure & Reliable',
    description:
      'SSL certificates, secure hosting, and regular security checks keep your website and customer data protected around the clock without interruption.',
  },
  {
    Icon: TrendingUp,
    title: 'Conversion Focused',
    description:
      'Strategic page layouts, strong calls-to-action, and trust signals guide visitors to take action — turning website traffic into real business leads.',
  },
  {
    Icon: Wrench,
    title: 'Easy to Manage',
    description:
      'Manage your website content without any technical knowledge. Update pages, add blogs, and make changes quickly through a simple, intuitive CMS.',
  },
]

const SERVICES_ALT: ServiceAlt[] = [
  {
    Icon: Globe,
    accent: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    title: 'Business Websites',
    description:
      'Build a credible online presence with a professionally designed website that reflects your brand, communicates your value clearly, and converts visitors into paying customers.',
    features: [
      'Custom branding and design',
      'Contact and inquiry forms',
      'WhatsApp and social media integration',
      'Mobile-first, SEO-ready structure',
    ],
  },
  {
    Icon: Briefcase,
    accent: 'bg-gradient-to-br from-indigo-500 to-violet-600',
    title: 'Corporate Websites',
    description:
      'Establish authority and trust with a multi-page corporate website designed to impress clients, attract talent, and showcase your company\'s expertise at scale.',
    features: [
      'Company, team, and about pages',
      'Services and case study sections',
      'Brand-aligned design system',
      'Investor and partner portals',
    ],
  },
  {
    Icon: MousePointerClick,
    accent: 'bg-gradient-to-br from-sky-500 to-blue-600',
    title: 'Landing Pages',
    description:
      'Launch targeted campaigns with high-converting landing pages built to capture leads, promote products, and drive measurable results from every marketing click.',
    features: [
      'CTA-focused, distraction-free layout',
      'Lead capture and inquiry forms',
      'Fast load times under 1 second',
      'A/B test ready structure',
    ],
  },
  {
    Icon: ShoppingCart,
    accent: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    title: 'E-commerce Websites',
    description:
      'Sell online confidently with a feature-rich e-commerce store — complete with product management, secure checkout, and an intuitive shopping experience that drives sales.',
    features: [
      'Product catalogue with filters',
      'Secure payment gateway integration',
      'Order tracking and management',
      'Mobile shopping experience',
    ],
  },
  {
    Icon: Code2,
    accent: 'bg-gradient-to-br from-violet-500 to-purple-600',
    title: 'Custom Web Applications',
    description:
      'Build powerful web applications tailored to your unique business workflows — from customer portals and dashboards to booking systems and internal management tools.',
    features: [
      'Custom workflows and business logic',
      'API and third-party integrations',
      'Role-based access and permissions',
      'Scalable, maintainable architecture',
    ],
  },
  {
    Icon: RefreshCw,
    accent: 'bg-gradient-to-br from-orange-500 to-amber-600',
    title: 'Website Redesign & Optimization',
    description:
      'Transform your outdated or underperforming website into a modern, fast, SEO-optimized site that better reflects your brand and drives stronger business results.',
    features: [
      'Full UI/UX audit and redesign',
      'Performance and speed optimization',
      'SEO foundation rebuild',
      'CMS migration and content transfer',
    ],
  },
]

const INDUSTRIES: Industry[] = [
  { Icon: Heart, name: 'Healthcare', description: 'Trusted websites for clinics and hospitals to attract and retain patients.' },
  { Icon: GraduationCap, name: 'Education', description: 'Modern websites for schools, colleges, and online learning platforms.' },
  { Icon: Building2, name: 'Real Estate', description: 'Property websites that help agents and developers generate quality leads.' },
  { Icon: ShoppingBag, name: 'Retail', description: 'Branded retail websites that showcase products and drive in-store and online sales.' },
  { Icon: UtensilsCrossed, name: 'Restaurants & Cafés', description: 'Appetizing websites with menus, reservations, and online ordering features.' },
  { Icon: Plane, name: 'Travel & Tourism', description: 'Engaging websites for travel agencies, hotels, and tour operators.' },
  { Icon: Dumbbell, name: 'Gym & Fitness', description: 'Dynamic websites for gyms, fitness studios, and personal trainers.' },
  { Icon: Sparkles, name: 'Beauty Salon & Spa', description: 'Elegant salon websites with booking systems and service showcases.' },
  { Icon: BarChart3, name: 'Finance & Consulting', description: 'Professional websites that build trust and generate qualified enquiries.' },
  { Icon: Factory, name: 'Manufacturing', description: 'Industrial websites that highlight capabilities, products, and certifications.' },
  { Icon: ShoppingCart, name: 'E-commerce', description: 'Full-featured online stores that sell products and scale with your business.' },
  { Icon: HardHat, name: 'Construction', description: 'Strong construction websites that showcase projects and attract new clients.' },
]

const INDUSTRY_ACCENTS: Record<string, string> = {
  'Healthcare': 'bg-gradient-to-br from-rose-400 to-pink-500',
  'Education': 'bg-gradient-to-br from-blue-500 to-indigo-600',
  'Real Estate': 'bg-gradient-to-br from-slate-500 to-slate-700',
  'Retail': 'bg-gradient-to-br from-orange-400 to-amber-500',
  'Restaurants & Cafés': 'bg-gradient-to-br from-amber-500 to-orange-500',
  'Travel & Tourism': 'bg-gradient-to-br from-sky-400 to-cyan-500',
  'Gym & Fitness': 'bg-gradient-to-br from-violet-500 to-indigo-600',
  'Beauty Salon & Spa': 'bg-gradient-to-br from-pink-400 to-rose-400',
  'Finance & Consulting': 'bg-gradient-to-br from-blue-700 to-indigo-800',
  'Manufacturing': 'bg-gradient-to-br from-slate-600 to-zinc-700',
  'E-commerce': 'bg-gradient-to-br from-emerald-500 to-teal-600',
  'Construction': 'bg-gradient-to-br from-amber-600 to-orange-600',
}

const TECHNOLOGIES: { name: string; label: string }[] = [
  { name: 'Next.js', label: 'High Performance' },
  { name: 'React', label: 'Interactive UI' },
  { name: 'Node.js', label: 'Scalable Backend' },
  { name: 'TypeScript', label: 'Type Safe' },
  { name: 'WordPress', label: 'Easy Content Mgmt' },
  { name: 'HTML5', label: 'Web Standards' },
  { name: 'CSS3', label: 'Modern Styling' },
  { name: 'JavaScript', label: 'Dynamic Interactions' },
  { name: 'MySQL', label: 'Reliable Database' },
  { name: 'PostgreSQL', label: 'Advanced Database' },
]

const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Startup',
    subtitle: 'Suitable for startups and small businesses',
    price: '₹4,599',
    priceSub: 'One-time payment',
    ctaLabel: 'Get Started',
    features: [
      'Up to 5 Pages',
      'Responsive Design',
      'Contact Form',
      'Basic SEO Setup',
      'WhatsApp Integration',
      'Google Map Integration',
      'Social Links',
      'Delivery Support',
    ],
  },
  {
    name: 'Growth',
    subtitle: 'Suitable for growing businesses',
    price: '₹9,999',
    priceSub: 'One-time payment',
    isPopular: true,
    ctaLabel: 'Get Started',
    features: [
      '10–12 Pages',
      'Everything in Startup',
      'Blog Setup',
      'Advanced SEO Foundation',
      'Speed Optimization',
      'Lead Generation Forms',
      'CMS Integration',
      'Premium UI Components',
      'Priority Support',
    ],
  },
  {
    name: 'Enterprise',
    subtitle: 'Suitable for large businesses with custom requirements',
    price: 'Custom Quote',
    priceSub: 'Tailored to your requirements',
    ctaLabel: 'Contact Sales',
    features: [
      'Custom Number of Pages',
      'Custom UI/UX',
      'API Integrations',
      'CRM Integration',
      'Workflow Automation Ready',
      'AI Integration Ready',
      'Dedicated Project Support',
    ],
  },
]

const STEPS: Step[] = [
  {
    Icon: Lightbulb,
    number: 1,
    title: 'Requirement Analysis',
    description:
      'We start by understanding your business goals, target audience, and website requirements to define a clear scope, timeline, and project roadmap.',
  },
  {
    Icon: Palette,
    number: 2,
    title: 'UI/UX Design',
    description:
      'Our designers create wireframes and high-fidelity mockups aligned to your brand, ensuring an engaging user experience before a single line of code is written.',
  },
  {
    Icon: Code2,
    number: 3,
    title: 'Development & Testing',
    description:
      'We build your website using modern technologies, rigorously testing across browsers and devices to ensure performance, security, and quality at every step.',
  },
  {
    Icon: Rocket,
    number: 4,
    title: 'Launch & Ongoing Support',
    description:
      'Your website goes live with full deployment and SEO checks. We remain available for updates, optimisations, and ongoing improvements after launch.',
  },
]

// ─── Shared button styles ──────────────────────────────────────────────────────

const btnPrimary = [
  'group inline-flex items-center gap-2 rounded-xl',
  'bg-gradient-to-r from-blue-600 to-indigo-600',
  'px-8 py-4 text-sm font-semibold text-white shadow-sm',
  'transition-all duration-200',
  'hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_6px_20px_rgba(37,99,235,0.40)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
].join(' ')

const btnSecondary = [
  'inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white',
  'px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm',
  'transition-[border-color,box-shadow,color] duration-200',
  'hover:border-blue-300 hover:text-blue-700 hover:shadow-[0_4px_14px_rgba(0,0,0,0.09)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
].join(' ')

// ─── Hero Illustration — "Website Development Platform" Ecosystem Diagram ────
//
// Per .ai/ILLUSTRATION_SYSTEM.md §1/§14/§17: one hub ("Website Development
// Platform") connected to 6 satellites (UI Design, Frontend, Backend, APIs,
// CMS, Analytics). The brief's 8-step lifecycle (planning → design → frontend
// → backend → APIs → testing → deployment → analytics) is told implicitly —
// same pattern established on the homepage and Workflow Automation heroes —
// via 3 stat widgets. Reuses this page's own already-established SEO
// (98/100), Performance (99/100), and load-time (1.2s) figures for brand
// continuity rather than inventing new numbers.

const WD_DIAGRAM_CSS = `
  .wd-n1,.wd-n2,.wd-n3,.wd-n4,.wd-n5,.wd-n6,.wd-hub,.wd-w1,.wd-w2,.wd-w3,.wd-ring{will-change:transform}
  .wd-n1{animation:wd-float 4.2s ease-in-out infinite 0s}
  .wd-n2{animation:wd-float 4.5s ease-in-out infinite .5s}
  .wd-n3{animation:wd-float 4.7s ease-in-out infinite 1s}
  .wd-n4{animation:wd-float 4.1s ease-in-out infinite 1.5s}
  .wd-n5{animation:wd-float 4.6s ease-in-out infinite 2s}
  .wd-n6{animation:wd-float 4.3s ease-in-out infinite 2.5s}
  @keyframes wd-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .wd-hub{animation:wd-hub-float 5.2s ease-in-out infinite}
  @keyframes wd-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .wd-w1{animation:wd-float 4.4s ease-in-out infinite 0s}
  .wd-w2{animation:wd-float 4.6s ease-in-out infinite .7s}
  .wd-w3{animation:wd-float 4.8s ease-in-out infinite 1.4s}
  .wd-ring{transform-origin:240px 280px;animation:wd-ring-spin 20s linear infinite}
  @keyframes wd-ring-spin{to{transform:rotate(360deg)}}
  .wd-ln{stroke-dasharray:5 7;animation:wd-march 1.7s linear infinite}
  @keyframes wd-march{to{stroke-dashoffset:-16}}
  .wd-glow{animation:wd-glow-pulse 3.2s ease-in-out infinite}
  @keyframes wd-glow-pulse{0%,100%{opacity:0.16}50%{opacity:0.46}}
  .wd-p1{offset-path:path('M 240,251 L 240,125');animation:wd-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 0s}
  .wd-p2{offset-path:path('M 300,255 Q 330,220 337,190');animation:wd-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .42s}
  .wd-p3{offset-path:path('M 300,305 Q 330,340 337,370');animation:wd-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite .84s}
  .wd-p4{offset-path:path('M 240,309 L 240,435');animation:wd-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.26s}
  .wd-p5{offset-path:path('M 180,305 Q 150,340 143,370');animation:wd-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 1.68s}
  .wd-p6{offset-path:path('M 180,255 Q 150,220 143,190');animation:wd-pulse 2.5s cubic-bezier(0.4,0,0.6,1) infinite 2.1s}
  @keyframes wd-pulse{0%{offset-distance:0%;opacity:0}14%{opacity:1}80%{opacity:1}100%{offset-distance:100%;opacity:0}}
  @media(prefers-reduced-motion:reduce){
    .wd-n1,.wd-n2,.wd-n3,.wd-n4,.wd-n5,.wd-n6,.wd-hub,.wd-w1,.wd-w2,.wd-w3,.wd-ring{animation:none;will-change:auto}
    .wd-ln{animation:none;stroke-dasharray:none}
    .wd-glow{animation:none;opacity:0.24}
    .wd-p1,.wd-p2,.wd-p3,.wd-p4,.wd-p5,.wd-p6{display:none}
  }
`

type WdNode = {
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

function WdSatelliteNode({ node }: { node: WdNode }) {
  const { x, y, accent, iconBg, title, subtitle, glyph, badge } = node
  const iconCx = x + 22
  const iconCy = y + 25
  return (
    <g className={node.className}>
      <rect x={x} y={y} width="118" height="50" rx="12" fill="white" fillOpacity="0.95" filter="url(#wd-node-shadow)" />
      <rect x={x} y={y} width="118" height="50" rx="12" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1.5" />
      <rect x={x} y={y + 7} width="3" height="36" rx="1.5" fill={accent} />
      <circle cx={iconCx} cy={iconCy} r="10" fill={iconBg} />
      <g transform={`translate(${iconCx}, ${iconCy})`} style={{ color: accent }}>{glyph}</g>
      <text x={x + 40} y={y + 21} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">
        {title}
      </text>
      <text x={x + 40} y={y + 34} fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8">
        {subtitle}
      </text>
      {badge}
    </g>
  )
}

function CloudBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wd-widget-shadow)" />
      <circle r="9" fill="none" stroke="#2563eb" strokeOpacity="0.2" strokeWidth="1" />
      <g fill="#2563eb">
        <circle cx="-2" cy="0.5" r="2" />
        <circle cx="1" cy="-0.8" r="2.4" />
        <circle cx="3" cy="0.5" r="1.8" />
        <rect x="-4" y="0.5" width="9" height="2.2" rx="1.1" />
      </g>
    </g>
  )
}

function CheckBadgeWd({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wd-widget-shadow)" />
      <circle r="9" fill="none" stroke="#059669" strokeOpacity="0.2" strokeWidth="1" />
      <circle r="6" fill="#ecfdf5" />
      <polyline points="-2.8,0.2 -0.9,2.2 3.2,-2.4" fill="none" stroke="#059669" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function DeviceBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="9" fill="white" filter="url(#wd-widget-shadow)" />
      <circle r="9" fill="none" stroke="#db2777" strokeOpacity="0.2" strokeWidth="1" />
      <g fill="none" stroke="#db2777" strokeWidth="1">
        <rect x="-4.5" y="-3.5" width="6.5" height="5" rx="0.8" />
        <rect x="1.5" y="-2" width="3" height="5.5" rx="0.7" />
      </g>
    </g>
  )
}

// ─── Node glyphs — simple line-art, currentColor so one glyph serves every accent ─

const PaletteGlyphWd = (
  <g>
    <circle r="5.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="-2" cy="-2" r="1.1" fill="currentColor" />
    <circle cx="2" cy="-2" r="1.1" fill="currentColor" />
    <circle cx="0" cy="2.2" r="1.1" fill="currentColor" />
  </g>
)

const BrowserGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="-5.5" y="-4.5" width="11" height="9" rx="1.5" />
    <line x1="-5.5" y1="-1.8" x2="5.5" y2="-1.8" />
    <circle cx="-3.8" cy="-3.1" r="0.5" fill="currentColor" strokeWidth="0" />
  </g>
)

const DatabaseGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <ellipse cx="0" cy="-3.3" rx="4.3" ry="1.5" />
    <path d="M -4.3,-3.3 L -4.3,3.3 A 4.3,1.5 0 0 0 4.3,3.3 L 4.3,-3.3" />
    <path d="M -4.3,0 A 4.3,1.5 0 0 0 4.3,0" />
  </g>
)

const LinkGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <path d="M -1,2.2 L -3,4.2 A 2.2,2.2 0 0 1 -6,1.2 L -4,-0.8" />
    <path d="M 1,-2.2 L 3,-4.2 A 2.2,2.2 0 0 1 6,-1.2 L 4,0.8" />
    <line x1="-2.2" y1="1" x2="2.2" y2="-1" />
  </g>
)

const ContentBlocksGlyphWd = (
  <g fill="currentColor">
    <rect x="-5" y="-5" width="10" height="2.6" rx="0.8" />
    <rect x="-5" y="-1" width="7" height="2.6" rx="0.8" />
    <rect x="-5" y="3" width="10" height="2.6" rx="0.8" />
  </g>
)

const BarChartGlyphWd = (
  <g fill="currentColor">
    <rect x="-4.2" y="0.5" width="2.4" height="4.3" rx="0.6" />
    <rect x="-0.8" y="-2.5" width="2.4" height="7.3" rx="0.6" />
    <rect x="2.6" y="-4.5" width="2.4" height="9.3" rx="0.6" />
  </g>
)

// ─── Satellite node definitions (hexagon around the hub, clockwise from top) ──

const WD_NODES: WdNode[] = [
  {
    className: 'wd-n1',
    x: 181, y: 75,
    title: 'UI Design',
    subtitle: 'Wireframes & mockups',
    accent: '#db2777',
    iconBg: '#fce7f3',
    glyph: PaletteGlyphWd,
    badge: <DeviceBadge cx={289} cy={73} />,
  },
  {
    className: 'wd-n2',
    x: 337, y: 165,
    title: 'Frontend',
    subtitle: 'Interactive UI',
    accent: '#2563eb',
    iconBg: '#dbeafe',
    glyph: BrowserGlyphWd,
  },
  {
    className: 'wd-n3',
    x: 337, y: 345,
    title: 'Backend',
    subtitle: 'Data & logic',
    accent: '#4f46e5',
    iconBg: '#e0e7ff',
    glyph: DatabaseGlyphWd,
  },
  {
    className: 'wd-n4',
    x: 181, y: 435,
    title: 'APIs',
    subtitle: 'Connected services',
    accent: '#059669',
    iconBg: '#d1fae5',
    glyph: LinkGlyphWd,
    badge: <CheckBadgeWd cx={289} cy={433} />,
  },
  {
    className: 'wd-n5',
    x: 25, y: 345,
    title: 'CMS',
    subtitle: 'Manage content',
    accent: '#d97706',
    iconBg: '#fef3c7',
    glyph: ContentBlocksGlyphWd,
  },
  {
    className: 'wd-n6',
    x: 25, y: 165,
    title: 'Analytics',
    subtitle: 'Growth tracked',
    accent: '#7c3aed',
    iconBg: '#ede9fe',
    glyph: BarChartGlyphWd,
  },
]

const WD_CONNECTORS = [
  'M 240,251 L 240,125',
  'M 300,255 Q 330,220 337,190',
  'M 300,305 Q 330,340 337,370',
  'M 240,309 L 240,435',
  'M 180,305 Q 150,340 143,370',
  'M 180,255 Q 150,220 143,190',
]

function WdStatWidget({
  className, x, y, w, accent, label, value, trend,
}: {
  className: string; x: number; y: number; w: number; accent: string; label: string; value: string; trend: string
}) {
  return (
    <g className={className}>
      <rect x={x} y={y} width={w} height="50" rx="11" fill="white" fillOpacity="0.97" filter="url(#wd-widget-shadow)" />
      <rect x={x} y={y} width={w} height="50" rx="11" fill="none" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
      <rect x={x} y={y} width="3" height="50" rx="1.5" fill={accent} />
      <text x={x + 14} y={y + 20} fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="8" fontWeight="500">
        {label}
      </text>
      <text x={x + 14} y={y + 38} fill="#1e1b4b" fontFamily="Inter, system-ui, sans-serif" fontSize="16" fontWeight="800">
        {value}
      </text>
      <text x={x + w - 8} y={y + 38} textAnchor="end" fill={accent} fontFamily="Inter, system-ui, sans-serif" fontSize="8" fontWeight="600">
        {trend}
      </text>
    </g>
  )
}

function WdHeroIllustration() {
  return (
    <figure
      role="img"
      aria-label="Website Development Platform ecosystem diagram: the platform at the center, connected to UI Design, Frontend, Backend, APIs, CMS, and Analytics, with live stats for SEO score, performance, and load time"
      className="relative mx-auto w-full max-w-[480px] select-none"
    >
      <svg viewBox="0 0 480 560" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full" aria-hidden="true">
        <defs>
          <style>{WD_DIAGRAM_CSS}</style>

          <linearGradient id="wd-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="wd-hub-shine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="wd-node-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>
          <filter id="wd-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#4f46e5" floodOpacity="0.28" />
          </filter>
          <filter id="wd-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.1" />
          </filter>
          <filter id="wd-dg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="wd-ambient-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>

          <pattern id="wd-dt" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="1" fill="#e2e8f0" />
          </pattern>

          <marker id="wd-arr" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto">
            <polyline points="0,1.5 4,3.5 0,5.5" fill="none" stroke="#818cf8" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>

        {/* Background dot grid + ambient hub glow */}
        <rect width="480" height="560" fill="url(#wd-dt)" opacity="0.4" />
        <ellipse cx="240" cy="280" rx="135" ry="135" fill="#4f46e5" className="wd-glow" filter="url(#wd-ambient-glow)" />

        {/* Slow-rotating dashed ring around the hub */}
        <circle className="wd-ring" cx="240" cy="280" r="112" fill="none" stroke="#a5b4fc" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="7 16" />

        {/* Connector spokes — colored per satellite, arrow points outward from the platform */}
        {WD_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={WD_NODES[i]!.accent} strokeOpacity="0.5" strokeWidth="1.6" className="wd-ln" markerEnd="url(#wd-arr)" />
        ))}

        {/* Traveling pulse dots — one per spoke, staggered */}
        {WD_NODES.map((node, i) => (
          <circle key={node.title} r="4" fill={node.accent} className={`wd-p${i + 1}`} filter="url(#wd-dg)" />
        ))}

        {/* Satellite nodes */}
        {WD_NODES.map((node) => (
          <WdSatelliteNode key={node.title} node={node} />
        ))}

        {/* Hub — "Website Development Platform" */}
        <g className="wd-hub">
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#wd-hub-grad)" filter="url(#wd-hub-shadow)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="url(#wd-hub-shine)" />
          <rect x="165" y="251" width="150" height="58" rx="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <g fill="none" stroke="white" strokeWidth="1.4">
            <rect x="180" y="263" width="16" height="12" rx="2" />
            <line x1="180" y1="267.5" x2="196" y2="267.5" />
          </g>
          <text x="253" y="277" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="12" fontWeight="700" letterSpacing="-0.2">
            Website Dev
          </text>
          <text x="253" y="294" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontFamily="Inter, system-ui, sans-serif" fontSize="9" letterSpacing="0.5">
            PLATFORM
          </text>
          <CloudBadge cx={303} cy={259} />
        </g>

        {/* Floating stat widgets — reuses this page's own established SEO/Performance/Load stats */}
        <WdStatWidget className="wd-w1" x={2} y={4} w={104} accent="#059669" label="SEO Score" value="98" trend="/ 100" />
        <WdStatWidget className="wd-w2" x={374} y={4} w={104} accent="#d97706" label="Performance" value="99" trend="/ 100" />
        <WdStatWidget className="wd-w3" x={150} y={503} w={180} accent="#2563eb" label="Avg Load Time" value="1.2s" trend="Lighthouse" />
      </svg>
    </figure>
  )
}

// ─── "What Is" Visual — simplified concept diagram ────────────────────────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a "What Is X" split-layout section uses
// a simplified single-concept Ecosystem Diagram — one hub, max 3–4
// satellites, no corner widgets. Ties directly to the adjacent copy's own
// framing: "design, build, and maintain" plus visibility/SEO.

const WD_WHATIS_CSS = `
  .wdwi-n1,.wdwi-n2,.wdwi-n3,.wdwi-n4,.wdwi-hub{will-change:transform}
  .wdwi-n1{animation:wdwi-float 4.3s ease-in-out infinite 0s}
  .wdwi-n2{animation:wdwi-float 4.6s ease-in-out infinite .5s}
  .wdwi-n3{animation:wdwi-float 4.4s ease-in-out infinite 1s}
  .wdwi-n4{animation:wdwi-float 4.7s ease-in-out infinite 1.5s}
  @keyframes wdwi-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .wdwi-hub{animation:wdwi-hub-float 5s ease-in-out infinite}
  @keyframes wdwi-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .wdwi-ln{stroke-dasharray:4 6;animation:wdwi-march 1.6s linear infinite}
  @keyframes wdwi-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .wdwi-n1,.wdwi-n2,.wdwi-n3,.wdwi-n4,.wdwi-hub{animation:none;will-change:auto}
    .wdwi-ln{animation:none;stroke-dasharray:none}
  }
`

function WdWhatIsVisual() {
  return (
    <figure
      role="img"
      aria-label="Simplified website platform diagram: the website platform connected to Design, Build, SEO, and Hosting"
      className="flex min-h-[340px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6"
    >
      <svg viewBox="0 0 400 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[380px]" aria-hidden="true">
        <defs>
          <style>{WD_WHATIS_CSS}</style>
          <linearGradient id="wdwi-hub-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <filter id="wdwi-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id="wdwi-hub-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#4f46e5" floodOpacity="0.25" />
          </filter>
        </defs>

        <ellipse cx="200" cy="170" rx="95" ry="95" fill="#eef2ff" opacity="0.6" />

        {/* Connectors */}
        <path d="M 200,147 L 200,67" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wdwi-ln" />
        <path d="M 255,170 L 273,170" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wdwi-ln" />
        <path d="M 200,193 L 200,273" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wdwi-ln" />
        <path d="M 145,170 L 127,170" stroke="#818cf8" strokeWidth="1.5" strokeOpacity="0.55" className="wdwi-ln" />

        {/* Node — Design (top) */}
        <g className="wdwi-n1">
          <rect x="148" y="23" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wdwi-shadow)" />
          <rect x="148" y="23" width="104" height="44" rx="12" fill="none" stroke="#db2777" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="30" width="3" height="30" rx="1.5" fill="#db2777" />
          <circle cx="169" cy="45" r="10" fill="#fce7f3" />
          <circle cx="169" cy="45" r="5.5" fill="none" stroke="#db2777" strokeWidth="1.1" />
          <circle cx="167" cy="43" r="1.1" fill="#db2777" />
          <circle cx="171" cy="43" r="1.1" fill="#db2777" />
          <circle cx="169" cy="47.2" r="1.1" fill="#db2777" />
          <text x="187" y="42" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Design</text>
          <text x="187" y="55" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">UI &amp; UX</text>
        </g>

        {/* Node — Build (right) */}
        <g className="wdwi-n2">
          <rect x="273" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wdwi-shadow)" />
          <rect x="273" y="148" width="104" height="44" rx="12" fill="none" stroke="#2563eb" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="273" y="155" width="3" height="30" rx="1.5" fill="#2563eb" />
          <circle cx="294" cy="170" r="10" fill="#dbeafe" />
          <rect x="288.5" y="164.5" width="11" height="9" rx="1.5" fill="none" stroke="#2563eb" strokeWidth="1.1" />
          <line x1="288.5" y1="167.3" x2="299.5" y2="167.3" stroke="#2563eb" strokeWidth="1.1" />
          <text x="312" y="167" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Build</text>
          <text x="312" y="180" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Built &amp; tested</text>
        </g>

        {/* Node — SEO (bottom) */}
        <g className="wdwi-n3">
          <rect x="148" y="273" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wdwi-shadow)" />
          <rect x="148" y="273" width="104" height="44" rx="12" fill="none" stroke="#059669" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="148" y="280" width="3" height="30" rx="1.5" fill="#059669" />
          <circle cx="169" cy="295" r="10" fill="#d1fae5" />
          <circle cx="167.5" cy="293.5" r="3.4" fill="none" stroke="#059669" strokeWidth="1.1" />
          <line x1="170" y1="296" x2="172.5" y2="298.5" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" />
          <text x="187" y="292" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">SEO</text>
          <text x="187" y="305" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Found on Google</text>
        </g>

        {/* Node — Hosting (left) */}
        <g className="wdwi-n4">
          <rect x="23" y="148" width="104" height="44" rx="12" fill="white" fillOpacity="0.96" filter="url(#wdwi-shadow)" />
          <rect x="23" y="148" width="104" height="44" rx="12" fill="none" stroke="#d97706" strokeOpacity="0.15" strokeWidth="1.2" />
          <rect x="23" y="155" width="3" height="30" rx="1.5" fill="#d97706" />
          <circle cx="44" cy="170" r="10" fill="#fef3c7" />
          <g fill="#d97706">
            <circle cx="42" cy="170.5" r="2" />
            <circle cx="45" cy="169.2" r="2.4" />
            <circle cx="47" cy="170.5" r="1.8" />
            <rect x="40" y="170.5" width="9" height="2.2" rx="1.1" />
          </g>
          <text x="62" y="167" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600">Hosting</text>
          <text x="62" y="180" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Always online</text>
        </g>

        {/* Hub — "Website Platform" */}
        <g className="wdwi-hub">
          <rect x="145" y="147" width="110" height="46" rx="14" fill="url(#wdwi-hub-grad)" filter="url(#wdwi-hub-shadow)" />
          <rect x="145" y="147" width="110" height="46" rx="14" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
          <text x="200" y="167" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="700" letterSpacing="-0.1">
            Website
          </text>
          <text x="200" y="181" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" letterSpacing="0.4">
            PLATFORM
          </text>
        </g>
      </svg>
    </figure>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeader({
  eyebrow,
  headingId,
  heading,
  description,
}: {
  eyebrow: string
  headingId: string
  heading: string
  description: string
}) {
  return (
    <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-20">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
      >
        {heading}
      </h2>
      <p className="text-pretty text-lg leading-relaxed text-slate-600">{description}</p>
    </div>
  )
}

// ─── Benefit card ─────────────────────────────────────────────────────────────

function BenefitCard({ card }: { card: Card }) {
  const { Icon } = card
  return (
    <div
      className={[
        'group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.11)]',
      ].join(' ')}
    >
      <div
        className={[
          'mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          'bg-blue-50 ring-1 ring-blue-100',
          'transition-transform duration-200 group-hover:scale-105',
        ].join(' ')}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-blue-600" />
      </div>
      <h3 className="mb-3 text-[1.0625rem] font-semibold leading-snug text-slate-900">
        {card.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-500">{card.description}</p>
    </div>
  )
}

// ─── Service visuals — one simplified mini-diagram per service ────────────────
// Per .ai/ILLUSTRATION_SYSTEM.md §15: a supporting section illustration stays
// lighter than the hero — one hub, max 3 satellites, no corner widgets. All 6
// share one component + a glyph library (using currentColor) so the page
// isn't shipping 6 bespoke hand-drawn SVGs — only the config differs, and
// each satellite is drawn straight from that service's own `features` list.

const FileTextGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="-4.5" y="-6" width="9" height="12" rx="1.2" />
    <line x1="-2.5" y1="-2.5" x2="2.5" y2="-2.5" />
    <line x1="-2.5" y1="0" x2="2.5" y2="0" />
    <line x1="-2.5" y1="2.5" x2="0.5" y2="2.5" />
  </g>
)

const SmartphoneGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="-3.2" y="-6" width="6.4" height="12" rx="1.4" />
    <line x1="-3.2" y1="3.2" x2="3.2" y2="3.2" />
  </g>
)

const UsersGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="0" cy="-2.6" r="2.3" />
    <path d="M -4.3,4.8 C -4.3,1.3 -2.4,-0.4 0,-0.4 C 2.4,-0.4 4.3,1.3 4.3,4.8" strokeLinecap="round" />
  </g>
)

const UserPlusGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle cx="-1.5" cy="-2.6" r="2" />
    <path d="M -5,4.8 C -5,1.8 -3.4,0.2 -1.5,0.2 C 0.4,0.2 2,1.8 2,4.8" strokeLinecap="round" />
    <line x1="4" y1="-2" x2="4" y2="2" strokeLinecap="round" />
    <line x1="2" y1="0" x2="6" y2="0" strokeLinecap="round" />
  </g>
)

const ZapGlyphWd = <polygon points="1.5,-6 -4,1.5 -0.5,1.5 -1.5,6 4,-1.5 0.5,-1.5" fill="currentColor" />

const LayersGlyphWd = (
  <g stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" fill="none">
    <path d="M 0,-5 L 6,-1.5 L 0,2 L -6,-1.5 Z" />
    <path d="M -6,1 L 0,4.5 L 6,1" />
  </g>
)

const LockGlyphWd = (
  <g fill="none" stroke="currentColor" strokeWidth="1.1">
    <rect x="-4" y="-1" width="8" height="6.5" rx="1.3" />
    <path d="M -2.5,-1 L -2.5,-3 A 2.5,2.5 0 0 1 2.5,-3 L 2.5,-1" />
  </g>
)

const CheckCircleGlyphWd = (
  <g>
    <circle r="5.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
    <polyline points="-2.6,0.2 -0.8,2.2 3,-2.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

const WorkflowGlyphWd = (
  <g fill="currentColor">
    <circle cx="0" cy="-4.5" r="1.5" />
    <circle cx="-4.3" cy="3" r="1.5" />
    <circle cx="4.3" cy="3" r="1.5" />
    <g stroke="currentColor" strokeWidth="1">
      <line x1="0" y1="-4.5" x2="-4.3" y2="3" />
      <line x1="0" y1="-4.5" x2="4.3" y2="3" />
      <line x1="-4.3" y1="3" x2="4.3" y2="3" />
    </g>
  </g>
)

type SvcNode = { label: string; glyph: React.ReactNode; color: string }
type ServiceIllustrationConfig = { hubLabel: string; hubGlyph: React.ReactNode; hubColor: string; satellites: [SvcNode, SvcNode, SvcNode] }

// One config per SERVICES_ALT entry, in the same order.
const SERVICE_ILLUSTRATIONS: ServiceIllustrationConfig[] = [
  {
    hubLabel: 'Business',
    hubGlyph: BrowserGlyphWd,
    hubColor: '#2563eb',
    satellites: [
      { label: 'Branding', glyph: PaletteGlyphWd, color: '#db2777' },
      { label: 'Contact Forms', glyph: FileTextGlyphWd, color: '#059669' },
      { label: 'Mobile Ready', glyph: SmartphoneGlyphWd, color: '#7c3aed' },
    ],
  },
  {
    hubLabel: 'Corporate',
    hubGlyph: UsersGlyphWd,
    hubColor: '#4f46e5',
    satellites: [
      { label: 'Team Pages', glyph: UsersGlyphWd, color: '#2563eb' },
      { label: 'Case Studies', glyph: FileTextGlyphWd, color: '#d97706' },
      { label: 'Brand System', glyph: PaletteGlyphWd, color: '#db2777' },
    ],
  },
  {
    hubLabel: 'Landing',
    hubGlyph: ZapGlyphWd,
    hubColor: '#0284c7',
    satellites: [
      { label: 'Lead Capture', glyph: UserPlusGlyphWd, color: '#4f46e5' },
      { label: 'Fast Load', glyph: ZapGlyphWd, color: '#d97706' },
      { label: 'A/B Testing', glyph: BarChartGlyphWd, color: '#059669' },
    ],
  },
  {
    hubLabel: 'Store',
    hubGlyph: LayersGlyphWd,
    hubColor: '#059669',
    satellites: [
      { label: 'Product Catalog', glyph: LayersGlyphWd, color: '#2563eb' },
      { label: 'Secure Checkout', glyph: LockGlyphWd, color: '#7c3aed' },
      { label: 'Order Tracking', glyph: CheckCircleGlyphWd, color: '#16a34a' },
    ],
  },
  {
    hubLabel: 'Custom App',
    hubGlyph: WorkflowGlyphWd,
    hubColor: '#7c3aed',
    satellites: [
      { label: 'Custom Logic', glyph: WorkflowGlyphWd, color: '#2563eb' },
      { label: 'API Integration', glyph: LinkGlyphWd, color: '#059669' },
      { label: 'Role Access', glyph: LockGlyphWd, color: '#d97706' },
    ],
  },
  {
    hubLabel: 'Redesign',
    hubGlyph: ZapGlyphWd,
    hubColor: '#d97706',
    satellites: [
      { label: 'UX Audit', glyph: PaletteGlyphWd, color: '#db2777' },
      { label: 'Speed Boost', glyph: ZapGlyphWd, color: '#2563eb' },
      { label: 'SEO Rebuild', glyph: BarChartGlyphWd, color: '#059669' },
    ],
  },
]

const SVC_DIAGRAM_CSS = `
  .svc-n1,.svc-n2,.svc-n3,.svc-hub{will-change:transform}
  .svc-n1{animation:svc-float 4.2s ease-in-out infinite 0s}
  .svc-n2{animation:svc-float 4.5s ease-in-out infinite .5s}
  .svc-n3{animation:svc-float 4.4s ease-in-out infinite 1s}
  @keyframes svc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .svc-hub{animation:svc-hub-float 5s ease-in-out infinite}
  @keyframes svc-hub-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .svc-ln{stroke-dasharray:4 6;animation:svc-march 1.6s linear infinite}
  @keyframes svc-march{to{stroke-dashoffset:-16}}
  @media(prefers-reduced-motion:reduce){
    .svc-n1,.svc-n2,.svc-n3,.svc-hub{animation:none;will-change:auto}
    .svc-ln{animation:none;stroke-dasharray:none}
  }
`

const SVC_NODE_POS = [
  { x: 130, y: 29 },   // top
  { x: 217, y: 179 },  // lower-right
  { x: 43, y: 179 },   // lower-left
] as const

const SVC_CONNECTORS = [
  'M 180,153 L 180,66',
  'M 215,193 Q 230,205 243,219',
  'M 145,193 Q 130,205 117,219',
]

function ServiceVisual({ index }: { index: number }) {
  const config = SERVICE_ILLUSTRATIONS[index % SERVICE_ILLUSTRATIONS.length]!
  const uid = `svc${index}`

  return (
    <figure
      role="img"
      aria-label={`${config.hubLabel} website diagram: ${config.hubLabel} connected to ${config.satellites.map((s) => s.label).join(', ')}`}
      className="flex min-h-[300px] w-full items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 lg:min-h-[340px]"
    >
      <svg viewBox="0 0 360 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full max-w-[340px]" aria-hidden="true">
        <defs>
          <style>{SVC_DIAGRAM_CSS}</style>
          <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#1e293b" floodOpacity="0.08" />
          </filter>
          <filter id={`${uid}-hub-shadow`} x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor={config.hubColor} floodOpacity="0.28" />
          </filter>
        </defs>

        <ellipse cx="180" cy="175" rx="85" ry="85" fill={config.hubColor} opacity="0.06" />

        {SVC_CONNECTORS.map((d, i) => (
          <path key={d} d={d} stroke={config.satellites[i]!.color} strokeOpacity="0.5" strokeWidth="1.4" className="svc-ln" />
        ))}

        {config.satellites.map((sat, i) => {
          const pos = SVC_NODE_POS[i]!
          return (
            <g key={sat.label} className={`svc-n${i + 1}`}>
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="white" fillOpacity="0.96" filter={`url(#${uid}-shadow)`} />
              <rect x={pos.x} y={pos.y} width="100" height="42" rx="11" fill="none" stroke={sat.color} strokeOpacity="0.15" strokeWidth="1.1" />
              <rect x={pos.x} y={pos.y + 6} width="2.5" height="30" rx="1.25" fill={sat.color} />
              <circle cx={pos.x + 20} cy={pos.y + 21} r="9.5" fill={sat.color} fillOpacity="0.12" />
              <g transform={`translate(${pos.x + 20}, ${pos.y + 21})`} style={{ color: sat.color }}>
                {sat.glyph}
              </g>
              <text x={pos.x + 38} y={pos.y + 24} fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="600">
                {sat.label}
              </text>
            </g>
          )
        })}

        <g className="svc-hub">
          <rect x="130" y="153" width="100" height="44" rx="13" fill={config.hubColor} filter={`url(#${uid}-hub-shadow)`} />
          <rect x="130" y="153" width="100" height="44" rx="13" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <g transform="translate(150, 175)" style={{ color: 'white' }}>
            {config.hubGlyph}
          </g>
          <text x="190" y="180" textAnchor="middle" fill="white" fontFamily="Inter, system-ui, sans-serif" fontSize="11.5" fontWeight="700">
            {config.hubLabel}
          </text>
        </g>
      </svg>
    </figure>
  )
}

// ─── Step card ────────────────────────────────────────────────────────────────

function StepCard({ step, isLast }: { step: Step; isLast: boolean }) {
  const { Icon } = step
  return (
    <li
      className={[
        'relative flex items-start gap-5',
        'lg:flex-col lg:items-center lg:gap-0 lg:text-center',
        !isLast ? 'pb-12 lg:pb-0' : '',
      ].join(' ')}
    >
      {/* Vertical connector — mobile only */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-6 top-12 h-[calc(100%-3rem)] w-px bg-slate-200 lg:hidden"
        />
      )}

      {/* Step number bubble */}
      <div
        aria-hidden="true"
        className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white shadow-md ring-4 ring-white lg:mb-8"
      >
        {step.number}
      </div>

      {/* Step content card */}
      <div
        className={[
          'group flex flex-1 flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm',
          'transition-[transform,box-shadow,border-color] duration-200 ease-out',
          'hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_12px_32px_rgba(0,0,0,0.10)]',
          'lg:h-full lg:w-full',
        ].join(' ')}
      >
        <div
          aria-hidden="true"
          className={[
            'mb-5 flex h-11 w-11 items-center justify-center rounded-xl',
            'bg-blue-50 ring-1 ring-blue-100',
            'transition-transform duration-200 group-hover:scale-105',
            'lg:mx-auto',
          ].join(' ')}
        >
          <Icon className="h-5 w-5 text-blue-600" />
        </div>
        <h3 className="mb-2.5 text-[1.0625rem] font-semibold leading-snug text-slate-900">
          <span className="sr-only">Step {step.number}: </span>
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-500">{step.description}</p>
      </div>
    </li>
  )
}

// ─── Industry preview card ────────────────────────────────────────────────────

function IndustryMockup({ heroGradient }: { heroGradient: string }) {
  return (
    <div
      aria-hidden="true"
      className="origin-top transition-transform duration-200 ease-out group-hover:scale-[1.04]"
    >
      {/* Browser chrome */}
      <div className="flex h-6 items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-2.5">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-red-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
        </div>
        <div className="ml-1 h-3 flex-1 rounded-full border border-slate-200 bg-white" />
      </div>
      {/* Colored hero */}
      <div className={`${heroGradient} px-3 pb-3 pt-3.5`}>
        <div className="mb-2 flex items-center">
          <div className="h-1.5 w-8 rounded-sm bg-white/40" />
          <div className="ml-auto h-3.5 w-10 rounded-full bg-white/30" />
        </div>
        <div className="mb-1 h-2.5 w-3/4 rounded-sm bg-white/45" />
        <div className="mb-2.5 h-2 w-1/2 rounded-sm bg-white/25" />
        <div className="h-4 w-14 rounded-full bg-white/80" />
      </div>
      {/* Content strip */}
      <div className="flex gap-1.5 bg-white px-2.5 py-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex-1 rounded border border-slate-100 bg-slate-50 p-1.5">
            <div className="mb-1 h-1.5 w-full rounded-sm bg-slate-200" />
            <div className="h-1.5 w-2/3 rounded-sm bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  )
}

function IndustryPreviewCard({ industry }: { industry: Industry }) {
  const { Icon } = industry
  const heroGradient = INDUSTRY_ACCENTS[industry.name] ?? 'bg-gradient-to-br from-indigo-500 to-blue-600'
  return (
    <article
      className={[
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm',
        'transition-[transform,box-shadow,border-color] duration-200 ease-out',
        'hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-[0_16px_40px_rgba(0,0,0,0.11)]',
      ].join(' ')}
    >
      {/* Website thumbnail */}
      <div className="relative overflow-hidden">
        <IndustryMockup heroGradient={heroGradient} />
        <div className="absolute bottom-2 right-2 z-10">
          <span className="inline-flex items-center rounded-full bg-indigo-600/90 px-2 py-0.5 text-[9px] font-semibold text-white shadow-sm backdrop-blur-sm">
            Ready to Customize
          </span>
        </div>
      </div>

      {/* Card info */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2.5">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 ring-1 ring-indigo-100 transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <Icon className="h-4 w-4 text-indigo-600" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900">{industry.name}</h3>
        </div>
        <p className="text-xs leading-relaxed text-slate-500">{industry.description}</p>
      </div>
    </article>
  )
}

// ─── Sections ─────────────────────────────────────────────────────────────────

function WdHeroSection() {
  return (
    <section
      aria-labelledby="wd-hero-heading"
      className="relative flex min-h-[calc(100svh-72px)] flex-col overflow-hidden bg-white"
    >
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-blue-50/60 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-indigo-50/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-6 lg:px-8">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — content */}
          <div className="py-20 lg:py-28">
            {/* Eyebrow badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5">
              <Globe className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Website Development
              </span>
            </div>

            {/* H1 */}
            <h1
              id="wd-hero-heading"
              className="mb-7 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Professional Website Development Services That{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Drive Business Growth
              </span>
            </h1>

            <p className="mb-10 max-w-[52ch] text-lg leading-relaxed text-slate-600 sm:text-xl">
              Build modern, fast, SEO-optimized, and conversion-focused websites that strengthen
              your brand, generate quality leads, and help your business grow online.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className={btnPrimary}>
                Contact Sales
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link href="#wd-how" className={btnSecondary}>
                See How We Build
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
              {['Fast Response', 'Enterprise Support', 'Secure Solutions', 'Scalable Platform'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                    <Check className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — custom browser illustration (hidden on mobile) */}
          <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-20">
            <WdHeroIllustration />
          </div>

        </div>
      </div>
    </section>
  )
}

function WhatIsSection() {
  return (
    <section
      id="wd-what-is"
      aria-labelledby="wd-what-is-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — text */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Overview
              </span>
            </div>

            <h2
              id="wd-what-is-heading"
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
            >
              What is Professional Website Development?
            </h2>

            <div className="space-y-5 text-slate-600">
              <p className="max-w-[52ch] text-base leading-[1.75]">
                Professional website development is the complete process of designing, building, and
                maintaining a website that actively works for your business every day.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.75]">
                A professionally built website does far more than look good — it establishes your
                business credibility, improves your visibility on Google, delivers a seamless
                experience on every mobile device, and turns visitors into leads.
              </p>
              <p className="max-w-[52ch] text-base leading-[1.75]">
                In today&apos;s digital-first world, your website is your most important business
                asset. Whether you need a simple business website or a full e-commerce platform,
                professional development ensures design, speed, SEO, and user experience all work
                together to grow your business.
              </p>
            </div>
          </div>

          {/* Right — visual */}
          <div className="self-stretch">
            <WdWhatIsVisual />
          </div>

        </div>
      </div>
    </section>
  )
}

function KeyBenefitsSection() {
  return (
    <section
      aria-labelledby="wd-benefits-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Key Benefits"
          headingId="wd-benefits-heading"
          heading="Key Benefits"
          description="Every website we build is engineered to perform — helping your business get found, build trust, and convert visitors into long-term customers."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {BENEFITS.map((card, i) => (
            <BenefitCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WebDevServicesSection() {
  return (
    <section
      aria-labelledby="wd-services-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Services"
          headingId="wd-services-heading"
          heading="Our Website Development Services"
          description="From simple business websites to complex web applications, we deliver everything your business needs to succeed online."
        />

        <div className="space-y-20 lg:space-y-28">
          {SERVICES_ALT.map((service, i) => (
            <div
              key={i}
              className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
            >
              {/* Visual — alternates sides on desktop */}
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <ServiceVisual index={i} />
              </div>

              {/* Content */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mb-7 text-base leading-[1.75] text-slate-600">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-slate-700">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50"
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3 text-indigo-600" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IndustriesSection() {
  return (
    <section
      aria-labelledby="wd-industries-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We Serve"
          headingId="wd-industries-heading"
          heading="Industry-Ready Website Solutions"
          description="Launch your business faster with professionally designed website solutions built for different industries."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {INDUSTRIES.map((industry) => (
            <IndustryPreviewCard key={industry.name} industry={industry} />
          ))}
        </div>

      </div>
    </section>
  )
}

function TechnologiesSection() {
  return (
    <section
      aria-labelledby="wd-tech-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Stack"
          headingId="wd-tech-heading"
          heading="Technologies We Build With"
          description="We use industry-leading tools and frameworks to deliver fast, scalable, and maintainable websites."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 lg:gap-5">
          {TECHNOLOGIES.map((tech) => (
            <div
              key={tech.name}
              className={[
                'flex min-h-[88px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-3 py-4',
                'text-center',
                'shadow-[0_2px_8px_rgba(0,0,0,0.06)]',
                'transition-[transform,border-color,box-shadow] duration-200 ease-out',
                'hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_8px_24px_rgba(79,70,229,0.14)]',
              ].join(' ')}
            >
              <span className="text-[0.8125rem] font-bold leading-tight text-slate-700">{tech.name}</span>
              <span className="mt-1 text-[0.6875rem] font-medium leading-tight text-slate-500">{tech.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-8 py-8 text-center shadow-sm">
          <p className="mx-auto max-w-[56ch] text-sm leading-relaxed text-slate-600">
            We always choose the right technology stack based on your business goals, performance
            requirements, and future scalability.
          </p>
        </div>
      </div>
    </section>
  )
}

function PricingSection() {
  return (
    <section
      aria-labelledby="wd-pricing-heading"
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          headingId="wd-pricing-heading"
          heading="Simple & Transparent Pricing"
          description="Choose the right website package for your business."
        />

        <div className="grid grid-cols-1 gap-6 pt-6 lg:grid-cols-3 lg:items-center lg:gap-8">
          {PRICING_PLANS.map((plan) => {
            const isPopular = !!plan.isPopular
            return (
              <div
                key={plan.name}
                className={[
                  'relative flex flex-col rounded-3xl bg-white',
                  isPopular
                    ? 'border-2 border-indigo-500 p-8 lg:p-10 shadow-[0_20px_64px_rgba(79,70,229,0.22)]'
                    : 'border border-slate-200 p-8 shadow-sm',
                ].join(' ')}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-amber-400 px-4 py-1 text-xs font-bold text-slate-900 shadow-md">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="mb-1 text-xl font-bold text-slate-900">{plan.name}</h3>
                  <p className="text-sm text-slate-500">{plan.subtitle}</p>
                </div>

                <div
                  className={[
                    'mb-8 rounded-2xl px-5 py-4 text-center',
                    isPopular ? 'bg-indigo-50/60' : 'bg-slate-50',
                  ].join(' ')}
                >
                  <p
                    className={[
                      'font-extrabold',
                      isPopular ? 'text-3xl text-indigo-600' : 'text-2xl text-slate-900',
                    ].join(' ')}
                  >
                    {plan.price}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{plan.priceSub}</p>
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50"
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3 text-indigo-600" />
                      </span>
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={[
                    'group inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold',
                    'bg-gradient-to-r from-blue-600 to-indigo-600 text-white',
                    'transition-all duration-200',
                    'hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_4px_14px_rgba(37,99,235,0.35)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  {plan.ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

function HowWeBuildSection() {
  return (
    <section
      id="wd-how"
      aria-labelledby="wd-how-heading"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <SectionHeader
          eyebrow="How We Build"
          headingId="wd-how-heading"
          heading="How We Build"
          description="Our structured process ensures every website is delivered on time, on brand, and built to perform from day one."
        />

        <div className="relative">
          {/* Horizontal connector line — desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-slate-200 lg:block"
          />

          <ol className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:items-stretch lg:gap-8">
            {STEPS.map((step, i) => (
              <StepCard key={step.number} step={step} isLast={i === STEPS.length - 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <GradientCta
      id="wd-cta"
      headingId="wd-cta-heading"
      eyebrow="Website Development"
      heading="Ready to Build a Website That Converts?"
      description="Let's create a modern, fast, SEO-optimized website designed to generate leads, represent your brand at its best, and support long-term business growth."
      buttonLabel="Contact Sales"
      buttonHref="/contact"
      secondaryButton={{ label: 'See How We Build', href: '#wd-how' }}
      footnote={
        <Link href="/solutions/ecommerce" className="font-medium text-white underline-offset-2 hover:underline">
          Website development for e-commerce &rarr;
        </Link>
      }
    />
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Products', url: '/products' },
          { name: 'Website Development', url: WEBSITE_DEV_SEO.canonical },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: 'Website Development',
          description: WEBSITE_DEV_SEO.description,
          url: WEBSITE_DEV_SEO.canonical,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Products', href: '/products' }, { label: 'Website Development' }]} />
        <WdHeroSection />
        <RevealSection>
          <WhatIsSection />
        </RevealSection>
        <RevealSection>
          <KeyBenefitsSection />
        </RevealSection>
        <RevealSection>
          <WebDevServicesSection />
        </RevealSection>
        <RevealSection>
          <IndustriesSection />
        </RevealSection>
        <RevealSection>
          <TechnologiesSection />
        </RevealSection>
        <RevealSection>
          <PricingSection />
        </RevealSection>
        <RevealSection>
          <HowWeBuildSection />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={['workflow-automation', 'ai-solutions', 'whatsapp-business-api']} />
        </RevealSection>
        <RevealSection>
          <CTASection />
        </RevealSection>
      </main>
    </>
  )
}
