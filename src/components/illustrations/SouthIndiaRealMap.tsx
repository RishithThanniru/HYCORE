"use client";

import { useState } from "react";
import {
  SOUTH_INDIA_CITIES,
  SOUTH_INDIA_STATES,
  SOUTH_INDIA_VIEWBOX,
} from "@/data/south-india-map-paths";

interface SouthIndiaRealMapProps {
  activeState?: string;
  onSelectState?: (state: string) => void;
  className?: string;
}

const STATE_FILLS: Record<string, string> = {
  Telangana: "#DCE6F4",
  "Andhra Pradesh": "#E7ECF3",
  Karnataka: "#E3EAF4",
  "Tamil Nadu": "#E9EEF5",
  "Kerala & Puducherry": "#DCE6F4",
};

const LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor: "start" | "end" | "middle" }
> = {
  "Hyderabad (HQ)": { dx: 12, dy: -8, anchor: "start" },
  Amaravati: { dx: 10, dy: 4, anchor: "start" },
  Visakhapatnam: { dx: -10, dy: -10, anchor: "end" },
  Bengaluru: { dx: -11, dy: 4, anchor: "end" },
  Chennai: { dx: 10, dy: 4, anchor: "start" },
  Kochi: { dx: -10, dy: 4, anchor: "end" },
};

function curvedArc(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  // Subtle outward perpendicular curve
  const cx = mx - dy * 0.14;
  const cy = my + dx * 0.14;
  return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
}

