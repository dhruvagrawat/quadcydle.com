import type { CSSProperties } from "react";
import type { Pillar } from "../../lib/site";

/**
 * Line-art scenes for the four pillars, drawn as small "product UI" vignettes.
 * Mostly greys on near-black with one accent colour, animated with the slow CSS
 * loops in globals.css (art-*) plus SVG motion for travelling packets.
 * Server components, purely decorative (aria-hidden).
 */

const LINE = "rgba(255,255,255,0.10)";
const LINE2 = "rgba(255,255,255,0.20)";
const PANEL = "#0F1012";
const PANEL2 = "#16171A";
const TEXT = "#8A8F98";
const TEXT2 = "#EDEDEF";
const MONO: CSSProperties = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };
const SANS: CSSProperties = { fontFamily: "var(--font-geist-sans), ui-sans-serif, sans-serif" };

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 400 260" fill="none" aria-hidden className={className} preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

/* ─── Build: a page assembling itself while code is typed ──────────────── */
export function BuildScene({ accent, className }: { accent: string; className?: string }) {
  const code: [string, number][][] = [
    [[accent, 26], [TEXT2, 34], [TEXT, 30]],
    [[TEXT, 14], [TEXT2, 46], [accent, 22]],
    [[TEXT, 28], [TEXT2, 38]],
    [[accent, 18], [TEXT, 52], [TEXT2, 16]],
    [[TEXT, 14], [TEXT2, 30], [TEXT, 24]],
    [[TEXT, 20]],
  ];
  return (
    <Frame className={className}>
      {/* browser */}
      <rect x="20" y="24" width="250" height="196" rx="10" fill={PANEL} stroke={LINE2} />
      <line x1="20" y1="46" x2="270" y2="46" stroke={LINE} />
      {[34, 46, 58].map((x) => (
        <circle key={x} cx={x} cy="35" r="3" fill={LINE2} />
      ))}
      <rect x="82" y="29" width="120" height="12" rx="6" fill={PANEL2} />
      <text x="94" y="38" fontSize="7" fill={TEXT} style={MONO}>
        yourbrand.com
      </text>
      <rect x="36" y="58" width="28" height="6" rx="3" fill={LINE2} />
      {[176, 200, 224].map((x) => (
        <rect key={x} x={x} y="59" width="18" height="4" rx="2" fill={LINE} />
      ))}

      <g className="art-in" style={d(0)}>
        <rect x="36" y="76" width="218" height="58" rx="7" fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.5" />
        <rect x="48" y="90" width="112" height="8" rx="4" fill={TEXT2} fillOpacity="0.85" />
        <rect x="48" y="103" width="84" height="5" rx="2.5" fill={TEXT} fillOpacity="0.7" />
        <rect x="48" y="116" width="40" height="11" rx="5.5" fill={accent} />
      </g>
      {[36, 110, 184].map((x, i) => (
        <g key={x} className="art-in" style={d(0.5 + i * 0.25)}>
          <rect x={x} y="146" width="68" height="60" rx="7" fill={PANEL2} stroke={LINE} />
          <rect x={x + 10} y="158" width="20" height="20" rx="5" fill={LINE} />
          <rect x={x + 10} y="186" width="44" height="4" rx="2" fill={LINE2} />
          <rect x={x + 10} y="194" width="30" height="4" rx="2" fill={LINE} />
        </g>
      ))}

      {/* code editor */}
      <rect x="236" y="110" width="150" height="132" rx="10" fill="#000" fillOpacity="0.5" transform="translate(4 6)" />
      <rect x="236" y="110" width="150" height="132" rx="10" fill={PANEL2} stroke={LINE2} />
      <text x="248" y="126" fontSize="7" fill={TEXT} style={MONO}>
        page.tsx
      </text>
      <line x1="236" y1="133" x2="386" y2="133" stroke={LINE} />
      {code.map((tokens, i) => {
        let x = 262;
        return (
          <g key={i}>
            <text x="246" y={150 + i * 15} fontSize="6.5" fill={TEXT} fillOpacity="0.5" style={MONO}>
              {i + 1}
            </text>
            <g className="art-type" style={d(0.3 + i * 0.35)}>
              {tokens.map(([c, w], k) => {
                const r = <rect key={k} x={x} y={145 + i * 15} width={w} height="5" rx="2.5" fill={c} fillOpacity={c === TEXT ? 0.6 : 0.9} />;
                x += w + 4;
                return r;
              })}
            </g>
          </g>
        );
      })}
      <rect x="286" y="218" width="2" height="9" fill={TEXT2} className="art-blink" />
    </Frame>
  );
}

