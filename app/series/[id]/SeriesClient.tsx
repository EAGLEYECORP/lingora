"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getSeries } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";
import { getLanguage, TIER_NAMES } from "@/lib/languages";
import { studioTiers } from "@/lib/content/last-train-ep1";
import { loadLearner, episodeKey, type Learner } from "@/lib/learner";
import PosterArt from "@/components/PosterArt";
import SceneArt from "@/components/SceneArt";
import { Play } from "@/components/Icons";
import type { Tier } from "@/lib/types";

export default function SeriesClient() {
  const { id } = useParams<{ id: string }>();
  const series = getSeries(id);
  const [prefs, update] = usePrefs();
  const [learner, setLearner] = useState<Learner | null>(null);
  useEffect(() => { if (prefs) setLearner(loadLearner(prefs.target)); }, [prefs]);

  if (!series) return <main className="page container"><h1>Series not found</h1><Link href="/" className="btn btn-primary">Home</Link></main>;
  if (!prefs) return <main className="page" />;
  const lang = getLanguage(prefs.target);

  return (
    <main className="page">
      <section className="hero series-hero">
        <div className="hero-art"><PosterArt series={series} wide showTitle={false} /></div>
        <div className="hero-content">
          <span className="original-badge"><b /> Lingora Original</span>
          <h1 className="hero-title display">{series.title}</h1>
          <p className="hero-tagline">{series.logline}</p>
          <div className="hero-meta">
            <span className="chip chip-aurora">In {lang.native}</span>
            <span>{series.year}</span>·<span>{series.rating}</span>·<span>{series.genres.join(" / ")}</span>·<span>Levels {series.levels}</span>
          </div>
          <div className="hero-actions">
            <Link href={`/watch/${series.id}/1`} className="btn btn-primary"><Play width={20} height={20} /> Play E1</Link>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <h2 className="section-title" style={{ margin: 0 }}>Season 1</h2>
          <div className="segmented" role="radiogroup" aria-label="Dialogue difficulty">
            {([1, 2, 3, 4] as Tier[]).map((t) => (
              <button key={t} className={prefs.level === t ? "on" : ""} onClick={() => update({ level: t })} role="radio" aria-checked={prefs.level === t}>
                {TIER_NAMES[t]}
              </button>
            ))}
          </div>
        </div>
        <div className="episodes">
          {series.episodes.map((e, i) => {
            const ep = i + 1;
            const rec = learner?.episodes[episodeKey(series.id, ep)];
            const tiers = studioTiers(series.id, ep, prefs.target);
            const ready = tiers.length > 0;
            return (
              <Link key={i} href={`/watch/${series.id}/${ep}`} className="episode">
                <div className="episode-num">{ep}</div>
                <div className="episode-thumb"><SceneArt setting={series.settings[i % series.settings.length]} accent={series.palette[1]} /></div>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.synopsis}</p>
                  <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                    <span className="chip">~{series.id === "the-last-train" && ep === 1 ? 6 : 8} min pilot cut</span>
                    {ready ? <span className="chip chip-aurora">Ready now · {tiers.map((t) => TIER_NAMES[t]).join(" / ")}</span> : <span className="chip">Written on demand in {lang.name}</span>}
                    {rec && <span className="chip">{Math.round(rec.comprehension * 100)}% understood</span>}
                  </div>
                  {rec && <div className="progress-bar" style={{ marginTop: 10 }}><i style={{ width: `${rec.progress * 100}%` }} /></div>}
                </div>
                <span className="icon-btn" aria-hidden><Play /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
