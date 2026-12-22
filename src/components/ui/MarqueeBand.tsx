"use client";

const ITEMS = [
  "IT INFRASTRUCTURE",
  "ENTERPRISE NETWORKING",
  "COMPUTING SYSTEMS",
  "SOFTWARE & CLOUD",
  "AUDIO-VISUAL INTEGRATION",
  "HYDERABAD HQ",
  "TELANGANA",
  "BENGALURU",
  "CHENNAI",
  "VISAKHAPATNAM",
  "KOCHI",
  "CONNECT • INTEGRATE • SCALE",
];

export function MarqueeBand() {
  return (
    <div
      aria-label="HyCore Networks practice areas and southern India hubs"
      className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-hycore-navy py-3.5 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-hycore-navy to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-hycore-navy to-transparent"
      />
      <div className="animate-hycore-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-sky-200/90">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-hycore-orange"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
