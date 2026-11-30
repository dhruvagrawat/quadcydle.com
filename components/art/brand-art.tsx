import type { CSSProperties } from "react";
import { LOGO_PATHS, LOGO_VIEWBOX } from "../../lib/brand/mark";
import { pillars } from "../../lib/site";
import { LogoMark } from "../brand/logo";

const MONO: CSSProperties = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };
const SANS: CSSProperties = { fontFamily: "var(--font-geist-sans), ui-sans-serif, sans-serif" };
const LINE = "rgba(255,255,255,0.10)";
const LINE2 = "rgba(255,255,255,0.20)";

/**
 * The logo's 14 triangles as a wireframe, with each triangle catching the
 * light in turn. Used as a large background graphic.
 */
export function LogoLattice({ className }: { className?: string }) {
  // A pleasing (non-sequential) order for the glints.
  const order = [0, 5, 9, 2, 12, 7, 3, 10, 1, 6, 13, 4, 8, 11];
  return (
    <svg viewBox="-1 -1 72 60" fill="none" aria-hidden className={className}>
      <defs>
        <linearGradient id="lattice-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {LOGO_PATHS.map((p, i) => (
        <path
          key={p}
          d={p}
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="0.2"
          strokeLinejoin="round"
          fill="url(#lattice-fill)"
          fillOpacity="0"
          className="art-glint"
          style={{ animationDelay: `${order.indexOf(i) * 0.42}s` }}
        />
      ))}
    </svg>
  );
}