export function SouthIndiaRealMap({
  activeState: controlledState,
  onSelectState,
  className,
}: SouthIndiaRealMapProps) {
  const [internalState, setInternalState] = useState("Telangana");
  const activeState = controlledState ?? internalState;

  const handleSelect = (state: string) => {
    setInternalState(state);
    onSelectState?.(state);
  };

  const hq = SOUTH_INDIA_CITIES.find((c) => c.isHQ)!;

  return (
    <svg
      viewBox={SOUTH_INDIA_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={
        className ||
        "h-auto w-full rounded-2xl border border-slate-200 bg-[#f7f9fc]"
      }
      role="img"
      aria-label="Geographic map of Southern India showing HyCore Networks headquarters in Hyderabad and coverage across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and Kerala"
    >
      <defs>
        <filter id="si-land-shadow" x="-5%" y="-5%" width="110%" height="112%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="7"
            floodColor="#0B1D4A"
            floodOpacity="0.09"
          />
        </filter>
      </defs>

      {/* Clean cartographic sea backdrop */}
      <rect width="520" height="560" fill="#F3F6FA" />

      {/* Subtle latitude / longitude graticule */}
      <g stroke="#CBD5E1" strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="3 5">
        <line x1="0" y1="120" x2="520" y2="120" />
        <line x1="0" y1="240" x2="520" y2="240" />
        <line x1="0" y1="360" x2="520" y2="360" />
        <line x1="0" y1="480" x2="520" y2="480" />
        <line x1="130" y1="0" x2="130" y2="560" />
        <line x1="260" y1="0" x2="260" y2="560" />
        <line x1="390" y1="0" x2="390" y2="560" />
      </g>

      {/* Delicate cartographic sea labels */}
      <text
        x="48"
        y="376"
        fontSize="10"
        fontWeight="500"
        letterSpacing="0.22em"
        fill="#94A3B8"
        fontFamily="system-ui, sans-serif"
      >
        ARABIAN SEA
      </text>
      <text
        x="360"
        y="404"
        fontSize="10"
        fontWeight="500"
        letterSpacing="0.22em"
        fill="#94A3B8"
        fontFamily="system-ui, sans-serif"
      >
        BAY OF BENGAL
      </text>

      {/* Real post-2014 state boundaries with soft elevation shadow */}
      <g filter="url(#si-land-shadow)">
        {SOUTH_INDIA_STATES.map((st) => {
          const isActive = activeState === st.state;
          const fill = isActive
            ? st.state === "Telangana"
              ? "#0B1D4A"
              : "#1E3A8A"
            : STATE_FILLS[st.state] || "#E7ECF3";

          return (
            <path
              key={st.state}
              d={st.d}
              fill={fill}
              fillRule="evenodd"
              stroke={isActive ? "#FFFFFF" : "#CBD5E1"}
              strokeWidth={isActive ? 0.85 : 0.55}
              strokeLinejoin="round"
              className="cursor-pointer transition-colors duration-200"
              onMouseEnter={() => handleSelect(st.state)}
              onClick={() => handleSelect(st.state)}
            >
              <title>{st.state}</title>
            </path>
          );
        })}
      </g>

      {/* Curved route arcs from Hyderabad HQ */}
      <g pointerEvents="none">
        {SOUTH_INDIA_CITIES.filter((c) => !c.isHQ).map((city) => {
          const isActive = activeState === city.state;
          return (
            <path
              key={`arc-${city.name}`}
              d={curvedArc(hq.x, hq.y, city.x, city.y)}
              stroke={isActive ? "#F97316" : "#334155"}
              strokeOpacity={isActive ? 0.95 : 0.3}
              strokeWidth={isActive ? 2 : 1.1}
              strokeDasharray={isActive ? "0" : "4 4"}
              fill="none"
              className="transition-all duration-300"
            />
          );
        })}
      </g>

      {/* City pins & crisp halo labels */}
      <g>
        {SOUTH_INDIA_CITIES.map((city) => {
          const isActive = activeState === city.state;
          const off = LABEL_OFFSETS[city.name] || {
            dx: 10,
            dy: 4,
            anchor: "start" as const,
          };
          return (
            <g
              key={city.name}
              className="cursor-pointer"
              onMouseEnter={() => handleSelect(city.state)}
              onClick={() => handleSelect(city.state)}
            >
              {city.isHQ && (
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={11}
                  stroke="#F97316"
                  strokeWidth="1.5"
                  fill="none"
                  className="animate-hycore-ping-ring"
                />
              )}
              <circle
                cx={city.x}
                cy={city.y}
                r={city.isHQ ? 6 : isActive ? 5.2 : 4}
                fill={city.isHQ ? "#F97316" : isActive ? "#FFFFFF" : "#0B1D4A"}
                stroke={city.isHQ ? "#FFFFFF" : isActive ? "#F97316" : "#FFFFFF"}
                strokeWidth="1.8"
              />
              <text
                x={city.x + off.dx}
                y={city.y + off.dy}
                textAnchor={off.anchor}
                fontSize={city.isHQ ? "12" : "10.5"}
                fontWeight={city.isHQ || isActive ? "700" : "600"}
                fill="#0B1D4A"
                stroke="#F3F6FA"
                strokeWidth="3.5"
                paintOrder="stroke"
                fontFamily="system-ui, sans-serif"
              >
                {city.name}
              </text>
            </g>
          );
        })}
      </g>

      {/* Clean architectural legend */}
      <g transform="translate(20, 520)">
        <rect
          x="0"
          y="-4"
          width="258"
          height="26"
          rx="13"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <circle cx="15" cy="9" r="4.5" fill="#F97316" />
        <text
          x="26"
          y="12.5"
          fontSize="10"
          fontWeight="600"
          fill="#1E293B"
          fontFamily="system-ui, sans-serif"
        >
          Hyderabad HQ
        </text>
        <line x1="108" y1="2" x2="108" y2="16" stroke="#E2E8F0" />
        <circle cx="122" cy="9" r="3.8" fill="#0B1D4A" />
        <text
          x="132"
          y="12.5"
          fontSize="10"
          fontWeight="500"
          fill="#475569"
          fontFamily="system-ui, sans-serif"
        >
          Regional Service Hubs
        </text>
      </g>
    </svg>
  );
}
