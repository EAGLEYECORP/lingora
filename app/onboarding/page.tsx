"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { LANGUAGES, LEVELS, STUDIO_LANGS, getLanguage } from "@/lib/languages";
import { DEFAULT_PREFS, loadPrefs, savePrefs, type Prefs } from "@/lib/prefs";
import type { Tier } from "@/lib/types";

const GENRES = ["Thriller", "Romance", "Comedy", "Sci-Fi", "Crime", "Drama", "Mystery", "Action"];

export default function OnboardingPage() {
  return (
    <Suspense>
      <Onboarding />
    </Suspense>
  );
}

function Onboarding() {
  const router = useRouter();
  const params = useSearchParams();
  const [step, setStep] = useState(Number(params.get("step") ?? 0));
  const [draft, setDraft] = useState<Prefs>(DEFAULT_PREFS);
  const [q, setQ] = useState("");

  useEffect(() => setDraft(loadPrefs()), []);
  const returning = draft.onboarded;

  const langs = useMemo(() => {
    const t = q.trim().toLowerCase();
    return LANGUAGES.filter((l) => !t || l.name.toLowerCase().includes(t) || l.native.toLowerCase().includes(t) || l.code.toLowerCase().startsWith(t));
  }, [q]);

  const finish = (patch: Partial<Prefs> = {}) => {
    savePrefs({ ...draft, ...patch, onboarded: true });
    router.push("/");
  };

  return (
    <main className="onb">
      <div className="onb-glow" />
      <div className="onb-inner">
        <div className="logo" style={{ justifyContent: "center", marginBottom: 26 }}>
          <span className="logo-mark">L</span>LINGORA
        </div>
        <div className="onb-steps">{[0, 1, 2].map((i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>

        {step === 0 && (
          <section>
            <h1 className="display">What language do you want to <span className="aurora-text">live in?</span></h1>
            <p className="muted" style={{ marginTop: 0 }}>
              Every show on Lingora is written natively in the language you pick: native dialogue, local culture, real places.
              Studio-finished episodes play instantly. Any other language is written for you on demand.
            </p>
            <input className="search" placeholder="Search 50+ languages, or type any language on Earth…" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
            <div className="lang-grid" role="listbox" aria-label="Languages">
              {langs.map((l) => (
                <button key={l.code} role="option" aria-selected={draft.target === l.code} className={`lang-tile ${draft.target === l.code ? "on" : ""}`} onClick={() => setDraft({ ...draft, target: l.code })}>
                  <b lang={l.bcp47}>{l.native}</b>
                  <span>{l.name}{STUDIO_LANGS.includes(l.code) ? " · instant" : ""}</span>
                </button>
              ))}
              {q.trim() && !langs.length && (
                <div className="panel" style={{ gridColumn: "1 / -1" }}>
                  <p style={{ marginTop: 0 }}>Not on our list yet? The writers&apos; room can still try any living language.</p>
                  <button className="btn btn-aurora" onClick={() => setDraft({ ...draft, target: q.trim() })}>Learn “{q.trim()}”</button>
                </div>
              )}
            </div>
            <div className="onb-foot">
              <span className="muted">Learning: <b style={{ color: "#fff" }}>{getLanguage(draft.target).name}</b> · from English</span>
              <div style={{ display: "flex", gap: 8 }}>
                {returning && <button className="btn btn-glass" onClick={() => finish()}>Save & close</button>}
                <button className="btn btn-primary" onClick={() => setStep(1)}>Continue</button>
              </div>
            </div>
          </section>
        )}

        {step === 1 && (
          <section>
            <h1 className="display">How much <span className="aurora-text">{getLanguage(draft.target).name}</span> do you speak?</h1>
            <p className="muted" style={{ marginTop: 0 }}>We&apos;ll match the dialogue to your level and keep adjusting as you watch. You can change it any time, even mid-scene.</p>
            <div className="level-grid">
              {LEVELS.map((lv) => (
                <button key={lv.tier} className={`level-tile ${draft.level === lv.tier ? "on" : ""}`} onClick={() => setDraft({ ...draft, level: lv.tier as Tier })}>
                  <span className="chip">{lv.cefr}</span>
                  <b>{lv.label}</b>
                  <span className="muted" style={{ fontSize: 14 }}>{lv.desc}</span>
                </button>
              ))}
            </div>
            <div className="onb-foot">
              <button className="btn btn-glass" onClick={() => setStep(0)}>Back</button>
              <button className="btn btn-primary" onClick={() => setStep(2)}>Continue</button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <h1 className="display">What do you <span className="aurora-text">love watching?</span></h1>
            <p className="muted" style={{ marginTop: 0 }}>Pick a few and we&apos;ll put the right stories up front.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
              {GENRES.map((g) => {
                const on = draft.genres.includes(g);
                return (
                  <button key={g} className={`btn ${on ? "btn-aurora" : "btn-glass"}`} onClick={() => setDraft({ ...draft, genres: on ? draft.genres.filter((x) => x !== g) : [...draft.genres, g] })}>
                    {g}
                  </button>
                );
              })}
            </div>
            <div className="onb-foot">
              <button className="btn btn-glass" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-primary" onClick={() => finish()}>Start watching</button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
