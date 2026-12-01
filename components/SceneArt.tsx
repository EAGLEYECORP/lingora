"use client";
import { useEffect, useRef } from "react";
import type { SettingKey } from "@/lib/types";

const RAINY: SettingKey[] = ["street-rain", "platform-night", "car-night"];
export const isRainy = (s: SettingKey) => RAINY.includes(s);

/** Layered, procedurally drawn backdrops: the "sets" of the Lingora pilot. */
export default function SceneArt({ setting, accent = "#e0475b" }: { setting: SettingKey; accent?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }} aria-hidden>
        <Backdrop setting={setting} accent={accent} />
      </svg>
      {isRainy(setting) && <Rain />}
      {(setting === "cafe-night" || setting === "apartment-night" || setting === "kitchen") && <Dust />}
    </div>
  );
}

function Sky({ top, bottom, id }: { top: string; bottom: string; id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id})`} />
    </>
  );
}

function Skyline({ y, color, seed, windows }: { y: number; color: string; seed: number; windows?: string }) {
  const blocks = [];
  let x = -20;
  let i = 0;
  while (x < 1640) {
    const bw = 60 + ((seed * (i + 3) * 37) % 110);
    const bh = 90 + ((seed * (i + 7) * 53) % 260);
    blocks.push({ x, w: bw, h: bh });
    x += bw + 6;
    i++;
  }
  return (
    <g>
      {blocks.map((b, k) => (
        <g key={k}>
          <rect x={b.x} y={y - b.h} width={b.w} height={b.h + 400} fill={color} />
          {windows &&
            Array.from({ length: Math.floor(b.h / 34) }).map((_, r) =>
              Array.from({ length: Math.floor(b.w / 24) }).map((_, c) =>
                (r * 7 + c * 3 + k) % 5 === 0 ? (
                  <rect key={`${r}-${c}`} x={b.x + 8 + c * 24} y={y - b.h + 14 + r * 34} width="10" height="14" fill={windows} opacity={0.35 + ((r + c) % 3) * 0.2} />
                ) : null,
              ),
            )}
        </g>
      ))}
    </g>
  );
}

function Backdrop({ setting, accent }: { setting: SettingKey; accent: string }) {
  switch (setting) {
    case "platform-night":
      return (
        <g>
          <Sky top="#05070d" bottom="#14233a" id="sk-pl" />
          <Skyline y={520} color="#0a1120" seed={7} windows="#f5c26b" />
          <rect x="0" y="180" width="1600" height="30" fill="#0b0f18" />
          {Array.from({ length: 7 }).map((_, i) => (
            <g key={i}>
              <rect x={60 + i * 250} y="200" width="18" height="520" fill="#0d1320" />
              <rect x={20 + i * 250} y="208" width="100" height="6" fill="#dfe8ff" opacity="0.8" />
              <ellipse cx={70 + i * 250} cy="230" rx="160" ry="60" fill="#cfe0ff" opacity="0.05" />
            </g>
          ))}
          <rect x="1040" y="330" width="380" height="90" rx="8" fill="#0d1726" stroke="#26344d" />
          <text x="1065" y="372" fill={accent} fontSize="30" fontFamily="monospace" letterSpacing="3">00:41  ——  ——</text>
          <rect x="1065" y="390" width="300" height="10" rx="5" fill="#7f8aa3" opacity="0.5" />
          <rect x="0" y="690" width="1600" height="220" fill="#0e131c" />
          <rect x="0" y="690" width="1600" height="14" fill="#f5c26b" opacity="0.75" />
          <rect x="0" y="704" width="1600" height="200" fill="url(#sk-pl)" opacity="0.3" />
          <rect x="1200" y="520" width="520" height="170" rx="20" fill="#121a28" />
          {Array.from({ length: 5 }).map((_, i) => (<rect key={i} x={1230 + i * 90} y="545" width="62" height="60" rx="6" fill="#ffe8a8" opacity="0.4" />))}
          <ellipse cx="1220" cy="600" rx="40" ry="30" fill={accent} opacity="0.85" />
        </g>
      );
    case "street-rain":
      return (
        <g>
          <Sky top="#04060c" bottom="#1b1530" id="sk-st" />
          <Skyline y={600} color="#0b0b16" seed={11} windows="#ffcf8a" />
          <Skyline y={700} color="#07070e" seed={5} windows="#7fd1ff" />
          <rect x="260" y="360" width="180" height="60" rx="8" fill="#ff3d68" opacity="0.85" />
          <text x="282" y="402" fill="#fff" fontSize="32" fontFamily="var(--font-display)" letterSpacing="4">BAR · 24H</text>
          <rect x="1180" y="300" width="70" height="200" rx="6" fill="#2de2c4" opacity="0.6" />
          <rect x="0" y="700" width="1600" height="200" fill="#0a0a12" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={i * 170 + 30} y={720 + (i % 3) * 30} width="120" height="6" rx="3" fill={i % 2 ? "#ff3d68" : "#ffcf8a"} opacity="0.25" />
          ))}
          <rect x="0" y="700" width="1600" height="200" fill="url(#sk-st)" opacity="0.35" />
          {[220, 760, 1360].map((x) => (
            <g key={x}>
              <rect x={x} y="250" width="10" height="460" fill="#0f0f18" />
              <ellipse cx={x + 5} cy="255" rx="22" ry="8" fill="#ffe7b0" />
              <ellipse cx={x + 5} cy="420" rx="170" ry="260" fill="#ffe7b0" opacity="0.06" />
            </g>
          ))}
        </g>
      );
    case "cafe-night":
      return (
        <g>
          <Sky top="#1a0e08" bottom="#2b170c" id="sk-cf" />
          <rect x="80" y="110" width="620" height="420" rx="10" fill="#0a0d16" stroke="#3a2416" strokeWidth="14" />
          <Skyline y={530} color="#121827" seed={3} windows="#ffcf8a" />
          <rect x="80" y="110" width="620" height="420" fill="#7fb6ff" opacity="0.06" />
          <rect x="80" y="110" width="620" height="420" rx="10" fill="none" stroke="#3a2416" strokeWidth="14" />
          <line x1="390" y1="110" x2="390" y2="530" stroke="#3a2416" strokeWidth="10" />
          <rect x="820" y="120" width="700" height="18" fill="#3a2416" />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x={840 + i * 56} y={150 + (i % 2) * 8} width="26" height={70 + (i % 3) * 16} rx="5" fill={["#7a2e1d", "#355e3b", "#c58b2b", "#2e3f6e"][i % 4]} opacity="0.9" />
          ))}
          <rect x="820" y="250" width="700" height="14" fill="#3a2416" />
          {[960, 1220].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="90" stroke="#000" strokeWidth="3" />
              <path d={`M${x - 46} 130 Q ${x} 70 ${x + 46} 130 Z`} fill="#c98a3c" />
              <ellipse cx={x} cy="300" rx="260" ry="200" fill="#ffb15c" opacity="0.12" />
            </g>
          ))}
          <rect x="0" y="600" width="1600" height="300" fill="#2a160b" />
          <rect x="0" y="600" width="1600" height="26" fill="#5a331a" />
          <rect x="0" y="626" width="1600" height="274" fill="#000" opacity="0.35" />
          <circle cx="640" cy="590" r="24" fill="#f4efe6" />
          <ellipse cx="640" cy="568" rx="20" ry="6" fill="#6b3d1f" />
          <circle cx="980" cy="590" r="24" fill="#f4efe6" />
          <rect x="1180" y="560" width="120" height="44" rx="8" fill="#e8d6b9" />
          <path d="M600 548 q 10 -30 0 -60" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" fill="none" />
          <rect x="420" y="560" width="110" height="40" rx="4" fill="#efe1c4" transform="rotate(-6 475 580)" />
          <rect x="420" y="560" width="110" height="40" rx="4" fill="none" stroke={accent} strokeWidth="3" transform="rotate(-6 475 580)" />
        </g>
      );
    case "apartment-night":
      return (
        <g>
          <Sky top="#0c0a14" bottom="#1d1626" id="sk-ap" />
          <rect x="980" y="120" width="460" height="480" fill="#0a1020" />
          <Skyline y={560} color="#131a2e" seed={9} windows="#ffd9a0" />
          <rect x="980" y="120" width="460" height="480" fill="none" stroke="#2a2233" strokeWidth="16" />
          <line x1="1210" y1="120" x2="1210" y2="600" stroke="#2a2233" strokeWidth="10" />
          <rect x="120" y="340" width="520" height="260" rx="30" fill="#2b2238" />
          <rect x="140" y="300" width="160" height="110" rx="20" fill="#3b2f4d" />
          <rect x="330" y="300" width="160" height="110" rx="20" fill="#3b2f4d" />
          <rect x="760" y="250" width="12" height="380" fill="#1a1622" />
          <path d="M700 250 h 130 l -30 -80 h -70 Z" fill="#e9b872" />
          <ellipse cx="766" cy="420" rx="260" ry="300" fill="#ffc77a" opacity="0.1" />
          <rect x="0" y="640" width="1600" height="260" fill="#17121e" />
        </g>
      );
    case "rooftop-dawn":
      return (
        <g>
          <Sky top="#2a3b6e" bottom="#ffb38a" id="sk-rf" />
          <circle cx="1150" cy="640" r="120" fill="#ffd79c" />
          <circle cx="1150" cy="640" r="260" fill="#ffd79c" opacity="0.18" />
          <Skyline y={700} color="#3a2f52" seed={13} />
          <Skyline y={760} color="#251d38" seed={4} />
          <rect x="0" y="760" width="1600" height="140" fill="#1a1426" />
          <rect x="0" y="740" width="1600" height="20" fill="#2b2240" />
          {Array.from({ length: 20 }).map((_, i) => (<rect key={i} x={i * 84} y="690" width="5" height="60" fill="#2b2240" />))}
          <rect x="0" y="688" width="1600" height="6" fill="#2b2240" />
        </g>
      );
    case "office-day":
      return (
        <g>
          <Sky top="#d7e2ee" bottom="#9fb2c7" id="sk-of" />
          <Skyline y={520} color="#8597ad" seed={6} />
          {Array.from({ length: 5 }).map((_, i) => (<rect key={i} x={i * 330} y="0" width="16" height="600" fill="#4b5768" />))}
          <rect x="0" y="560" width="1600" height="340" fill="#2f3743" />
          <rect x="300" y="480" width="900" height="30" fill="#1d232c" />
          <rect x="560" y="330" width="260" height="150" rx="8" fill="#10141a" />
          <rect x="574" y="344" width="232" height="122" fill="#2de2c4" opacity="0.25" />
        </g>
      );
    case "market-day":
      return (
        <g>
          <Sky top="#ffcf8a" bottom="#ff8c5a" id="sk-mk" />
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i}>
              <path d={`M${i * 280 - 20} 300 L${i * 280 + 120} 220 L${i * 280 + 260} 300 Z`} fill={["#d7263d", "#1b998b", "#f46036", "#2e294e"][i % 4]} />
              <rect x={i * 280} y="300" width="240" height="320" fill="#3b2418" />
              {Array.from({ length: 5 }).map((_, k) => (<circle key={k} cx={i * 280 + 30 + k * 44} cy="560" r="18" fill={["#ffd23f", "#ee4266", "#3bceac", "#ff9f1c"][(i + k) % 4]} />))}
            </g>
          ))}
          <rect x="0" y="620" width="1600" height="280" fill="#5a3a26" />
        </g>
      );
    case "car-night":
      return (
        <g>
          <Sky top="#03040a" bottom="#101a2c" id="sk-cr" />
          {Array.from({ length: 30 }).map((_, i) => (<circle key={i} cx={(i * 211) % 1600} cy={300 + ((i * 97) % 200)} r={6 + (i % 4) * 5} fill={i % 3 ? "#ffcf8a" : "#ff4d6d"} opacity="0.35" />))}
          <path d="M0 0 H1600 V200 Q 800 120 0 200 Z" fill="#05060a" />
          <path d="M0 900 V620 Q 800 520 1600 620 V900 Z" fill="#07080d" />
          <rect x="0" y="0" width="80" height="900" fill="#05060a" />
          <rect x="1520" y="0" width="80" height="900" fill="#05060a" />
          <circle cx="1200" cy="760" r="120" fill="none" stroke="#1a1d26" strokeWidth="26" />
          <rect x="700" y="640" width="200" height="40" rx="8" fill="#0f1218" />
          <rect x="720" y="650" width="60" height="20" rx="4" fill="#2de2c4" opacity="0.4" />
        </g>
      );
    case "forest-dusk":
      return (
        <g>
          <Sky top="#1b2a3a" bottom="#d0866b" id="sk-fo" />
          {Array.from({ length: 16 }).map((_, i) => (<polygon key={i} points={`${i * 110},700 ${i * 110 + 60},${280 + (i % 4) * 50} ${i * 110 + 120},700`} fill={i % 2 ? "#0f1f1a" : "#132a22"} />))}
          <rect x="0" y="700" width="1600" height="200" fill="#0b1612" />
        </g>
      );
    case "starship":
      return (
        <g>
          <Sky top="#02030a" bottom="#0b0f24" id="sk-ss" />
          {Array.from({ length: 120 }).map((_, i) => (<circle key={i} cx={(i * 137) % 1600} cy={(i * 71) % 520} r={(i % 3) * 0.8 + 0.6} fill="#fff" opacity={0.3 + (i % 5) * 0.12} />))}
          <circle cx="800" cy="1150" r="700" fill="#2b6cb0" opacity="0.6" />
          <circle cx="800" cy="1170" r="700" fill="#0b0f24" opacity="0.4" />
          <path d="M0 0 H1600 V120 L1400 160 H200 L0 120 Z" fill="#141a2e" />
          <path d="M0 900 V700 L200 640 H1400 L1600 700 V900 Z" fill="#141a2e" />
          <rect x="200" y="160" width="1200" height="480" fill="none" stroke="#2a3456" strokeWidth="14" rx="30" />
          <rect x="220" y="660" width="300" height="10" rx="5" fill="#7b5cff" opacity="0.8" />
          <rect x="1080" y="660" width="300" height="10" rx="5" fill="#2de2e6" opacity="0.8" />
        </g>
      );
    case "kitchen":
      return (
        <g>
          <Sky top="#2a1a0f" bottom="#3e2614" id="sk-kt" />
          {Array.from({ length: 8 }).map((_, r) => Array.from({ length: 16 }).map((_, c) => (<rect key={`${r}-${c}`} x={c * 100 + 2} y={r * 60 + 2} width="96" height="56" fill="#e8dcc7" opacity="0.08" />)))}
          <rect x="0" y="540" width="1600" height="360" fill="#1d1d22" />
          <rect x="0" y="520" width="1600" height="30" fill="#8a8f99" />
          {[300, 700, 1100].map((x) => (<g key={x}><circle cx={x} cy="500" r="60" fill="#2b2b30" stroke="#9aa0a8" strokeWidth="6" /><path d={`M${x - 20} 430 q 14 -30 0 -60`} stroke="#fff" strokeOpacity="0.3" strokeWidth="5" fill="none" /></g>))}
          {[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={1250 + i * 60} y="160" width="10" height="120" fill="#9aa0a8" />))}
        </g>
      );
    case "hospital":
      return (
        <g>
          <Sky top="#0c1f1a" bottom="#173b31" id="sk-hs" />
          <rect x="0" y="0" width="1600" height="60" fill="#e9fff4" opacity="0.08" />
          {Array.from({ length: 5 }).map((_, i) => (<rect key={i} x={120 + i * 300} y="30" width="200" height="16" rx="8" fill="#e9fff4" opacity="0.7" />))}
          <rect x="100" y="220" width="400" height="300" rx="10" fill="#0a1512" stroke="#2b5a4b" strokeWidth="6" />
          <path d="M120 380 H220 l 20 -40 l 30 90 l 30 -120 l 25 70 H480" stroke="#52b788" strokeWidth="5" fill="none" />
          <rect x="0" y="620" width="1600" height="280" fill="#0f2621" />
          <rect x="900" y="480" width="560" height="140" rx="20" fill="#dfeee8" opacity="0.85" />
        </g>
      );
  }
}

/** Animated rain on a canvas layer. */
function Rain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      canvas.width = canvas.clientWidth * devicePixelRatio;
      canvas.height = canvas.clientHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);
    const drops = Array.from({ length: 260 }, () => ({ x: Math.random(), y: Math.random(), l: 0.02 + Math.random() * 0.04, v: 0.012 + Math.random() * 0.02, o: 0.15 + Math.random() * 0.35 }));
    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = devicePixelRatio;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(190,210,255,${d.o})`;
        ctx.beginPath();
        ctx.moveTo(d.x * w, d.y * h);
        ctx.lineTo(d.x * w - d.l * h * 0.15, (d.y + d.l) * h);
        ctx.stroke();
        if (!reduce) {
          d.y += d.v;
          d.x -= d.v * 0.15;
          if (d.y > 1) { d.y = -0.05; d.x = Math.random() * 1.1; }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/** Floating dust in warm interior light. */
function Dust() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 41) % 100}%`,
            top: `${(i * 67) % 100}%`,
            width: 3,
            height: 3,
            borderRadius: 3,
            background: "rgba(255,220,170,0.5)",
            animation: `kenburns ${8 + (i % 6) * 3}s ease-in-out ${i * -1.3}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

