import type { ServicePillarId } from "@/types/content";
export { SouthIndiaRealMap as SouthIndiaCoverageSvg } from "./SouthIndiaRealMap";

export function NetworkTopologyHeroSvg() {
  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      aria-label="HyCore Networks connected infrastructure topology illustration"
    >
      <defs>
        <linearGradient id="hc-grad-main" x1="0" y1="0" x2="560" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#7C1FA2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="hc-hex" x1="210" y1="125" x2="350" y2="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#7C1FA2" />
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="536" height="376" rx="24" fill="#071333" stroke="#1E3A8A" strokeOpacity="0.45" />
      <rect x="12" y="12" width="536" height="376" rx="24" fill="url(#hc-grad-main)" />

      {/* Subtle grid */}
      <g stroke="#38BDF8" strokeOpacity="0.08" strokeWidth="1">
        <line x1="80" y1="12" x2="80" y2="388" />
        <line x1="180" y1="12" x2="180" y2="388" />
        <line x1="280" y1="12" x2="280" y2="388" />
        <line x1="380" y1="12" x2="380" y2="388" />
        <line x1="480" y1="12" x2="480" y2="388" />
        <line x1="12" y1="100" x2="548" y2="100" />
        <line x1="12" y1="200" x2="548" y2="200" />
        <line x1="12" y1="300" x2="548" y2="300" />
      </g>

      {/* Circuit traces (base + live animated flow) */}
      <path id="hc-trace-1" d="M280 200 L125 96 H96" stroke="#0EA5E9" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
      <path id="hc-trace-2" d="M280 200 L125 304 H96" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.55" strokeLinecap="round" strokeDasharray="6 6" className="animate-hycore-dash" />
      <path id="hc-trace-3" d="M280 200 L435 96 H464" stroke="#A855F7" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
      <path id="hc-trace-4" d="M280 200 L435 200 H464" stroke="#0EA5E9" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
      <path id="hc-trace-5" d="M280 200 L435 304 H464" stroke="#F97316" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />

      {/* Live traveling data-packet pulses along each circuit trace */}
      <circle r="4" fill="#38BDF8">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M280 200 L125 96 H96" />
      </circle>
      <circle r="3.5" fill="#7DD3FC">
        <animateMotion dur="3.1s" begin="0.6s" repeatCount="indefinite" path="M280 200 L125 304 H96" />
      </circle>
      <circle r="4" fill="#C084FC">
        <animateMotion dur="2.8s" begin="0.3s" repeatCount="indefinite" path="M280 200 L435 96 H464" />
      </circle>
      <circle r="4" fill="#38BDF8">
        <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" path="M280 200 L435 200 H464" />
      </circle>
      <circle r="4" fill="#FB923C">
        <animateMotion dur="2.9s" begin="0.9s" repeatCount="indefinite" path="M280 200 L435 304 H464" />
      </circle>

      {/* Concentric radar pulse ring behind central Hexagon Core */}
      <circle cx="280" cy="200" r="64" stroke="#0EA5E9" strokeWidth="1.5" fill="none" className="animate-hycore-ping-ring" />
      <circle cx="280" cy="200" r="64" stroke="#A855F7" strokeWidth="1.2" fill="none" style={{ animationDelay: "1.3s" }} className="animate-hycore-ping-ring" />

      {/* Central Hexagon Core */}
      <polygon
        points="280,126 344,163 344,237 280,274 216,237 216,163"
        fill="#0B1D4A"
        stroke="url(#hc-hex)"
        strokeWidth="4"
      />
      <text
        x="280"
        y="212"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="42"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        H
      </text>
      {/* Upward growth badge */}
      <g className="animate-hycore-float">
        <circle cx="342" cy="144" r="18" fill="#F97316" />
        <path d="M342 152 V136 M336 142 L342 136 L348 142" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* 5 Pillar Nodes (subtle staggered float) */}
      <g className="animate-hycore-float">
        <rect x="38" y="68" width="116" height="52" rx="12" fill="#0F172A" stroke="#0EA5E9" strokeOpacity="0.7" />
        <text x="96" y="91" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">IT INFRA</text>
        <text x="96" y="107" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Servers • Cabling</text>
      </g>
      <g className="animate-hycore-float-slow">
        <rect x="38" y="278" width="116" height="52" rx="12" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.6" />
        <text x="96" y="301" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">COMPUTING</text>
        <text x="96" y="317" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Workstations • VDI</text>
      </g>
      <g className="animate-hycore-float-slow">
        <rect x="406" y="68" width="116" height="52" rx="12" fill="#0F172A" stroke="#A855F7" strokeOpacity="0.7" />
        <text x="464" y="91" textAnchor="middle" fill="#F3E8FF" fontSize="11" fontWeight="700">NETWORKING</text>
        <text x="464" y="107" textAnchor="middle" fill="#94A3B8" fontSize="9.5">NGFW • Wi-Fi 6/7</text>
      </g>
      <g className="animate-hycore-float">
        <rect x="406" y="174" width="116" height="52" rx="12" fill="#0F172A" stroke="#0EA5E9" strokeOpacity="0.7" />
        <text x="464" y="197" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">SOFTWARE</text>
        <text x="464" y="213" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Cloud • Security</text>
      </g>
      <g className="animate-hycore-float-slow">
        <rect x="406" y="278" width="116" height="52" rx="12" fill="#0F172A" stroke="#F97316" strokeOpacity="0.8" />
        <text x="464" y="301" textAnchor="middle" fill="#FFEDD5" fontSize="11" fontWeight="700">AV SYSTEMS</text>
        <text x="464" y="317" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Boardrooms • Signage</text>
      </g>
    </svg>
  );
}

