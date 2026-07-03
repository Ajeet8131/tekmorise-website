export function EcommerceEcosystemIllustration() {
  return (
    <figure
      role="img"
      aria-label="Digital Commerce Hub ecosystem diagram connecting Shopper, Cart Recovery, WhatsApp, CRM, Order Updates, Telephony, and AI Assistant"
      className="relative flex items-center justify-center"
    >
      <style>{`
        @keyframes ecom-dash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes ecom-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes ecom-pulse {
          0%, 100% { opacity: 0.18; }
          50%       { opacity: 0.46; }
        }
        .ecom-conn {
          stroke-dasharray: 5 8;
          animation: ecom-dash 1.4s linear infinite;
        }
        .ecom-w1 { animation: ecom-float 4.0s ease-in-out infinite; }
        .ecom-w2 { animation: ecom-float 4.4s ease-in-out infinite 0.4s; }
        .ecom-w3 { animation: ecom-float 3.8s ease-in-out infinite 0.8s; }
        .ecom-w4 { animation: ecom-float 4.2s ease-in-out infinite 1.2s; }
        .ecom-hub-glow { animation: ecom-pulse 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ecom-conn, .ecom-w1, .ecom-w2, .ecom-w3, .ecom-w4, .ecom-hub-glow {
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
          {/* Hub gradient — fuchsia-to-purple for e-commerce */}
          <linearGradient id="ecom-hub-grad" x1="183" y1="193" x2="377" y2="287" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#d946ef" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          {/* Inner shine overlay */}
          <linearGradient id="ecom-hub-shine" x1="183" y1="193" x2="183" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* Node shadow */}
          <filter id="ecom-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
          </filter>

          {/* Hub shadow */}
          <filter id="ecom-hub-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="#d946ef" floodOpacity="0.28" />
          </filter>

          {/* Widget shadow */}
          <filter id="ecom-widget-shadow" x="-12%" y="-12%" width="124%" height="136%">
            <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.10" />
          </filter>
        </defs>

        {/* ── Animated Connection Lines ── */}
        {/* Shopper (N) ↔ Hub top */}
        <path className="ecom-conn" d="M 280,193 L 280,62" stroke="#d946ef" strokeWidth="1.6" />
        {/* Hub → Cart Recovery (NE) */}
        <path className="ecom-conn" d="M 337,207 Q 392,157 451,121" stroke="#0ea5e9" strokeWidth="1.6" />
        {/* WhatsApp (E) → Hub */}
        <path className="ecom-conn" d="M 376,240 L 420,240" stroke="#25D366" strokeWidth="1.6" />
        {/* Hub → CRM (SE) */}
        <path className="ecom-conn" d="M 337,274 Q 392,317 451,358" stroke="#6366f1" strokeWidth="1.6" />
        {/* Hub → Order Updates (S) */}
        <path className="ecom-conn" d="M 280,287 L 280,418" stroke="#9333ea" strokeWidth="1.6" />
        {/* Cloud Telephony (SW) → Hub */}
        <path className="ecom-conn" d="M 223,274 Q 163,317 107,358" stroke="#3b82f6" strokeWidth="1.6" />
        {/* AI Assistant (NW) → Hub */}
        <path className="ecom-conn" d="M 223,207 Q 163,157 107,121" stroke="#8b5cf6" strokeWidth="1.6" />

        {/* ── Hub Glow Aura ── */}
        <ellipse
          className="ecom-hub-glow"
          cx="280" cy="240" rx="118" ry="70"
          fill="none" stroke="#d946ef" strokeWidth="44" strokeOpacity="0.09"
        />

        {/* ── Central Digital Commerce Hub ── */}
        <rect x="183" y="193" width="194" height="94" rx="18"
          fill="url(#ecom-hub-grad)" filter="url(#ecom-hub-shadow)" />
        <rect x="183" y="193" width="194" height="94" rx="18"
          fill="url(#ecom-hub-shine)" />
        <rect x="183" y="193" width="194" height="94" rx="18"
          fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />

        {/* Hub badge */}
        <rect x="198" y="204" width="58" height="17" rx="8.5" fill="rgba(255,255,255,0.24)" />
        <text x="227" y="216.5" textAnchor="middle" fill="white"
          fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="700" letterSpacing="0.3">
          E-COMMERCE
        </text>

        {/* Hub label */}
        <text x="280" y="244" textAnchor="middle" fill="white"
          fontFamily="Inter, system-ui, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="-0.2">
          Digital Commerce Hub
        </text>

        {/* Hub subtitle */}
        <text x="280" y="262" textAnchor="middle" fill="rgba(255,255,255,0.65)"
          fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">
          7 touchpoints · Cart-to-checkout journey
        </text>

        {/* ── Peripheral Nodes ── */}

        {/* 1. Shopper (N) */}
        <rect x="222" y="18" width="116" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
        <rect x="222" y="18" width="3"   height="44" rx="1.5" fill="#d946ef" />
        <rect x="222" y="18" width="116" height="44" rx="10" fill="none" stroke="rgba(217,70,239,0.10)" strokeWidth="1.5" />
        <circle cx="241" cy="40" r="8" fill="#fdf4ff" />
        {/* User icon */}
        <circle cx="241" cy="37" r="2.8" fill="#d946ef" />
        <path d="M 235.5,44.5 Q 235.5,41 241,41 Q 246.5,41 246.5,44.5" fill="#d946ef" />
        <text x="255" y="36" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Shopper</text>
        <text x="255" y="50" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Online buyer</text>

        {/* 2. Cart Recovery (NE) */}
        <rect x="391" y="78" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
        <rect x="391" y="78" width="3"   height="44" rx="1.5" fill="#0ea5e9" />
        <rect x="391" y="78" width="118" height="44" rx="10" fill="none" stroke="rgba(14,165,233,0.10)" strokeWidth="1.5" />
        <circle cx="410" cy="100" r="8" fill="#f0f9ff" />
        {/* Cart icon */}
        <path d="M 405.5,96.5 L 407,96.5 L 408.5,103 L 414,103" fill="none" stroke="#0ea5e9" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 408.5,99.5 L 414.5,99.5 L 413.5,103 L 409.5,103 Z" fill="none" stroke="#0ea5e9" strokeWidth="1.1" strokeLinejoin="round" />
        <circle cx="409.5" cy="105" r="0.9" fill="#0ea5e9" />
        <circle cx="413" cy="105" r="0.9" fill="#0ea5e9" />
        <text x="423" y="96"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Cart Recovery</text>
        <text x="423" y="110" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Abandoned cart alerts</text>

        {/* 3. WhatsApp (E) */}
        <rect x="420" y="218" width="110" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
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
        <rect x="391" y="358" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
        <rect x="391" y="358" width="3"   height="44" rx="1.5" fill="#6366f1" />
        <rect x="391" y="358" width="118" height="44" rx="10" fill="none" stroke="rgba(99,102,241,0.10)" strokeWidth="1.5" />
        <circle cx="410" cy="380" r="8" fill="#eef2ff" />
        {/* Users icon */}
        <circle cx="408" cy="377" r="2.8" fill="#6366f1" />
        <path d="M 402.5,384.5 Q 402.5,381 408,381 Q 413.5,381 413.5,384.5" fill="#6366f1" />
        <circle cx="414" cy="376" r="2" fill="#6366f1" fillOpacity="0.5" />
        <text x="423" y="376" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">CRM</text>
        <text x="423" y="390" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Purchase history</text>

        {/* 5. Order Updates (S) */}
        <rect x="222" y="418" width="116" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
        <rect x="222" y="418" width="3"   height="44" rx="1.5" fill="#9333ea" />
        <rect x="222" y="418" width="116" height="44" rx="10" fill="none" stroke="rgba(147,51,234,0.10)" strokeWidth="1.5" />
        <circle cx="241" cy="440" r="8" fill="#faf5ff" />
        {/* Bell icon */}
        <path d="M 237.5,441 Q 237,436 241,435 Q 245,436 244.5,441 L 245.5,442.5 L 236.5,442.5 Z"
          fill="none" stroke="#9333ea" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M 239.5,442.5 Q 239.5,444.5 241,444.5 Q 242.5,444.5 242.5,442.5"
          fill="none" stroke="#9333ea" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="241" cy="434.5" r="1.2" fill="#9333ea" />
        <text x="255" y="436" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Order Updates</text>
        <text x="255" y="450" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Confirmation &amp; shipping</text>

        {/* 6. Cloud Telephony (SW) */}
        <rect x="51" y="358" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
        <rect x="51" y="358" width="3"   height="44" rx="1.5" fill="#3b82f6" />
        <rect x="51" y="358" width="118" height="44" rx="10" fill="none" stroke="rgba(59,130,246,0.10)" strokeWidth="1.5" />
        <circle cx="69" cy="380" r="8" fill="#eff6ff" />
        {/* Phone icon */}
        <path d="M 64,376 Q 64,374 66,374 L 67,374 Q 68,374 68,375 L 68,377 Q 68,378 67,378 L 66.5,378 Q 67,380 68.5,381.5 Q 70,383 72,383.5 L 72,383 Q 72,382 73,382 L 75,382 Q 76,382 76,383 L 76,384 Q 76,386 74,386 Q 64,384 64,376 Z"
          fill="#3b82f6" />
        <text x="83" y="376" fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">Telephony</text>
        <text x="83" y="390" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Support helpline</text>

        {/* 7. AI Assistant (NW) */}
        <rect x="51" y="78" width="118" height="44" rx="10" fill="white" fillOpacity="0.95" filter="url(#ecom-shadow)" />
        <rect x="51" y="78" width="3"   height="44" rx="1.5" fill="#8b5cf6" />
        <rect x="51" y="78" width="118" height="44" rx="10" fill="none" stroke="rgba(139,92,246,0.10)" strokeWidth="1.5" />
        <circle cx="69" cy="100" r="8" fill="#f5f3ff" />
        {/* Sparkles icon */}
        <path d="M 69,97 L 70.1,93.5 L 71.2,97 L 74.5,98 L 71.2,99 L 70.1,102.5 L 69,99 L 65.5,98 Z"
          fill="#8b5cf6" />
        <circle cx="63" cy="93" r="1.4" fill="#8b5cf6" fillOpacity="0.65" />
        <circle cx="77" cy="104" r="1.1" fill="#8b5cf6" fillOpacity="0.65" />
        <text x="83" y="96"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="10" fontWeight="600">AI Assistant</text>
        <text x="83" y="110" fill="#94a3b8" fontFamily="Inter, system-ui, sans-serif" fontSize="8.5">Product recommendations</text>

        {/* ── Floating Capability Widgets (qualitative — no invented figures) ── */}

        {/* W1 — Cart Recovery (top-left) */}
        <g className="ecom-w1">
          <rect x="4" y="4" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#ecom-widget-shadow)" />
          <rect x="4" y="4" width="4.5" height="72" rx="2.25" fill="#d946ef" />
          <rect x="4" y="4" width="142" height="72" rx="13" fill="none" stroke="rgba(217,70,239,0.14)" strokeWidth="1.2" />
          <rect x="5" y="5" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="21" cy="24" r="7" fill="#fdf4ff" />
          <path d="M 17.5,25 Q 17,20 21,19 Q 25,20 24.5,25 L 25.5,26.5 L 16.5,26.5 Z"
            fill="none" stroke="#d946ef" strokeWidth="1.2" strokeLinejoin="round" />
          <text x="34" y="21"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Cart Recovery</text>
          <text x="13" y="51"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Automated Alerts</text>
          <text x="13" y="66"  fill="#d946ef" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Abandoned cart follow-ups</text>
        </g>

        {/* W2 — Support Availability (top-right) */}
        <g className="ecom-w2">
          <rect x="414" y="4" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#ecom-widget-shadow)" />
          <rect x="414" y="4" width="4.5" height="72" rx="2.25" fill="#0d9488" />
          <rect x="414" y="4" width="142" height="72" rx="13" fill="none" stroke="rgba(13,148,136,0.14)" strokeWidth="1.2" />
          <rect x="415" y="5" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="431" cy="24" r="7" fill="#ccfbf1" />
          <circle cx="431" cy="24" r="4.8" fill="none" stroke="#0d9488" strokeWidth="1.3" />
          <path d="M 431,20.5 L 431,24 L 433.5,26" fill="none" stroke="#0d9488" strokeWidth="1.1" strokeLinecap="round" />
          <text x="443" y="21"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Support Availability</text>
          <text x="423" y="51"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">24/7 AI Assisted</text>
          <text x="423" y="66"  fill="#0d9488" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Product &amp; order queries</text>
        </g>

        {/* W3 — Product Discovery (bottom-left) */}
        <g className="ecom-w3">
          <rect x="4" y="404" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#ecom-widget-shadow)" />
          <rect x="4" y="404" width="4.5" height="72" rx="2.25" fill="#8b5cf6" />
          <rect x="4" y="404" width="142" height="72" rx="13" fill="none" stroke="rgba(139,92,246,0.14)" strokeWidth="1.2" />
          <rect x="5" y="405" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="21" cy="424" r="7" fill="#f5f3ff" />
          <path d="M 21,420.5 L 22,423 L 24.5,423.5 L 22.5,425.3 L 23,428 L 21,426.5 L 19,428 L 19.5,425.3 L 17.5,423.5 L 20,423 Z"
            fill="#8b5cf6" />
          <text x="34" y="421"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Product Discovery</text>
          <text x="13" y="451"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Smart Suggestions</text>
          <text x="13" y="466"  fill="#8b5cf6" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Based on browsing history</text>
        </g>

        {/* W4 — Order Updates (bottom-right) */}
        <g className="ecom-w4">
          <rect x="414" y="404" width="142" height="72" rx="13" fill="white" fillOpacity="0.93" filter="url(#ecom-widget-shadow)" />
          <rect x="414" y="404" width="4.5" height="72" rx="2.25" fill="#10b981" />
          <rect x="414" y="404" width="142" height="72" rx="13" fill="none" stroke="rgba(16,185,129,0.14)" strokeWidth="1.2" />
          <rect x="415" y="405" width="140" height="3" rx="1.5" fill="rgba(255,255,255,0.70)" />
          <circle cx="431" cy="424" r="7" fill="#d1fae5" />
          <path d="M 428,424 L 430,426 L 435,421" fill="none" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="443" y="421"  fill="#64748b" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="500">Order Updates</text>
          <text x="423" y="451"  fill="#0f172a" fontFamily="Inter, system-ui, sans-serif" fontSize="14" fontWeight="800">Status Tracking</text>
          <text x="423" y="466"  fill="#10b981" fontFamily="Inter, system-ui, sans-serif" fontSize="7.5" fontWeight="600">Confirmation to delivery</text>
        </g>
      </svg>
    </figure>
  )
}
