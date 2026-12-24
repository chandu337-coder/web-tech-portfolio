export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 520 400" className="w-full h-auto max-w-md mx-auto drop-shadow-sm" fill="none" aria-label="PILLPOINT Healthcare Illustration">
      <defs>
        <linearGradient id="heroCard" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0FDFA" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="tealGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <rect x="20" y="20" width="480" height="360" rx="32" fill="url(#heroCard)" />
      <circle cx="430" cy="80" r="46" fill="#99F6E4" fillOpacity="0.45" />
      <circle cx="90" cy="320" r="56" fill="#BAE6FD" fillOpacity="0.55" />

      {/* Central Pharmacy Card */}
      <rect x="96" y="64" width="328" height="252" rx="24" fill="white" stroke="#CCFBF1" strokeWidth="2" />
      <rect x="120" y="92" width="144" height="16" rx="8" fill="#E2E8F0" />
      <rect x="120" y="118" width="96" height="10" rx="5" fill="#CBD5E1" />

      {/* Medical Shield Badge */}
      <rect x="318" y="84" width="80" height="80" rx="20" fill="url(#tealGrad)" />
      <path d="M352 104H364V118H378V130H364V144H352V130H338V118H352V104Z" fill="white" />

      {/* Heartbeat Pulse Line */}
      <rect x="120" y="152" width="176" height="62" rx="14" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.5" />
      <path
        d="M134 184H162L173 164L187 202L199 175L209 184H280"
        stroke="#0D9488"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Capsule & Wellness Bottle */}
      <rect x="120" y="232" width="128" height="58" rx="14" fill="#EFF6FF" />
      <circle cx="152" cy="261" r="14" fill="#0284C7" fillOpacity="0.2" />
      <path d="M145 261L150 266L160 255" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="176" y="250" width="56" height="8" rx="4" fill="#0F172A" fillOpacity="0.7" />
      <rect x="176" y="264" width="40" height="6" rx="3" fill="#64748B" fillOpacity="0.5" />

      <rect x="264" y="232" width="134" height="58" rx="14" fill="#ECFDF5" />
      <circle cx="296" cy="261" r="14" fill="#10B981" fillOpacity="0.22" />
      <path d="M291 261H301M296 256V266" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="320" y="250" width="60" height="8" rx="4" fill="#0F172A" fillOpacity="0.7" />
      <rect x="320" y="264" width="44" height="6" rx="3" fill="#64748B" fillOpacity="0.5" />

      {/* Floating Delivery Pill Card */}
      <rect x="44" y="190" width="120" height="54" rx="14" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
      <circle cx="70" cy="217" r="12" fill="#CCFBF1" />
      <path d="M65 217L69 221L76 213" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="208" width="58" height="7" rx="3.5" fill="#0F172A" />
      <rect x="90" y="220" width="42" height="5" rx="2.5" fill="#94A3B8" />

      {/* Floating Rx Verified Chip */}
      <rect x="356" y="294" width="136" height="50" rx="14" fill="#0F172A" />
      <circle cx="380" cy="319" r="10" fill="#14B8A6" />
      <path d="M376 319L379 322L385 316" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="398" y="316" fill="white" fontSize="10" fontWeight="700" fontFamily="sans-serif">Pharmacist</text>
      <text x="398" y="329" fill="#99F6E4" fontSize="9" fontWeight="600" fontFamily="sans-serif">Verified Care</text>
    </svg>
  );
}
