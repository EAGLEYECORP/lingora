import type { Series } from "@/lib/types";

/** Procedural key art for each series: palette + motif + title lock-up. */
export default function PosterArt({ series, wide = false, showTitle = true }: { series: Series; wide?: boolean; showTitle?: boolean }) {
  const [bg, a, b] = series.palette;
  const w = wide ? 640 : 400;
  const h = wide ? 360 : 600;
  const id = `${series.id}-${wide ? "w" : "p"}`;
  const cx = wide ? w * 0.68 : w * 0.5;
  const cy = wide ? h * 0.45 : h * 0.38;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${series.title} poster`}>
      <defs>
        <radialGradient id={`${id}-glow`} cx={cx / w} cy={cy / h} r="0.75">
          <stop offset="0" stopColor={a} stopOpacity="0.9" />
          <stop offset="0.35" stopColor={a} stopOpacity="0.25" />
          <stop offset="1" stopColor={bg} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.85" />
        </linearGradient>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.08 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width={w} height={h} fill={bg} />
      <rect width={w} height={h} fill={`url(#${id}-glow)`} />
      <Motif motif={series.motif} cx={cx} cy={cy} w={w} h={h} a={a} b={b} />
      <rect width={w} height={h} fill={`url(#${id}-fade)`} />
      <rect width={w} height={h} filter={`url(#${id}-grain)`} />
      {showTitle && (
        <g>
          <text x={wide ? 32 : w / 2} y={h - (wide ? 70 : 92)} textAnchor={wide ? "start" : "middle"} fill={b} fontSize="12" fontWeight="800" letterSpacing="5" fontFamily="var(--font-sans), sans-serif">
            LINGORA ORIGINAL
          </text>
          <text x={wide ? 30 : w / 2} y={h - (wide ? 30 : 42)} textAnchor={wide ? "start" : "middle"} fill="#fff" fontSize={wide ? 46 : series.title.length > 14 ? 40 : 50} fontFamily="var(--font-display), sans-serif" letterSpacing="2">
            {series.title.toUpperCase()}
          </text>
        </g>
      )}
    </svg>
  );
}

