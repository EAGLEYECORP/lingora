"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSeries } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";
import { getLanguage, STUDIO_LANGS, TIER_NAMES } from "@/lib/languages";
import { dueWords, episodeKey, loadLearner } from "@/lib/learner";
import { studioTiers, findStudioEpisode } from "@/lib/content/last-train-ep1";
import { STATIC_SITE, getApiKey, setApiKey, writeInBrowser } from "@/lib/browser-writers-room";
import { GenerationUnavailable } from "@/lib/writers-room";
import type { EpisodeScript } from "@/lib/types";
import Player from "@/components/Player";
import SceneArt from "@/components/SceneArt";
import { Back } from "@/components/Icons";

type State =
  | { status: "loading" }
  | { status: "ready"; script: EpisodeScript }
  | { status: "error"; message: string; unavailable: boolean };

const MESSAGES = [
  "Pitching the episode to the writers' room…",
  "Moving the story to a city where it belongs…",
  "Casting native names and voices…",
  "Writing every line at your level…",
  "Weaving in the words you're due to review…",
  "Adding the culture notes…",
  "Final table read…",
];

function cacheKey(s: string, ep: number, lang: string, tier: number) {
  return `lingora:ep:${s}:${ep}:${lang}:${tier}`;
}

export default function WatchClient() {
  const params = useParams<{ id: string; ep: string }>();
  const series = getSeries(params.id);
  const ep = Number(params.ep);
  const [prefs, update] = usePrefs();
  const [state, setState] = useState<State>({ status: "loading" });
  const [msg, setMsg] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const posRef = useRef({ scene: 0, line: 0 });
  const [start, setStart] = useState<{ scene: number; line: number } | null>(null);

  const target = prefs?.target;
  const level = prefs?.level;

  useEffect(() => {
    if (!series || !target || !level) return;
    let cancelled = false;
    setState({ status: "loading" });
    setMsg(0);

    // Resume position (kept when switching tier/language mid-episode)
    const rec = loadLearner(target).episodes[episodeKey(series.id, ep)];
    if (posRef.current.scene || posRef.current.line) setStart({ ...posRef.current });
    else if (rec && rec.progress < 0.98) setStart({ scene: rec.scene, line: rec.line });
    else setStart({ scene: 0, line: 0 });

    const key = cacheKey(series.id, ep, target, level);
    try {
      const cached = localStorage.getItem(key);
      if (cached) {
        setState({ status: "ready", script: JSON.parse(cached) });
        return;
      }
    } catch { /* no storage */ }

    // Studio cuts ship with the app: no network needed.
    const studio = findStudioEpisode(series.id, ep, target, level);
    if (studio) {
      setState({ status: "ready", script: studio });
      return;
    }

    const review = dueWords(loadLearner(target), 10).map((w) => w.lemma);
    const done = (data: EpisodeScript) => {
      if (cancelled) return;
      try { localStorage.setItem(key, JSON.stringify(data)); } catch { /* ignore */ }
      setState({ status: "ready", script: data });
    };
    if (STATIC_SITE) {
      if (!getApiKey()) {
        setState({ status: "error", message: "This episode hasn't been written in this language yet.", unavailable: true });
        return () => { cancelled = true; };
      }
      writeInBrowser({ series, ep, lang: target, tier: level, base: "English", review })
        .then(done)
        .catch((err: Error) => !cancelled && setState({ status: "error", message: err.message || "Generation failed.", unavailable: err instanceof GenerationUnavailable || /api key|authentication|401/i.test(err.message) }));
      return () => { cancelled = true; };
    }
    fetch("/api/episode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seriesId: series.id, ep, lang: target, tier: level, base: "English", review }),
    })
      .then(async (r) => {
        const data = await r.json();
        if (cancelled) return;
        if (!r.ok) {
          setState({ status: "error", message: data.error ?? "Something went wrong.", unavailable: data.code === "generation_unavailable" });
          return;
        }
        done(data);
      })
      .catch(() => !cancelled && setState({ status: "error", message: "Couldn't reach the studio. Check your connection.", unavailable: false }));
    return () => { cancelled = true; };
  }, [series, ep, target, level, attempt]);

  useEffect(() => {
    if (state.status !== "loading") return;
    const t = setInterval(() => setMsg((m) => Math.min(m + 1, MESSAGES.length - 1)), 6000);
    return () => clearInterval(t);
  }, [state.status]);

  const onPosition = useCallback((scene: number, line: number) => { posRef.current = { scene, line }; }, []);

  if (!series || !ep || ep > series.episodes.length) {
    return <main className="page container"><h1>Episode not found</h1><Link className="btn btn-primary" href="/">Home</Link></main>;
  }
  if (!prefs) return <div className="player" />;
  const lang = getLanguage(prefs.target);

  if (state.status === "ready" && start) {
    return (
      <Player
        key={`${state.script.lang}-${state.script.tier}-${state.script.ep}`}
        script={state.script}
        prefs={prefs}
        seriesTitle={series.title}
        totalEpisodes={series.episodes.length}
        start={start}
        onPrefs={update}
        onPosition={onPosition}
      />
    );
  }

  return (
    <div className="player">
      <div className="stage"><div className="stage-art"><SceneArt setting={series.settings[(ep - 1) % series.settings.length]} accent={series.palette[1]} /></div><div className="vignette" /></div>
      <div className="chrome">
        <div className="chrome-top">
          <Link href={`/series/${series.id}`} className="icon-btn" aria-label="Back"><Back /></Link>
          <div className="chrome-title">{series.title} · E{ep} “{series.episodes[ep - 1].title}”<small>{lang.native} · {TIER_NAMES[prefs.level]} dialogue</small></div>
        </div>
      </div>
      <div className="glass-backdrop" style={{ zIndex: 20 }} />
      <div className="generating" style={{ zIndex: 22 }}>
        {state.status === "loading" ? (
          <div style={{ maxWidth: 460 }}>
            <div className="spinner" />
            <h2 className="display" style={{ fontSize: 40, margin: "0 0 8px" }}>Premiere in progress</h2>
            <p style={{ fontSize: 17 }}>{MESSAGES[msg]}</p>
            <p className="muted" style={{ fontSize: 14 }}>
              You&apos;re the first person to watch this episode in {lang.name} at {TIER_NAMES[prefs.level]} level, so it&apos;s being written natively for you now.
              This usually takes about a minute. After that it&apos;s instant for everyone.
            </p>
          </div>
        ) : state.status === "error" ? (
          <div className="panel" style={{ maxWidth: 520, textAlign: "left" }}>
            <h2 style={{ marginTop: 0 }}>{state.unavailable ? (STATIC_SITE ? "Write this episode with your own key" : "On-demand episodes are switched off") : "This episode couldn't be written"}</h2>
            <p className="muted">{state.message}</p>
            {state.unavailable && STATIC_SITE && (
              <form onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get("key"); setApiKey(String(v ?? "").trim()); setAttempt((a) => a + 1); }} style={{ margin: "12px 0 16px" }}>
                <p className="muted" style={{ fontSize: 14, marginTop: 0 }}>
                  This site runs entirely in your browser. Paste an Anthropic API key and the writers&apos; room will write the episode natively for you.
                  The key is stored only in this browser and sent only to api.anthropic.com.
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <input name="key" type="password" className="search" placeholder="sk-ant-…" autoComplete="off" style={{ flex: 1, minWidth: 200, padding: "11px 14px" }} defaultValue={getApiKey()} />
                  <button className="btn btn-aurora btn-sm" type="submit">Write it</button>
                </div>
              </form>
            )}
            {state.unavailable && (
              <p className="muted" style={{ fontSize: 14 }}>
                Studio-finished episodes are available right now in{" "}
                {STUDIO_LANGS.map((c) => getLanguage(c).name).join(", ")} (The Last Train, episode 1).
              </p>
            )}
            <div className="glass-actions">
              {STUDIO_LANGS.filter((c) => c !== prefs.target && studioTiers(series.id, ep, c).length > 0).map((c) => (
                <button key={c} className="btn btn-glass btn-sm" onClick={() => update({ target: c })}>Watch in {getLanguage(c).native}</button>
              ))}
              {series.id !== "the-last-train" || ep !== 1 ? <Link className="btn btn-primary btn-sm" href="/watch/the-last-train/1">Play The Last Train E1</Link> : null}
              {!state.unavailable && <button className="btn btn-primary btn-sm" onClick={() => setAttempt((a) => a + 1)}>Try again</button>}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