/** A glossy app-icon tile with the logo, for the top of the home hero. */
export function LogoTile() {
  return (
    <div className="relative mx-auto h-16 w-16" aria-hidden>
      <div className="absolute -inset-6 rounded-full bg-white/10 blur-2xl" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-b from-[#2a2b30] to-[#0f1012] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_12px_32px_-8px_rgba(0,0,0,0.9)]">
        <LogoMark className="h-7 w-auto text-bone" />
      </div>
    </div>
  );
}

/** "The usual way": you in the middle of four vendors that don't talk. */
export function TangledDiagram({ className }: { className?: string }) {
  const boxes = [
    { x: 14, y: 14, t: "Web designer" },
    { x: 216, y: 14, t: "Hosting co." },
    { x: 14, y: 128, t: "IT person" },
    { x: 216, y: 128, t: "Marketer" },
  ];
  const cx = 160;
  const cy = 90;
  return (
    <svg viewBox="0 0 320 172" fill="none" aria-hidden className={className}>
      {/* vendors trying to reach each other */}
      <path d="M104 29 L216 29" stroke={LINE} strokeDasharray="2 6" />
      <path d="M104 143 L216 143" stroke={LINE} strokeDasharray="2 6" />
      <path d="M59 44 L59 128" stroke={LINE} strokeDasharray="2 6" />
      <path d="M261 44 L261 128" stroke={LINE} strokeDasharray="2 6" />
      {[[160, 29], [160, 143], [59, 86], [261, 86]].map(([x, y], i) => (
        <g key={i} className="art-blink" style={{ animationDelay: `${i * 0.6}s` }}>
          <circle cx={x} cy={y} r="6" fill="#0F1012" stroke={LINE2} />
          <path d={`M${x - 2.2} ${y - 2.2} l4.4 4.4 M${x + 2.2} ${y - 2.2} l-4.4 4.4`} stroke="#8A8F98" strokeWidth="1.2" />
        </g>
      ))}
      {/* you, pulled four ways */}
      {boxes.map((b) => (
        <path key={b.t} d={`M${cx} ${cy} L${b.x + 45} ${b.y + 15}`} stroke={LINE2} />
      ))}
      {boxes.map((b) => (
        <g key={b.t + "box"}>
          <rect x={b.x} y={b.y} width="90" height="30" rx="7" fill="#16171A" stroke={LINE2} />
          <text x={b.x + 45} y={b.y + 18.5} textAnchor="middle" fontSize="9" fill="#A1A1AA" style={SANS}>
            {b.t}
          </text>
        </g>
      ))}
      <circle cx={cx} cy={cy} r="17" fill="#16171A" stroke={LINE2} />
      <text x={cx} y={cy + 3} textAnchor="middle" fontSize="8.5" fill="#EDEDEF" style={SANS}>
        You
      </text>
    </svg>
  );
}

/** "With Quadcydle": you talk to one hub, the hub runs all four pillars. */
export function HubDiagram({ className }: { className?: string }) {
  const hub = { x: 150, y: 86 };
  const ys = [22, 64, 108, 150];
  return (
    <svg viewBox="0 0 320 172" fill="none" aria-hidden className={className}>
      <path id="hub-in" d={`M48 86 L${hub.x - 22} 86`} stroke={LINE2} />
      <circle r="2.6" fill="#EDEDEF">
        <animateMotion dur="1.8s" repeatCount="indefinite" path={`M48 86 L${hub.x - 22} 86`} />
      </circle>
      {pillars.map((p, i) => {
        const path = `M${hub.x + 22} ${hub.y} C ${hub.x + 60} ${hub.y}, ${hub.x + 60} ${ys[i]}, 236 ${ys[i]}`;
        return (
          <g key={p.id}>
            <path d={path} stroke={LINE2} />
            <circle r="2.4" fill={p.color}>
              <animateMotion dur="2.2s" begin={`${0.9 + i * 0.25}s`} repeatCount="indefinite" path={path} />
            </circle>
            <rect x="236" y={ys[i] - 14} width="74" height="28" rx="7" fill="#16171A" stroke={LINE2} />
            <rect x="246" y={ys[i] - 3} width="6" height="6" rx="1.5" fill={p.color} />
            <text x="259" y={ys[i] + 3.5} fontSize="9.5" fill="#EDEDEF" style={SANS}>
              {p.title}
            </text>
          </g>
        );
      })}
      <circle cx="30" cy="86" r="17" fill="#16171A" stroke={LINE2} />
      <text x="30" y="89" textAnchor="middle" fontSize="8.5" fill="#EDEDEF" style={SANS}>
        You
      </text>
      <circle cx={hub.x} cy={hub.y} r="34" fill="#ffffff" fillOpacity="0.04" />
      <rect x={hub.x - 22} y={hub.y - 22} width="44" height="44" rx="11" fill="#1d1e22" stroke="rgba(255,255,255,0.3)" />
      <svg x={hub.x - 11} y={hub.y - 9} width="22" height="18" viewBox={LOGO_VIEWBOX}>
        {LOGO_PATHS.map((p) => (
          <path key={p} d={p} fill="#EDEDEF" />
        ))}
      </svg>
    </svg>
  );
}

/** Three small "live" widgets for the hero dashboard. Clearly illustrative. */
export function HeroWidgets() {
  const spark = "M0 34 L18 30 L36 32 L54 24 L72 26 L90 16 L108 18 L126 8 L144 4";
  return (
    <div className="grid gap-px bg-line sm:grid-cols-3">
      <div className="bg-ink-50 p-5">
        <div className="flex items-center justify-between text-xs text-grey">
          <span>Uptime · 30 days</span>
          <span className="font-mono text-bone">100%</span>
        </div>
        <div className="mt-4 flex h-8 items-end gap-[3px]" aria-hidden>
          {Array.from({ length: 30 }, (_, i) => (
            <span
              key={i}
              className="flex-1 rounded-[2px] bg-lime"
              style={{ height: `${70 + ((i * 37) % 30)}%`, opacity: 0.45 + ((i * 13) % 10) / 22 }}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between bg-ink-50 p-5">
        <div>
          <p className="text-xs text-grey">PageSpeed · mobile</p>
          <p className="mt-2 text-2xl font-semibold tracking-[-0.02em]">98</p>
        </div>
        <svg viewBox="0 0 44 44" className="h-12 w-12 -rotate-90" aria-hidden>
          <circle cx="22" cy="22" r="18" stroke={LINE} strokeWidth="4" fill="none" />
          <circle
            cx="22"
            cy="22"
            r="18"
            stroke="#B5D96A"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="98 100"
          />
        </svg>
      </div>
      <div className="bg-ink-50 p-5">
        <div className="flex items-center justify-between text-xs text-grey">
          <span>Organic visits</span>
          <span className="font-mono text-bone">+38%</span>
        </div>
        <svg viewBox="0 0 144 38" className="mt-3 h-9 w-full" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D5B3F0" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#D5B3F0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${spark} L144 38 L0 38 Z`} fill="url(#spark-fill)" />
          <path
            d={spark}
            stroke="#D5B3F0"
            strokeWidth="1.6"
            fill="none"
            vectorEffect="non-scaling-stroke"
            className="art-draw"
            style={{ ["--len" as string]: 160 } as CSSProperties}
          />
        </svg>
      </div>
      <p className="bg-ink-50 px-5 pb-3 text-[1.1rem] text-grey/70 sm:col-span-3" style={MONO}>
        Illustrative example
      </p>
    </div>
  );
}