export function ServicePillarIllustration({ pillar }: { pillar: ServicePillarId }) {
  switch (pillar) {
    case "it-infrastructure":
      return (
        <svg viewBox="0 0 120 80" fill="none" className="h-14 w-20" aria-hidden="true">
          <rect x="14" y="10" width="92" height="18" rx="4" fill="#0B1D4A" />
          <circle cx="26" cy="19" r="3" fill="#0EA5E9" />
          <rect x="36" y="17" width="44" height="4" rx="2" fill="#334155" />
          <rect x="14" y="32" width="92" height="18" rx="4" fill="#1E293B" />
          <circle cx="26" cy="41" r="3" fill="#22C55E" />
          <rect x="36" y="39" width="52" height="4" rx="2" fill="#475569" />
          <rect x="14" y="54" width="92" height="18" rx="4" fill="#0B1D4A" />
          <circle cx="26" cy="63" r="3" fill="#F97316" />
          <rect x="36" y="61" width="38" height="4" rx="2" fill="#334155" />
        </svg>
      );
    case "computing":
      return (
        <svg viewBox="0 0 120 80" fill="none" className="h-14 w-20" aria-hidden="true">
          <rect x="20" y="12" width="80" height="48" rx="6" fill="#0B1D4A" stroke="#0EA5E9" strokeWidth="2" />
          <rect x="28" y="20" width="64" height="32" rx="2" fill="#1E3A8A" fillOpacity="0.45" />
          <path d="M10 66 H110" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <rect x="48" y="60" width="24" height="6" fill="#334155" />
        </svg>
      );
    case "software":
      return (
        <svg viewBox="0 0 120 80" fill="none" className="h-14 w-20" aria-hidden="true">
          <rect x="16" y="12" width="88" height="56" rx="8" fill="#F8FAFC" stroke="#7C1FA2" strokeWidth="2" />
          <rect x="16" y="12" width="88" height="14" rx="8" fill="#7C1FA2" />
          <circle cx="28" cy="19" r="2.5" fill="#FFFFFF" />
          <circle cx="37" cy="19" r="2.5" fill="#FFFFFF" fillOpacity="0.6" />
          <path d="M36 42 L48 50 L36 58" stroke="#0B1D4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="56" y1="54" x2="82" y2="54" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "networking":
      return (
        <svg viewBox="0 0 120 80" fill="none" className="h-14 w-20" aria-hidden="true">
          <circle cx="60" cy="40" r="10" fill="#0EA5E9" />
          <circle cx="24" cy="20" r="6" fill="#0B1D4A" />
          <circle cx="96" cy="20" r="6" fill="#7C1FA2" />
          <circle cx="24" cy="60" r="6" fill="#7C1FA2" />
          <circle cx="96" cy="60" r="6" fill="#F97316" />
          <line x1="30" y1="23" x2="52" y2="35" stroke="#0B1D4A" strokeWidth="2" />
          <line x1="90" y1="23" x2="68" y2="35" stroke="#7C1FA2" strokeWidth="2" />
          <line x1="30" y1="57" x2="52" y2="45" stroke="#7C1FA2" strokeWidth="2" />
          <line x1="90" y1="57" x2="68" y2="45" stroke="#F97316" strokeWidth="2" />
        </svg>
      );
    case "av":
      return (
        <svg viewBox="0 0 120 80" fill="none" className="h-14 w-20" aria-hidden="true">
          <rect x="18" y="14" width="84" height="44" rx="6" fill="#0B1D4A" stroke="#F97316" strokeWidth="2" />
          <polygon points="54,28 54,44 70,36" fill="#F97316" />
          <path d="M36 66 H84" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="36" r="2.5" fill="#0EA5E9" />
          <circle cx="96" cy="36" r="2.5" fill="#0EA5E9" />
        </svg>
      );
  }
}