/* ─── Host: regions sending traffic to a monitored server stack ────────── */
export function HostScene({ accent, className }: { accent: string; className?: string }) {
  const nodes = [
    { x: 54, y: 58, label: "LON", ms: "8ms", path: "M68 62 C 120 62, 126 100, 158 106" },
    { x: 58, y: 204, label: "NYC", ms: "41ms", path: "M72 200 C 120 200, 126 160, 158 152" },
    { x: 346, y: 58, label: "SIN", ms: "64ms", path: "M332 62 C 280 62, 274 100, 242 106" },
    { x: 342, y: 204, label: "BLR", ms: "38ms", path: "M328 200 C 280 200, 274 160, 242 152" },
  ];
  return (
    <Frame className={className}>
      <defs>
        <radialGradient id="host-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="130" r="110" fill="url(#host-glow)" />
      {[60, 90].map((r) => (
        <circle key={r} cx="200" cy="130" r={r} stroke={LINE} strokeDasharray="2 5" />
      ))}

      {nodes.map((n, i) => (
        <g key={n.label}>
          <path d={n.path} stroke={LINE2} strokeDasharray="3 4" />
          <circle r="2.6" fill={accent}>
            <animateMotion dur="2.6s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={n.path} />
          </circle>
          <circle cx={n.x} cy={n.y} r="14" fill={PANEL} stroke={LINE2} />
          <circle cx={n.x} cy={n.y} r="3" fill={TEXT2} />
          <text x={n.x} y={n.y < 130 ? n.y - 21 : n.y + 28} textAnchor="middle" fontSize="8" fill={TEXT2} style={MONO}>
            {n.label}
          </text>
          <text x={n.x} y={n.y < 130 ? n.y + 28 : n.y - 21} textAnchor="middle" fontSize="7" fill={TEXT} style={MONO}>
            {n.ms}
          </text>
        </g>
      ))}

      {[90, 120, 150].map((y, i) => (
        <g key={y}>
          <rect x="158" y={y} width="84" height="24" rx="5" fill={PANEL2} stroke={LINE2} />
          {[170, 176, 182].map((x) => (
            <line key={x} x1={x} y1={y + 7} x2={x} y2={y + 17} stroke={LINE2} />
          ))}
          <rect x="194" y={y + 10} width="22" height="4" rx="2" fill={LINE} />
          <circle cx="228" cy={y + 12} r="3" fill={accent} className="art-blink" style={d(i * 0.5)} />
        </g>
      ))}

      <g transform="translate(200 236)">
        <rect x="-62" y="-11" width="124" height="22" rx="11" fill={PANEL2} stroke={LINE2} />
        <circle cx="-48" cy="0" r="3" fill="#B5D96A" />
        <circle cx="-48" cy="0" r="3" fill="#B5D96A" className="art-pulse" />
        <text x="-38" y="3" fontSize="8" fill={TEXT2} style={SANS}>
          All regions healthy
        </text>
      </g>
    </Frame>
  );
}

/* ─── Run: a maintenance log ticking itself off, plus 30 days of uptime ── */
export function RunScene({ accent, className }: { accent: string; className?: string }) {
  const rows = [
    ["Core & plugin updates", "02:00"],
    ["Nightly backup verified", "03:10"],
    ["SSL certificate renewed", "Mon"],
    ["Speed check · score 96", "Tue"],
  ];
  return (
    <Frame className={className}>
      <rect x="34" y="18" width="332" height="226" rx="12" fill={PANEL} stroke={LINE2} />
      <text x="52" y="42" fontSize="8" fill={TEXT} style={MONO}>
        MAINTENANCE · THIS WEEK
      </text>
      <rect x="298" y="31" width="52" height="16" rx="8" fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.5" />
      <text x="324" y="42" textAnchor="middle" fontSize="7.5" fill={accent} style={SANS}>
        Automated
      </text>
      <line x1="34" y1="54" x2="366" y2="54" stroke={LINE} />

      {rows.map(([label, time], i) => {
        const y = 62 + i * 32;
        return (
          <g key={label}>
            <rect x="52" y={y + 7} width="14" height="14" rx="4" fill={PANEL2} stroke={LINE2} />
            <path
              d={`M55.5 ${y + 14.5} l3 3 l5.5 -6.5`}
              stroke={accent}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="art-draw"
              style={{ ["--len" as string]: 14, ...d(i * 0.55) } as CSSProperties}
            />
            <text x="78" y={y + 18} fontSize="10" fill={TEXT2} style={SANS}>
              {label}
            </text>
            <text x="348" y={y + 18} textAnchor="end" fontSize="8" fill={TEXT} style={MONO}>
              {time}
            </text>
            {i < rows.length - 1 && <line x1="52" y1={y + 30} x2="348" y2={y + 30} stroke={LINE} />}
          </g>
        );
      })}

      <text x="52" y="202" fontSize="8" fill={TEXT} style={MONO}>
        UPTIME · 30 DAYS
      </text>
      <text x="348" y="202" textAnchor="end" fontSize="8" fill={TEXT2} style={MONO}>
        100%
      </text>
      {Array.from({ length: 37 }, (_, i) => (
        <rect key={i} x={52 + i * 8} y="210" width="5" height="18" rx="1.5" fill={accent} fillOpacity={0.35 + ((i * 7) % 10) / 25} />
      ))}
    </Frame>
  );
}

/* ─── Grow: rising traffic, a #1 search result and an AI citation ──────── */
export function GrowScene({ accent, className }: { accent: string; className?: string }) {
  const pts = [
    [40, 206], [86, 198], [132, 200], [178, 176], [224, 164], [270, 132], [316, 104], [360, 76],
  ];
  const line = "M" + pts.map((p) => p.join(" ")).join(" L");
  const area = `${line} L360 226 L40 226 Z`;
  return (
    <Frame className={className}>
      <defs>
        <linearGradient id="grow-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="20" y="16" width="360" height="226" rx="12" fill={PANEL} stroke={LINE2} />
      {[86, 126, 166, 206].map((y) => (
        <line key={y} x1="40" y1={y} x2="360" y2={y} stroke={LINE} strokeDasharray="2 4" />
      ))}
      <path d={area} fill="url(#grow-area)" />
      <path d={line} stroke={accent} strokeWidth="2" strokeLinejoin="round" className="art-draw" style={{ ["--len" as string]: 360 } as CSSProperties} />
      <circle cx="360" cy="76" r="3.5" fill={accent} />
      <circle cx="360" cy="76" r="3.5" fill={accent} className="art-pulse" />

      {/* search result */}
      <g className="art-float">
        <rect x="38" y="30" width="182" height="54" rx="9" fill={PANEL2} stroke={LINE2} />
        <text x="50" y="47" fontSize="7" fill={TEXT} style={MONO}>
          yourbrand.com › services
        </text>
        <text x="50" y="62" fontSize="10.5" fill={TEXT2} style={SANS}>
          Your Brand — Web Studio
        </text>
        <rect x="50" y="70" width="120" height="4" rx="2" fill={LINE2} />
        <rect x="186" y="40" width="24" height="16" rx="5" fill={accent} />
        <text x="198" y="51" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#08090A" style={SANS}>
          #1
        </text>
      </g>

      {/* AI answer */}
      <g className="art-float" style={d(1.6)}>
        <rect x="206" y="166" width="160" height="56" rx="10" fill={PANEL2} stroke={LINE2} />
        <path d="M222 180 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill={accent} />
        <text x="234" y="186" fontSize="7" fill={TEXT} style={MONO}>
          AI ANSWER
        </text>
        <text x="218" y="204" fontSize="9.5" fill={TEXT2} style={SANS}>
          …recommended by
        </text>
        <rect x="218" y="210" width="80" height="4" rx="2" fill={accent} fillOpacity="0.6" />
      </g>
    </Frame>
  );
}

export function PillarScene({ id, accent, className }: { id: Pillar["id"]; accent: string; className?: string }) {
  const Scene = { build: BuildScene, host: HostScene, run: RunScene, grow: GrowScene }[id];
  return <Scene accent={accent} className={className} />;
}