/** A stylised character silhouette, tinted with the character's colour. */
export function Actor({ color, voice }: { color: string; voice: "f" | "m" }) {
  return (
    <svg viewBox="0 0 200 260" aria-hidden>
      <defs>
        <radialGradient id={`rim-${color.slice(1)}`} cx="0.5" cy="0.3" r="0.7">
          <stop offset="0" stopColor={color} stopOpacity="0.55" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="120" rx="100" ry="130" fill={`url(#rim-${color.slice(1)})`} />
      {voice === "f" ? (
        <path d="M100 30c-30 0-46 22-46 50 0 20 6 40 4 62-1 10-8 18-8 18h100s-7-8-8-18c-2-22 4-42 4-62 0-28-16-50-46-50Z" fill="#050508" />
      ) : (
        <path d="M100 36c-24 0-40 18-40 44 0 26 16 46 40 46s40-20 40-46c0-26-16-44-40-44Z" fill="#050508" />
      )}
      <circle cx="100" cy="84" r="36" fill="#050508" />
      <path d="M20 260c4-56 36-92 80-92s76 36 80 92Z" fill="#050508" />
      <path d="M100 168c-44 0-76 36-80 92" stroke={color} strokeWidth="3" fill="none" opacity="0.8" />
      <path d="M64 84a36 36 0 0 1 36-36" stroke={color} strokeWidth="3" fill="none" opacity="0.8" />
    </svg>
  );
}
