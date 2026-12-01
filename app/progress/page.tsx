"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { getLanguage, TIER_NAMES } from "@/lib/languages";
import { currentStrength, KNOWN, loadLearner, stats, type Learner } from "@/lib/learner";
import { getSeries } from "@/lib/catalog";

export default function ProgressPage() {
  const [prefs] = usePrefs();
  const [learner, setLearner] = useState<Learner | null>(null);
  const [hover, setHover] = useState<{ x: number; y: number; lemma: string; gloss: string; s: number } | null>(null);
  useEffect(() => { if (prefs) setLearner(loadLearner(prefs.target)); }, [prefs]);

  const stars = useMemo(() => {
    if (!learner) return [];
    const words = Object.values(learner.words).sort((a, b) => a.firstSeen - b.firstSeen);
    // Golden-angle spiral: earliest words at the core, the constellation grows outward
    return words.map((w, i) => {
      const r = 18 + Math.sqrt(i) * 34;
      const a = i * 2.39996;
      const jitter = ((w.lemma.charCodeAt(0) * 7) % 13) - 6;
      return { w, x: 800 + Math.cos(a) * r * 1.6 + jitter, y: 450 + Math.sin(a) * r + jitter, s: currentStrength(w) };
    });
  }, [learner]);

  if (!prefs || !learner) return <main className="page" />;
  const lang = getLanguage(prefs.target);
  const st = stats(learner);
  const days = Array.from({ length: 7 }, (_, k) => {
    const d = new Date(Date.now() - (6 - k) * 86_400_000).toISOString().slice(0, 10);
    return { d, m: Math.round((learner.week[d] ?? 0) / 60) };
  });
  const weekMin = days.reduce((a, b) => a + b.m, 0);
  const goal = 45;
  const eps = Object.values(learner.episodes).sort((a, b) => b.updated - a.updated);

  return (
    <main className="page container">
      <p className="original-badge"><b /> Your {lang.name}</p>
      <h1 className="display" style={{ fontSize: "clamp(44px, 8vw, 84px)", margin: "8px 0 18px" }}>Fluency <span className="aurora-text">Map</span></h1>

      <div className="fmap" onMouseLeave={() => setHover(null)}>
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id="star" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" /><stop offset="0.4" stopColor="#2de2c4" stopOpacity="0.8" /><stop offset="1" stopColor="#8b5cff" stopOpacity="0" /></radialGradient>
          </defs>
          {stars.slice(1).map((p, i) => (i % 3 === 0 && p.s >= KNOWN && stars[i].s >= KNOWN ? <line key={`l${i}`} x1={stars[i].x} y1={stars[i].y} x2={p.x} y2={p.y} stroke="#2de2c4" strokeOpacity="0.15" /> : null))}
          {stars.map((p) => (
            <g
              key={p.w.lemma}
              onMouseEnter={(e) => {
                const box = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                const scale = Math.min(box.width / 1600, box.height / 900);
                const ox = (box.width - 1600 * scale) / 2;
                const oy = (box.height - 900 * scale) / 2;
                setHover({ x: ox + p.x * scale, y: oy + p.y * scale, lemma: p.w.lemma, gloss: p.w.gloss, s: p.s });
              }}
            >
              <circle cx={p.x} cy={p.y} r={6 + p.s * 18} fill="url(#star)" opacity={0.25 + p.s * 0.75} />
              <circle cx={p.x} cy={p.y} r={1.5 + p.s * 3} fill={p.s >= KNOWN ? "#fff" : "#8b8aa0"} />
              {p.s >= KNOWN && stars.length < 140 && <text x={p.x + 10} y={p.y + 4} fontSize="15" fill="#fff" opacity="0.7">{p.w.lemma}</text>}
            </g>
          ))}
          {!stars.length && <text x="800" y="450" textAnchor="middle" fill="#6d6b7e" fontSize="28">Your constellation starts with your first episode.</text>}
        </svg>
        {hover && <div className="fmap-tip" style={{ left: hover.x, top: hover.y }}><b>{hover.lemma}</b> · {hover.gloss} · {Math.round(hover.s * 100)}%</div>}
      </div>

      <div className="stat-grid" style={{ margin: "18px 0 30px" }}>
        <div className="stat"><b className="aurora-text">{st.known}</b><span>words you know</span></div>
        <div className="stat"><b>{st.met}</b><span>words met in stories</span></div>
        <div className="stat"><b>{st.minutes}</b><span>minutes watched</span></div>
        <div className="stat"><b>{st.episodes}</b><span>episodes finished</span></div>
        <div className="stat"><b>{st.spoken}</b><span>lines spoken aloud</span></div>
        <div className="stat"><b>{TIER_NAMES[prefs.level]}</b><span>current dialogue tier</span></div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}>
        <div className="panel">
          <h2 className="section-title">Weekly rhythm</h2>
          <p className="muted" style={{ marginTop: -8 }}>No streaks to break. Aim for about three episodes a week, whenever suits you.</p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 120, margin: "16px 0 8px" }}>
            {days.map((d) => (
              <div key={d.d} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ height: Math.max(4, Math.min(100, d.m * 5)), borderRadius: 6, background: d.m ? "var(--aurora)" : "rgba(255,255,255,.08)" }} />
                <div className="dim" style={{ fontSize: 11, marginTop: 6 }}>{new Date(d.d).toLocaleDateString("en", { weekday: "short" })}</div>
              </div>
            ))}
          </div>
          <div className="progress-bar"><i style={{ width: `${Math.min(100, (weekMin / goal) * 100)}%` }} /></div>
          <p className="dim" style={{ fontSize: 13 }}>{weekMin} / {goal} min this week</p>
        </div>
        <div className="panel">
          <h2 className="section-title">Your episodes</h2>
          {eps.length ? (
            eps.map((e) => {
              const s = getSeries(e.seriesId);
              return (
                <Link key={e.key} href={`/watch/${e.seriesId}/${e.ep}`} style={{ display: "block", padding: "10px 0", borderTop: "1px solid var(--line)" }}>
                  <b>{s?.title} · E{e.ep}</b> <span className="chip" style={{ marginLeft: 6 }}>{TIER_NAMES[e.tier]}</span>
                  <div className="muted" style={{ fontSize: 13 }}>{Math.round(e.comprehension * 100)}% understood · {Math.round(e.progress * 100)}% watched</div>
                </Link>
              );
            })
          ) : (
            <p className="muted">Nothing yet. <Link href="/watch/the-last-train/1" style={{ color: "var(--aurora-1)" }}>Start The Last Train →</Link></p>
          )}
        </div>
      </div>
    </main>
  );
}
