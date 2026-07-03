export function RetailEcosystemIllustration() {
  return (
    <figure
      role="img"
      aria-label="Retail Commerce Hub ecosystem diagram connecting Customer, Website, WhatsApp, CRM, Order Updates, Telephony, and AI Assistant"
      className="relative flex items-center justify-center"
    >
      <style>{`
        @keyframes retail-dash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes retail-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes retail-pulse {
          0%, 100% { opacity: 0.18; }
          50%       { opacity: 0.46; }
        }
        .retail-conn {
          stroke-dasharray: 5 8;
          animation: retail-dash 1.4s linear infinite;
        }
        .retail-w1 { animation: retail-float 4.0s ease-in-out infinite; }
        .retail-w2 { animation: retail-float 4.4s ease-in-out infinite 0.4s; }
        .retail-w3 { animation: retail-float 3.8s ease-in-out infinite 0.8s; }
        .retail-w4 { animation: retail-float 4.2s ease-in-out infinite 1.2s; }
        .retail-hub-glow { animation: retail-pulse 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .retail-conn, .retail-w1, .retail-w2, .retail-w3, .retail-w4, .retail-hub-glow {
            animation: none;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 560 480"
        width="560"
        height="480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="max-w-full drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          {/* Hub gradient — warm orange-to-amber for retail */}
          <linearGradient id="retail-hub-grad" x1="183" y1="193" x2="377" y2="287" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#f97316" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          {/* Inner shine overlay */}
          <linearGradient id="retail-hub-shine" x1="183" y1="193" x2="183" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* Node shadow */}
          <filter id="retail-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>

          {/* Hub shadow */}
          <filter id="retail-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#f97316" floodOpacity="0.28" />
          </filter>

          {/* Widget shadow */}
          <filter id="retail-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.10" />
          </filter>
        </defs>

        {/* ── Animated Connection Lines ── */}
        {/* Customer (N) ↔ Hub top */}
        <path className="retail-conn" d="M 280,193 L 280,62" stroke="#f97316" strokeWidth="1.6" />
        {/* Hub → Website (NE) */}
        <path className="retail-conn" d="M 337,207 Q 392,157 451,121" stroke="#0ea5e9" strokeWidth="1.6" />
        {/* WhatsApp (E) → Hub */}
        <path className="retail-conn" d="M 376,240 L 420,240" stroke="#25D366" strokeWidth="1.6" />
        {/* Hub → CRM (SE) */}
        <path className="retail-conn" d="M 337,274 Q 392,317 451,358" stroke="#6366f1" strokeWidth="1.6" />
        {/* Hub → Order Notifications (S) */}
        <path className="retail-conn" d="M 280,287 L 280,418" stroke="#f59e0b" strokeWidth="1.6" />
        {/* Cloud Telephony (SW) → Hub */}
        <path className="retail-conn" d="M 223,274 Q 163,317 107,358" stroke="#3b82f6" strokeWidth="1.6" />
        {/* AI Assistant (NW) → Hub */}
        <path className="retail-conn" d="M 223,207 Q 163,157 107,121" stroke="#8b5cf6" strokeWidth="1.6" />

        {/* ── Hub Glow Aura ── */}
        <ellipse
          className="retail-hub-glow"
          cx="280" cy="240" rx="118" ry="70"
          fill="none" stroke="#f97316" strokeWidth="44" strokeOpacity="0.09"
        />

        {/* ── Central Retail Commerce Hub ── */}
        <rect x="183" y="193" width="194" height="94" rx="18"
          fill="url(#retail-hub-grad)" filter="url(#retail-hub-shadow)" />
        <rect x="183" y="193" width="194" height="94" rx="18"
          fill="url(#retail-hub-shine)" />
        <rect x="183" y="193" width="194" height="94" rx="18"
          fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

        {/* Hub badge */}
        <rect x="198" y="204" width="30" height="17" rx="8.5" fill="rgba(255,255,255,0.24)" />
        <text x="213" y="216.5" textAnchor="middle" fill="white"
          fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="0.3">
          RETAIL
        </text>

        {/* Hub label */}
        <text x="280" y="244" textAnchor="middle" fill="white"
          fontFamily="Inter, system-ui, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="-0.2">
          Retail Commerce Hub
        </text>

        {/* Hub subtitle */}
        <text x="280" y="262" textAnchor="middle" fill="rgba(255,255,255,0.65)"
          fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">
          7 touchpoints · Real-time engagement
        </text>

        {/* ── Peripheral Nodes ── */}

        {/* 1. Customer (N) */}
        <rect x="222" y="18" width="116" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="222" y="18" width="3"   height="44" rx="1.5" fill="#f97316" />
        <rect x="222" y="18" width="116" height="44" rx="10" fill="none" stroke="rgba(249,115,22,0.10)" strokeWidth="1.5" />
        <circle cx="241" cy="40" r="8" fill="#fff7ed" />
        {/* Shopping bag icon */}
        <path d="M 237,43 L 237,36 Q 237,35 238,35 L 244,35 Q 245,35 245,36 L 245,43 Q 245,44.5 244,44.5 L 238,44.5 Q 237,44.5 237,43 Z"
          fill="none" stroke="#f97316" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M 239,35 Q 239,32 241,32 Q 243,32 243,35"
          fill="none" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" />
        <text x="255" y="36" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Customer</text>
        <text x="255" y="50" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Retail shopper</text>

        {/* 2. Website (NE) */}
        <rect x="391" y="78" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="391" y="78" width="3"   height="44" rx="1.5" fill="#0ea5e9" />
        <rect x="391" y="78" width="118" height="44" rx="10" fill="none" stroke="rgba(14,165,233,0.10)" strokeWidth="1.5" />
        <circle cx="410" cy="100" r="8" fill="#f0f9ff" />
        {/* Globe icon */}
        <circle cx="410" cy="100" r="5.5" fill="none" stroke="#0ea5e9" strokeWidth="1.3" />
        <path d="M 404.5,100 Q 410,96.5 415.5,100" fill="none" stroke="#0ea5e9" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M 404.5,100 Q 410,103.5 415.5,100" fill="none" stroke="#0ea5e9" strokeWidth="1.1" strokeLinecap="round" />
        <line x1="404.5" y1="100" x2="415.5" y2="100" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.5" />
        <line x1="410" y1="94.5" x2="410" y2="105.5" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.5" />
        <text x="423" y="96"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Website</text>
        <text x="423" y="110" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Product discovery</text>

        {/* 3. WhatsApp (E) */}
        <rect x="420" y="218" width="110" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="420" y="218" width="3"   height="44" rx="1.5" fill="#25D366" />
        <rect x="420" y="218" width="110" height="44" rx="10" fill="none" stroke="rgba(37,211,102,0.10)" strokeWidth="1.5" />
        <circle cx="438" cy="240" r="8" fill="#f0fdf4" />
        {/* WhatsApp icon */}
        <circle cx="438" cy="240" r="6" fill="none" stroke="#25D366" strokeWidth="1.3" />
        <path d="M 433,244 L 432,247 L 435,245 Q 438,247 441,245 Q 444,242 442,238 Q 440,234 436,236 Q 432,238 433,244 Z"
          fill="none" stroke="#25D366" strokeWidth="1.1" strokeLinejoin="round" />
        <text x="452" y="236" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">WhatsApp</text>
        <text x="452" y="250" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Business API</text>

        {/* 4. CRM (SE) */}
        <rect x="391" y="358" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="391" y="358" width="3"   height="44" rx="1.5" fill="#6366f1" />
        <rect x="391" y="358" width="118" height="44" rx="10" fill="none" stroke="rgba(99,102,241,0.10)" strokeWidth="1.5" />
        <circle cx="410" cy="380" r="8" fill="#eef2ff" />
        {/* Users icon */}
        <circle cx="408" cy="377" r="2.8" fill="#6366f1" />
        <path d="M 402.5,384.5 Q 402.5,381 408,381 Q 413.5,381 413.5,384.5" fill="#6366f1" />
        <circle cx="414" cy="376" r="2" fill="#6366f1" fillOpacity="0.5" />
        <text x="423" y="376" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">CRM</text>
        <text x="423" y="390" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Customer data</text>

        {/* 5. Order Notifications (S) */}
        <rect x="222" y="418" width="116" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="222" y="418" width="3"   height="44" rx="1.5" fill="#f59e0b" />
        <rect x="222" y="418" width="116" height="44" rx="10" fill="none" stroke="rgba(245,158,11,0.10)" strokeWidth="1.5" />
        <circle cx="241" cy="440" r="8" fill="#fffbeb" />
        {/* Bell icon */}
        <path d="M 237.5,441 Q 237,436 241,435 Q 245,436 244.5,441 L 245.5,442.5 L 236.5,442.5 Z"
          fill="none" stroke="#f59e0b" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M 239.5,442.5 Q 239.5,444.5 241,444.5 Q 242.5,444.5 242.5,442.5"
          fill="none" stroke="#f59e0b" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="241" cy="434.5" r="1.2" fill="#f59e0b" />
        <text x="255" y="436" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Order Updates</text>
        <text x="255" y="450" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Real-time alerts</text>

        {/* 6. Cloud Telephony (SW) */}
        <rect x="51" y="358" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="51" y="358" width="3"   height="44" rx="1.5" fill="#3b82f6" />
        <rect x="51" y="358" width="118" height="44" rx="10" fill="none" stroke="rgba(59,130,246,0.10)" strokeWidth="1.5" />
        <circle cx="69" cy="380" r="8" fill="#eff6ff" />
        {/* Phone icon */}
        <path d="M 64,376 Q 64,374 66,374 L 67,374 Q 68,374 68,375 L 68,377 Q 68,378 67,378 L 66.5,378 Q 67,380 68.5,381.5 Q 70,383 72,383.5 L 72,383 Q 72,382 73,382 L 75,382 Q 76,382 76,383 L 76,384 Q 76,386 74,386 Q 64,384 64,376 Z"
          fill="#3b82f6" />
        <text x="83" y="376" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Telephony</text>
        <text x="83" y="390" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Customer support</text>

        {/* 7. AI Assistant (NW) */}
        <rect x="51" y="78" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#retail-shadow)" />
        <rect x="51" y="78" width="3"   height="44" rx="1.5" fill="#8b5cf6" />
        <rect x="51" y="78" width="118" height="44" rx="10" fill="none" stroke="rgba(139,92,246,0.10)" strokeWidth="1.5" />
        <circle cx="69" cy="100" r="8" fill="#f5f3ff" />
        {/* Sparkles icon */}
        <path d="M 69,97 L 70.1,93.5 L 71.2,97 L 74.5,98 L 71.2,99 L 70.1,102.5 L 69,99 L 65.5,98 Z"
          fill="#8b5cf6" />
        <circle cx="63" cy="93" r="1.4" fill="#8b5cf6" fillOpacity="0.65" />
        <circle cx="77" cy="104" r="1.1" fill="#8b5cf6" fillOpacity="0.65" />
        <text x="83" y="96"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">AI Assistant</text>
        <text x="83" y="110" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">24/7 shopping help</text>

        {/* ── Floating Stat Widgets ── */}

        {/* W1 — Cart Recovery (top-left) */}
        <g className="retail-w1">
          <rect x="4" y="4" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#retail-widget-shadow)" />
          <rect x="4" y="4" width="4.5" height="72" rx="2.25" fill="#f97316" />
          <rect x="4" y="4" width="142" height="72" rx="13" fill="none" stroke="rgba(249,115,22,0.14)" strokeWidth="1.2" />
          <rect x="5" y="5" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="21" cy="21" r="5.5" fill="#fff7ed" />
          <path d="M 17,22 L 17,19 Q 17,18 18,18 L 24,18 Q 25,18 25,19 L 25,22 Q 25,23 24,23 L 18,23 Q 17,23 17,22 Z"
            fill="none" stroke="#f97316" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M 19,18 Q 19,16.5 21,16.5 Q 23,16.5 23,18"
            fill="none" stroke="#f97316" strokeWidth="1.1" strokeLinecap="round" />
          <text x="32" y="25"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Cart Recovery Rate</text>
          <text x="13" y="51"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="23" fontWeight="800">34<tspan fontSize="14" fontWeight="600">%</tspan></text>
          <text x="13" y="66"  fill="#f97316" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">↑ vs industry average</text>
        </g>

        {/* W2 — Response Time (top-right) */}
        <g className="retail-w2">
          <rect x="414" y="4" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#retail-widget-shadow)" />
          <rect x="414" y="4" width="4.5" height="72" rx="2.25" fill="#0d9488" />
          <rect x="414" y="4" width="142" height="72" rx="13" fill="none" stroke="rgba(13,148,136,0.14)" strokeWidth="1.2" />
          <rect x="415" y="5" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="431" cy="21" r="5.5" fill="#ccfbf1" />
          <circle cx="431" cy="21" r="3.8" fill="none" stroke="#0d9488" strokeWidth="1.3" />
          <path d="M 431,17.5 L 431,21 L 433.5,23" fill="none" stroke="#0d9488" strokeWidth="1.1" strokeLinecap="round" />
          <text x="443" y="25"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Avg Response Time</text>
          <text x="423" y="51"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="23" fontWeight="800">2.1<tspan fontSize="12" fontWeight="600">s</tspan></text>
          <text x="423" y="66"  fill="#0d9488" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">↓ 74% vs phone queue</text>
        </g>

        {/* W3 — Customer Retention (bottom-left) */}
        <g className="retail-w3">
          <rect x="4" y="404" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#retail-widget-shadow)" />
          <rect x="4" y="404" width="4.5" height="72" rx="2.25" fill="#7c3aed" />
          <rect x="4" y="404" width="142" height="72" rx="13" fill="none" stroke="rgba(124,58,237,0.14)" strokeWidth="1.2" />
          <rect x="5" y="405" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="21" cy="421" r="5.5" fill="#ede9fe" />
          <path d="M 17.5,424 Q 17.5,419 21,419 Q 24.5,419 24.5,424" fill="#7c3aed" fillOpacity="0.9" />
          <circle cx="21" cy="417" r="2.5" fill="#7c3aed" />
          <text x="32" y="425"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Customer Retention</text>
          <text x="13" y="451"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="23" fontWeight="800">+28<tspan fontSize="14" fontWeight="600">%</tspan></text>
          <text x="13" y="466"  fill="#7c3aed" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Repeat purchase rate</text>
        </g>

        {/* W4 — Delivery Notification Rate (bottom-right) */}
        <g className="retail-w4">
          <rect x="414" y="404" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#retail-widget-shadow)" />
          <rect x="414" y="404" width="4.5" height="72" rx="2.25" fill="#10b981" />
          <rect x="414" y="404" width="142" height="72" rx="13" fill="none" stroke="rgba(16,185,129,0.14)" strokeWidth="1.2" />
          <rect x="415" y="405" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="431" cy="421" r="5.5" fill="#d1fae5" />
          <path d="M 428,421 L 430,423 L 435,418" fill="none" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="443" y="425"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Delivery Update Rate</text>
          <text x="423" y="451"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="23" fontWeight="800">99.2<tspan fontSize="12" fontWeight="600">%</tspan></text>
          <text x="423" y="466"  fill="#10b981" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Message delivery success</text>
        </g>
      </svg>
    </figure>
  )
}
