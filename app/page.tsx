"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CATALOG, getSeries } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";
import { getLanguage, STUDIO_LANGS, TIER_NAMES } from "@/lib/languages";
import { loadLearner, type EpisodeRecord } from "@/lib/learner";
import PosterArt from "@/components/PosterArt";
import SeriesCard from "@/components/SeriesCard";
import { Play, Info } from "@/components/Icons";
import type { Series } from "@/lib/types";

const ROWS: { title: string; sub: string; genres: string[] }[] = [
  { title: "Edge-of-your-seat", sub: "Thrillers, crime and mystery", genres: ["Thriller", "Crime", "Mystery", "Heist", "Action"] },
  { title: "Feel-good & funny", sub: "Comedy, family and romance: the gentlest way in", genres: ["Comedy", "Family", "Romance"] },
  { title: "Prestige drama", sub: "Dense dialogue, big emotions", genres: ["Drama", "Medical", "Sci-Fi"] },
];

export default function HomePage() {
  const router = useRouter();
  const [prefs] = usePrefs();
  const [continueList, setContinueList] = useState<EpisodeRecord[]>([]);

  useEffect(() => {
    if (prefs && !prefs.onboarded) router.replace("/onboarding");
    if (prefs) {
      const l = loadLearner(prefs.target);
      setContinueList(Object.values(l.episodes).filter((e) => e.progress < 0.98).sort((a, b) => b.updated - a.updated));
    }
  }, [prefs, router]);

  const hero = getSeries("the-last-train")!;
  const lang = prefs ? getLanguage(prefs.target) : null;
  const instant = prefs ? STUDIO_LANGS.includes(prefs.target) : false;

  const forLevel = useMemo(() => {
    if (!prefs) return CATALOG;
    const fit = (s: Series) => {
      const low = s.levels.startsWith("A1") ? 1 : s.levels.startsWith("A2") ? 2 : s.levels.startsWith("B1") ? 2.5 : 3;
      return Math.abs(low - prefs.level);
    };
    return [...CATALOG].sort((a, b) => fit(a) - fit(b));
  }, [prefs]);

  if (!prefs || !prefs.onboarded) return <main className="page" />;

  const resume = continueList[0];
  const heroHref = resume && resume.seriesId === hero.id ? `/watch/${hero.id}/${resume.ep}` : `/watch/${hero.id}/1`;

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-art">
          <PosterArt series={hero} wide showTitle={false} />
        </div>
        <div className="hero-content">
          <span className="original-badge"><b /> Lingora Original · Series</span>
          <h1 className="hero-title display">{hero.title}</h1>
          <p className="hero-tagline">{hero.tagline}</p>
          <div className="hero-meta">
            <span className="chip chip-aurora">In {lang?.native}</span>
            <span className="chip">{TIER_NAMES[prefs.level]} dialogue</span>
            <span>{hero.year}</span>·<span>{hero.rating}</span>·<span>{hero.genres.join(" / ")}</span>
          </div>
          <div className="hero-actions">
            <Link href={heroHref} className="btn btn-primary"><Play width={20} height={20} /> {resume?.seriesId === hero.id ? `Resume E${resume.ep}` : "Play S1:E1"}</Link>
            <Link href={`/series/${hero.id}`} className="btn btn-glass"><Info width={20} height={20} /> Episodes & info</Link>
          </div>
          {!instant && (
            <p className="dim" style={{ fontSize: 13, marginTop: 16 }}>
              Episodes in {lang?.name} are written by the Lingora writers&apos; room the first time someone presses play, then cached.
            </p>
          )}
        </div>
      </section>

      <div className="rows">
        {continueList.length > 0 && (
          <Row title="Continue watching" sub={`Picking up in ${lang?.native}`}>
            {continueList.map((e) => {
              const s = getSeries(e.seriesId);
              if (!s) return null;
              return (
                <Link key={e.key} href={`/watch/${s.id}/${e.ep}`} className="card card-wide">
                  <div className="card-poster"><PosterArt series={s} wide /></div>
                  <div className="progress-bar" style={{ marginTop: 8 }}><i style={{ width: `${Math.round(e.progress * 100)}%` }} /></div>
                  <div className="card-title">{s.title} · E{e.ep} “{s.episodes[e.ep - 1]?.title}”</div>
                  <div className="card-meta">{Math.round(e.comprehension * 100)}% understood so far</div>
                </Link>
              );
            })}
          </Row>
        )}

        <Row title={`Made for your level`} sub={`${TIER_NAMES[prefs.level]} tier · every show adapts as you improve`}>
          {forLevel.map((s) => (
            <SeriesCard key={s.id} series={s} badge={s.id === "the-last-train" && instant ? "Ready now" : undefined} />
          ))}
        </Row>

        {ROWS.map((r) => {
          const list = CATALOG.filter((s) => s.genres.some((g) => r.genres.includes(g)));
          return (
            <Row key={r.title} title={r.title} sub={r.sub}>
              {list.map((s) => (
                <SeriesCard key={s.id} series={s} wide />
              ))}
            </Row>
          );
        })}
      </div>
    </main>
  );
}

function Row({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="row">
      <div className="row-head">
        <h2 className="row-title">{title}</h2>
        {sub && <span className="row-sub">{sub}</span>}
      </div>
      <div className="scroller">{children}</div>
    </section>
  );
}