function Motif({ motif, cx, cy, w, h, a, b }: { motif: Series["motif"]; cx: number; cy: number; w: number; h: number; a: string; b: string }) {
  switch (motif) {
    case "train":
      return (
        <g>
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={cx} y1={cy} x2={(i - 4) * w * 0.35 + cx} y2={h} stroke={b} strokeOpacity={0.12 + (i % 2) * 0.08} strokeWidth="1.5" />
          ))}
          <circle cx={cx} cy={cy} r={h * 0.035} fill="#fff" />
          <circle cx={cx} cy={cy} r={h * 0.09} fill={b} opacity="0.25" />
          <rect x={cx - w * 0.18} y={cy + h * 0.13} width={w * 0.07} height={h * 0.22} rx="4" fill="#000" opacity="0.85" />
          <rect x={cx + w * 0.1} y={cy + h * 0.15} width={w * 0.06} height={h * 0.2} rx="4" fill="#000" opacity="0.85" />
          <rect x={cx - w * 0.2} y={cy + h * 0.24} width={w * 0.04} height={h * 0.04} fill={a} opacity="0.9" />
        </g>
      );
    case "pan":
      return (
        <g>
          <circle cx={cx} cy={cy} r={h * 0.17} fill="#111" stroke={b} strokeWidth="6" />
          <rect x={cx + h * 0.15} y={cy - 10} width={h * 0.22} height="20" rx="10" fill="#111" stroke={b} strokeWidth="4" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${cx - 30 + i * 30} ${cy - h * 0.22} q 18 -30 0 -60 q -18 -30 0 -60`} stroke={a} strokeWidth="5" fill="none" opacity="0.6" />
          ))}
        </g>
      );
    case "planet":
      return (
        <g>
          {Array.from({ length: 60 }).map((_, i) => (
            <circle key={i} cx={(i * 97) % w} cy={(i * 53) % h} r={(i % 3) * 0.6 + 0.5} fill="#fff" opacity={0.3 + (i % 5) * 0.12} />
          ))}
          <circle cx={cx} cy={cy + h * 0.55} r={h * 0.45} fill={a} opacity="0.5" />
          <circle cx={cx} cy={cy + h * 0.58} r={h * 0.45} fill="#05060f" />
          <ellipse cx={cx} cy={cy} rx={h * 0.16} ry={h * 0.04} fill="none" stroke={b} strokeWidth="2" opacity="0.8" />
          <circle cx={cx} cy={cy} r={h * 0.05} fill={b} />
        </g>
      );
    case "ledger":
      return (
        <g>
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={i} x1="0" y1={h * 0.15 + i * 26} x2={w} y2={h * 0.15 + i * 26} stroke={b} strokeOpacity="0.18" />
          ))}
          <rect x={cx - h * 0.12} y={cy - h * 0.16} width={h * 0.24} height={h * 0.32} fill="#1a1a1a" stroke={b} strokeWidth="3" />
          <rect x={cx - h * 0.12} y={cy - h * 0.16} width="14" height={h * 0.32} fill={a} opacity="0.85" />
          <circle cx={cx + h * 0.06} cy={cy + h * 0.22} r="9" fill={a} />
          <path d={`M${cx + h * 0.06} ${cy + h * 0.22} q 10 40 -20 70`} stroke={a} strokeWidth="5" fill="none" />
        </g>
      );
    case "letter":
      return (
        <g>
          <rect x={cx - h * 0.16} y={cy - h * 0.1} width={h * 0.32} height={h * 0.2} rx="6" fill={b} opacity="0.92" transform={`rotate(-8 ${cx} ${cy})`} />
          <path d={`M${cx - h * 0.16} ${cy - h * 0.1} L${cx} ${cy + h * 0.02} L${cx + h * 0.16} ${cy - h * 0.1}`} stroke="#00000055" strokeWidth="3" fill="none" transform={`rotate(-8 ${cx} ${cy})`} />
          <path d={`M${cx} ${cy + 4} c -12 -16 -36 -4 -20 14 l 20 18 l 20 -18 c 16 -18 -8 -30 -20 -14`} fill={a} transform={`rotate(-8 ${cx} ${cy})`} />
        </g>
      );
    case "lantern":
      return (
        <g>
          {[-1, 0, 1].map((i) => (
            <g key={i} transform={`translate(${cx + i * w * 0.24} ${cy + Math.abs(i) * 30})`}>
              <line x1="0" y1={-h} x2="0" y2={-h * 0.08} stroke={b} strokeOpacity="0.5" />
              <ellipse cx="0" cy="0" rx={h * 0.06} ry={h * 0.085} fill={i === 0 ? a : b} />
              <ellipse cx="0" cy="0" rx={h * 0.12} ry={h * 0.15} fill={i === 0 ? a : b} opacity="0.18" />
            </g>
          ))}
        </g>
      );
    case "diamond":
      return (
        <g>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={cx - 40 - i * 26} y={cy - 40 - i * 26} width={80 + i * 52} height={80 + i * 52} fill="none" stroke={i % 2 ? a : b} strokeOpacity={0.5 - i * 0.05} transform={`rotate(45 ${cx} ${cy})`} />
          ))}
          <polygon points={`${cx},${cy - 50} ${cx + 40},${cy - 12} ${cx},${cy + 56} ${cx - 40},${cy - 12}`} fill={a} />
          <polygon points={`${cx - 40},${cy - 12} ${cx + 40},${cy - 12} ${cx},${cy + 56}`} fill={b} opacity="0.6" />
        </g>
      );
    case "pulse":
      return (
        <g>
          <path d={`M0 ${cy} H${cx - 90} l 20 -10 l 18 60 l 26 -140 l 22 120 l 16 -30 H${w}`} fill="none" stroke={a} strokeWidth="5" strokeLinejoin="round" />
          <path d={`M0 ${cy} H${cx - 90} l 20 -10 l 18 60 l 26 -140 l 22 120 l 16 -30 H${w}`} fill="none" stroke={a} strokeWidth="18" opacity="0.15" />
          <rect x={cx - 14} y={cy + h * 0.15} width="28" height="80" fill={b} opacity="0.9" />
          <rect x={cx - 40} y={cy + h * 0.15 + 26} width="80" height="28" fill={b} opacity="0.9" />
        </g>
      );
  }
}
