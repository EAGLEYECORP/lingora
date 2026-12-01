"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { EpisodeScript, LexEntry, Line, Tier } from "@/lib/types";
import { buildLexMap, plainText, tokenize, type Token } from "@/lib/tokenize";
import { getLanguage, STUDIO_LANGS, TIER_NAMES, LANGUAGES } from "@/lib/languages";
import type { Prefs, SubtitleMode } from "@/lib/prefs";
import {
  addTime, currentStrength, episodeKey, expose, KNOWN, loadLearner, saveLearner, tapped, toggleSaved, wordStrength, type Learner,
} from "@/lib/learner";
import { listen, loadVoices, setAmbient, speak, stopSpeaking, sttSupported, ttsSupported, hasVoiceFor } from "@/lib/speech";
import SceneArt, { Actor, isRainy } from "./SceneArt";
import { Back, Bookmark, Close, Mic, Next, Pause, Play, Prev, Replay, Settings, Sparkle, Speaker, Subs, Fullscreen } from "./Icons";

const RATE: Record<Tier, number> = { 1: 0.78, 2: 0.9, 3: 1.0, 4: 1.08 };
const MODES: { id: SubtitleMode; label: string }[] = [
  { id: "progressive", label: "Progressive" },
  { id: "dual", label: "Dual" },
  { id: "target", label: "Target only" },
  { id: "off", label: "Off" },
];

type Overlay =
  | { kind: "word"; entry: LexEntry | null; token: Token; line: Line }
  | { kind: "line"; line: Line }
  | { kind: "yourline"; line: Line }
  | { kind: "culture"; title: string; body: string }
  | null;

interface Props {
  script: EpisodeScript;
  prefs: Prefs;
  seriesTitle: string;
  totalEpisodes: number;
  start: { scene: number; line: number };
  onPrefs: (patch: Partial<Prefs>) => void;
  onPosition: (scene: number, line: number) => void;
}

export default function Player({ script, prefs, seriesTitle, totalEpisodes, start, onPrefs, onPosition }: Props) {
  const lang = getLanguage(script.lang);
  const lexMap = useMemo(() => buildLexMap(script.lexicon), [script.lexicon]);
  const castMap = useMemo(() => new Map(script.cast.map((c, i) => [c.id, { ...c, slot: i }])), [script.cast]);

  const [scene, setScene] = useState(Math.min(start.scene, script.scenes.length - 1));
  const [line, setLine] = useState(start.line);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [charPos, setCharPos] = useState(-1);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [chrome, setChrome] = useState(true);
  const [menu, setMenu] = useState(false);
  const [sceneCard, setSceneCard] = useState<number | null>(null);
  const [ended, setEnded] = useState(false);
  const [toast, setToast] = useState<number | null>(null);
  const [voiceOk, setVoiceOk] = useState(true);
  const [nonce, setNonce] = useState(0);

  const learnerRef = useRef<Learner>(loadLearner(script.lang));
  const sessionRef = useRef({ firstSeen: new Set<string>(), mastered: new Set<string>(), comp: [] as number[], startKnown: new Map<string, number>() });
  const runRef = useRef(0);
  const tappedRef = useRef(new Set<string>());
  const doneYourLine = useRef(new Set<string>());
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cur = script.scenes[scene]?.lines[line];
  const totalLines = script.scenes.reduce((a, s) => a + s.lines.length, 0);
  const playedLines = script.scenes.slice(0, scene).reduce((a, s) => a + s.lines.length, 0) + line;

  useEffect(() => {
    loadVoices().then(() => setVoiceOk(ttsSupported() && hasVoiceFor(lang.bcp47)));
    return () => { stopSpeaking(); setAmbient(false); };
  }, [lang.bcp47]);

  // Ambient rain for wet scenes
  useEffect(() => {
    const s = script.scenes[scene];
    if (!started || !s) return;
    setAmbient(prefs.ambient && playing, isRainy(s.setting) ? 1 : 0.25);
  }, [scene, playing, started, prefs.ambient, script.scenes]);

  /* ---------- Learning bookkeeping ---------- */

  const persist = useCallback((sc: number, ln: number) => {
    const l = learnerRef.current;
    const key = episodeKey(script.seriesId, script.ep);
    const comp = sessionRef.current.comp;
    const prev = l.episodes[key];
    const played = script.scenes.slice(0, sc).reduce((a, s) => a + s.lines.length, 0) + ln;
    l.episodes[key] = {
      key, seriesId: script.seriesId, ep: script.ep, tier: script.tier,
      comprehension: comp.length ? comp.reduce((a, b) => a + b, 0) / comp.length : prev?.comprehension ?? 0,
      progress: played / totalLines,
      scene: sc, line: ln, updated: Date.now(), newWords: sessionRef.current.firstSeen.size,
    };
    saveLearner(l);
    onPosition(sc, ln);
  }, [script, totalLines, onPosition]);

  const lineEntries = useCallback((ln: Line) => tokenize(ln.text).filter((t) => t.word).map((t) => lexMap.get(t.key)).filter(Boolean) as LexEntry[], [lexMap]);

  const recordExposure = useCallback((ln: Line, seconds: number) => {
    const l = learnerRef.current;
    const entries = lineEntries(ln);
    if (entries.length) {
      const score = entries.reduce((a, e) => a + (tappedRef.current.has(e.lemma) ? 0 : wordStrength(l, e, prefs.level) >= 0.45 ? 1 : 0.5), 0);
      sessionRef.current.comp.push(score / entries.length);
    }
    tappedRef.current.clear();
    for (const e of entries) {
      if (!l.words[e.lemma]) sessionRef.current.firstSeen.add(e.lemma);
      const before = wordStrength(l, e, prefs.level);
      if (!sessionRef.current.startKnown.has(e.lemma)) sessionRef.current.startKnown.set(e.lemma, before);
      expose(l, e, prefs.level, `${plainText(ln.text)} (${ln.translation})`);
      const after = currentStrength(l.words[e.lemma]);
      if (before < KNOWN && after >= KNOWN) sessionRef.current.mastered.add(e.lemma);
    }
    addTime(l, seconds);
  }, [lineEntries, prefs.level]);

  /* ---------- Playback engine ---------- */

  const advance = useCallback(() => {
    const sc = script.scenes[scene];
    if (line + 1 < sc.lines.length) {
      setLine(line + 1);
      persist(scene, line + 1);
    } else if (scene + 1 < script.scenes.length) {
      setScene(scene + 1);
      setLine(0);
      persist(scene + 1, 0);
    } else {
      setPlaying(false);
      setEnded(true);
      const l = learnerRef.current;
      const key = episodeKey(script.seriesId, script.ep);
      persist(scene, line);
      l.episodes[key] = { ...l.episodes[key], progress: 1 };
      saveLearner(l);
    }
  }, [scene, line, script, persist]);

  // Scene title cards + culture toasts
  useEffect(() => {
    if (!started || line !== 0) return;
    setSceneCard(scene);
    const t = setTimeout(() => setSceneCard(null), 2300);
    if (script.culture[scene]) {
      setToast(scene);
      const t2 = setTimeout(() => setToast(null), 9000);
      return () => { clearTimeout(t); clearTimeout(t2); };
    }
    return () => clearTimeout(t);
  }, [scene, started, line, script.culture]);

  useEffect(() => {
    if (!playing || overlay || !cur || ended) return;
    const id = `${scene}:${line}`;
    if (cur.yourLine && !doneYourLine.current.has(id)) {
      setPlaying(false);
      setOverlay({ kind: "yourline", line: cur });
      return;
    }
    const run = ++runRef.current;
    const speaker = castMap.get(cur.speaker);
    const text = plainText(cur.text);
    const delay = line === 0 ? 2200 : 350;
    let handle: { cancel: () => void } | null = null;
    const startedAt = Date.now();
    const timer = setTimeout(() => {
      if (run !== runRef.current) return;
      setCharPos(0);
      const h = speak(text, {
        bcp47: lang.bcp47,
        gender: speaker?.voice ?? "f",
        slot: speaker?.slot ?? 0,
        rate: RATE[script.tier],
        pitch: speaker?.id === "coat" ? 0.7 : undefined,
        onBoundary: (i) => run === runRef.current && setCharPos(i),
      });
      handle = h;
      h.done.then(() => {
        if (run !== runRef.current) return;
        setCharPos(text.length + 1);
        recordExposure(cur, (Date.now() - startedAt) / 1000);
        setTimeout(() => run === runRef.current && advance(), 650);
      });
    }, delay);
    return () => {
      clearTimeout(timer);
      handle?.cancel();
    };
  }, [playing, overlay, cur, scene, line, ended, nonce, castMap, lang.bcp47, script.tier, recordExposure, advance]);

  const pause = useCallback(() => { runRef.current++; stopSpeaking(); setPlaying(false); }, []);
  const play = useCallback(() => { setStarted(true); setEnded(false); setPlaying(true); }, []);
  const toggle = useCallback(() => (playing ? pause() : play()), [playing, pause, play]);

  const jump = useCallback((delta: number) => {
    runRef.current++;
    stopSpeaking();
    let sc = scene, ln = line + delta;
    while (ln < 0 && sc > 0) { sc--; ln += script.scenes[sc].lines.length; }
    while (sc < script.scenes.length && ln >= script.scenes[sc].lines.length) { ln -= script.scenes[sc].lines.length; sc++; }
    if (sc >= script.scenes.length) return;
    setScene(sc); setLine(Math.max(0, ln)); setCharPos(-1); setEnded(false);
  }, [scene, line, script.scenes]);

  const replayLine = useCallback(() => { runRef.current++; stopSpeaking(); setCharPos(-1); setOverlay(null); setPlaying(true); setStarted(true); setNonce((x) => x + 1); }, []);

  const openWord = (token: Token, ln: Line) => {
    pause();
    const entry = lexMap.get(token.key) ?? null;
    if (entry) {
      tappedRef.current.add(entry.lemma);
      tapped(learnerRef.current, entry, prefs.level, `${plainText(ln.text)} (${ln.translation})`);
      saveLearner(learnerRef.current);
    }
    setOverlay({ kind: "word", entry, token, line: ln });
  };

  const closeOverlay = (resume = true) => {
    setOverlay(null);
    if (resume && started && !ended) setPlaying(true);
  };

  // Chrome auto-hide
  const poke = useCallback(() => {
    setChrome(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setChrome(false), 3200);
  }, []);
  useEffect(() => { if (!playing) setChrome(true); else poke(); }, [playing, poke]);

  // Keyboard / TV remote
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      poke();
      if (e.key === " " || e.key === "k" || e.key === "MediaPlayPause") { e.preventDefault(); if (!overlay) toggle(); }
      else if (e.key === "ArrowRight" && !overlay) jump(1);
      else if (e.key === "ArrowLeft" && !overlay) jump(-1);
      else if (e.key === "r") replayLine();
      else if (e.key === "c") onPrefs({ subtitleMode: MODES[(MODES.findIndex((m) => m.id === prefs.subtitleMode) + 1) % MODES.length].id });
      else if (e.key === "Escape") { if (overlay) closeOverlay(); else setMenu(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const speakerInfo = cur ? castMap.get(cur.speaker) : undefined;
  const presentIds = useMemo(() => {
    const ids = Array.from(new Set(script.scenes[scene]?.lines.map((l) => l.speaker) ?? []));
    return ids.slice(0, 3);
  }, [scene, script.scenes]);

  const fullscreen = () => {
    const el = document.documentElement;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => {});
  };

  return (
    <div className="player letterbox" onMouseMove={poke} onTouchStart={poke} dir="ltr">
      <div className="stage">
        <div className="stage-art"><SceneArt setting={script.scenes[scene].setting} accent={speakerInfo?.color} /></div>
        <div className="cast-stage">
          {presentIds.map((id) => {
            const c = castMap.get(id);
            if (!c) return null;
            return (
              <div key={id} className={`actor ${cur?.speaker === id && started ? "speaking" : ""}`}>
                <Actor color={c.color} voice={c.voice} />
                <div className="actor-name">{c.name}</div>
              </div>
            );
          })}
        </div>
        <div className="vignette" />
      </div>

      {sceneCard !== null && (
        <div className="scene-card" key={`sc-${sceneCard}`}>
          <div>
            <p>Scene {sceneCard + 1} · {script.city}</p>
            <h2 className="display">{script.scenes[sceneCard].title}</h2>
          </div>
        </div>
      )}

      {/* Subtitles */}
      {started && cur && prefs.subtitleMode !== "off" && (
        <Subtitle
          line={cur}
          mode={prefs.subtitleMode}
          charPos={charPos}
          speakerName={speakerInfo?.name ?? ""}
          speakerColor={speakerInfo?.color ?? "#fff"}
          lexMap={lexMap}
          learner={learnerRef.current}
          level={prefs.level}
          rtl={!!lang.rtl}
          bcp47={lang.bcp47}
          onWord={(t) => openWord(t, cur)}
          onLine={() => { pause(); setOverlay({ kind: "line", line: cur }); }}
        />
      )}

      {toast !== null && script.culture[toast] && !overlay && (
        <button className="culture-toast" onClick={() => { pause(); setOverlay({ kind: "culture", ...script.culture[toast] }); setToast(null); }}>
          <Sparkle width={16} height={16} style={{ color: "var(--aurora-1)" }} />
          <span>Culture Lens: <b>{script.culture[toast].title}</b></span>
        </button>
      )}

      {/* Chrome */}
      <div className={`chrome ${chrome || !playing ? "" : "hidden"}`}>
        <div className="chrome-top">
          <Link href={`/series/${script.seriesId}`} className="icon-btn" aria-label="Back to series"><Back /></Link>
          <div className="chrome-title">
            {seriesTitle} · E{script.ep} “{script.title}”
            <small>{lang.native} · {TIER_NAMES[script.tier]} dialogue · {script.source === "studio" ? "Studio cut" : "Written for you by the Lingora writers' room"}</small>
          </div>
        </div>

        {!playing && !overlay && !ended && (
          <div className="center-play">
            <div style={{ textAlign: "center" }}>
              <button className="icon-btn big" onClick={play} aria-label={started ? "Resume" : "Play"} autoFocus><Play /></button>
              {!started && (
                <p className="muted" style={{ marginTop: 14, fontSize: 14, maxWidth: 340 }}>
                  Tap any word in the subtitles to pause and learn it.
                  {!voiceOk && <><br /><span style={{ color: "#ffcf8a" }}>No {lang.name} voice was found on this device, so lines play as timed subtitles. Install a {lang.name} voice in your system settings to hear them.</span></>}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="chrome-bottom">
          <div className="timeline" aria-label="Episode progress">
            {script.scenes.map((s, i) => (
              <i key={i}><b style={{ width: `${i < scene ? 100 : i === scene ? (line / s.lines.length) * 100 : 0}%` }} /></i>
            ))}
          </div>
          <div className="controls">
            <button className="icon-btn" onClick={() => jump(-1)} aria-label="Previous line"><Prev /></button>
            <button className="icon-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause /> : <Play />}</button>
            <button className="icon-btn" onClick={() => jump(1)} aria-label="Next line"><Next /></button>
            <button className="icon-btn" onClick={replayLine} aria-label="Replay line"><Replay /></button>
            <span className="dim" style={{ fontSize: 13 }}>{playedLines + 1}/{totalLines}</span>
            <span className="spacer" />
            <button className="icon-btn" onClick={() => onPrefs({ subtitleMode: MODES[(MODES.findIndex((m) => m.id === prefs.subtitleMode) + 1) % MODES.length].id })} aria-label="Subtitle mode" title={`Subtitles: ${prefs.subtitleMode}`}><Subs /></button>
            <button className="icon-btn" onClick={() => setMenu((m) => !m)} aria-label="Settings"><Settings /></button>
            <button className="icon-btn" onClick={fullscreen} aria-label="Fullscreen"><Fullscreen /></button>
          </div>
        </div>
      </div>

      {menu && (
        <div className="menu" onMouseMove={(e) => e.stopPropagation()}>
          <div className="menu-row">
            <h4>Subtitles</h4>
            <div className="segmented">{MODES.map((m) => <button key={m.id} className={prefs.subtitleMode === m.id ? "on" : ""} onClick={() => onPrefs({ subtitleMode: m.id })}>{m.label}</button>)}</div>
          </div>
          <div className="menu-row">
            <h4>Dialogue difficulty</h4>
            <div className="segmented">{([1, 2, 3, 4] as Tier[]).map((t) => <button key={t} className={prefs.level === t ? "on" : ""} onClick={() => { pause(); onPrefs({ level: t }); }}>{TIER_NAMES[t]}</button>)}</div>
          </div>
          <div className="menu-row">
            <h4>Watch this episode in…</h4>
            <div className="segmented">
              {Array.from(new Set([script.lang, ...STUDIO_LANGS, "de", "ko"])).map((code) => {
                const l = LANGUAGES.find((x) => x.code === code) ?? getLanguage(code);
                return <button key={code} className={prefs.target === code ? "on" : ""} onClick={() => { pause(); onPrefs({ target: code }); }}>{l.native}</button>;
              })}
            </div>
          </div>
          <div className="menu-row" style={{ marginBottom: 0 }}>
            <h4>Ambience</h4>
            <div className="segmented"><button className={prefs.ambient ? "on" : ""} onClick={() => onPrefs({ ambient: true })}>Rain on</button><button className={!prefs.ambient ? "on" : ""} onClick={() => onPrefs({ ambient: false })}>Off</button></div>
          </div>
        </div>
      )}

      {overlay && <div className="glass-backdrop" onClick={() => closeOverlay()} />}
      {overlay?.kind === "word" && (
        <WordCard
          entry={overlay.entry}
          token={overlay.token}
          line={overlay.line}
          learner={learnerRef.current}
          level={prefs.level}
          bcp47={lang.bcp47}
          onClose={() => closeOverlay()}
          onReplay={replayLine}
        />
      )}
      {overlay?.kind === "line" && <LineCard line={overlay.line} bcp47={lang.bcp47} lexMap={lexMap} onClose={() => closeOverlay()} onReplay={replayLine} />}
      {overlay?.kind === "culture" && (
        <div className="glass" role="dialog" aria-label="Culture Lens">
          <div className="grab" />
          <h5 style={{ margin: 0, fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--aurora-1)" }}>✦ Culture Lens</h5>
          <h3 style={{ fontSize: 24, margin: "8px 0" }}>{overlay.title}</h3>
          <p style={{ lineHeight: 1.6, color: "#dcdbe6" }}>{overlay.body}</p>
          <button className="btn btn-primary" onClick={() => closeOverlay()}>Back to the story</button>
        </div>
      )}
      {overlay?.kind === "yourline" && (
        <YourLine
          line={overlay.line}
          prompter={script.cast.find((c) => c.id !== overlay.line.speaker && c.id !== "coat")?.name ?? ""}
          bcp47={lang.bcp47}
          lexMap={lexMap}
          onDone={(success) => {
            doneYourLine.current.add(`${scene}:${line}`);
            if (success) { learnerRef.current.spoken += 1; for (const e of lineEntries(overlay.line)) expose(learnerRef.current, e, prefs.level, plainText(overlay.line.text)); saveLearner(learnerRef.current); }
            closeOverlay();
          }}
        />
      )}

      {ended && (
        <EndCard
          script={script}
          session={sessionRef.current}
          learner={learnerRef.current}
          totalEpisodes={totalEpisodes}
          onReplay={() => { setScene(0); setLine(0); setEnded(false); setStarted(false); }}
        />
      )}
    </div>
  );
}

/* ---------------- Subtitle line ---------------- */

function Subtitle({ line, mode, charPos, speakerName, speakerColor, lexMap, learner, level, rtl, bcp47, onWord, onLine }: {
  line: Line; mode: SubtitleMode; charPos: number; speakerName: string; speakerColor: string; lexMap: Map<string, LexEntry>; learner: Learner; level: Tier; rtl: boolean; bcp47: string; onWord: (t: Token) => void; onLine: () => void;
}) {
  const tokens = tokenize(line.text);
  let offset = 0;
  const entries = tokens.filter((t) => t.word).map((t) => lexMap.get(t.key));
  const strengths = entries.map((e) => (e ? wordStrength(learner, e, level) : 1));
  const comp = strengths.length ? strengths.filter((s) => s >= KNOWN).length / strengths.length : 1;
  const showTrans = mode === "dual" || (mode === "progressive" && comp < 0.75);
  let wi = 0;
  return (
    <div className="subs">
      <div className="sub-speaker" style={{ color: speakerColor }}>{speakerName}</div>
      <div className={`sub-line ${mode === "progressive" && strengths.some((x) => x < 0.45) ? "glossed" : ""}`} lang={bcp47} dir={rtl ? "rtl" : "ltr"}>
        {tokens.map((t, i) => {
          const start = offset;
          offset += t.text.length + (t.space ? 1 : 0);
          if (!t.word) return <span key={i} className={charPos >= start || charPos < 0 ? "tok spoken" : "tok pending"} style={{ cursor: "default" }}>{t.text}{t.space && <span className="space" />}</span>;
          const e = lexMap.get(t.key);
          const s = strengths[wi++];
          const unknown = s < 0.45;
          const spoken = charPos < 0 || charPos >= start;
          return (
            <span key={i}>
              <button type="button" className={`tok ${spoken ? "spoken" : "pending"} ${unknown && mode !== "dual" ? "unknown" : ""}`} onClick={(ev) => { ev.stopPropagation(); onWord(t); }} aria-label={`${t.text}${e ? `: ${e.gloss}` : ""}`}>
                {mode === "progressive" && unknown && e && <span className="ruby">{shortGloss(e.gloss)}</span>}
                {t.text}
              </button>
              {t.space && <span className="space" />}
            </span>
          );
        })}
      </div>
      {showTrans && (
        <button type="button" className="sub-trans" onClick={onLine} style={{ display: "block", margin: "6px auto 0" }}>
          {line.translation}{line.note && <Sparkle width={13} height={13} style={{ marginLeft: 8, color: "var(--aurora-1)", verticalAlign: "-1px" }} />}
        </button>
      )}
      {!showTrans && line.note && (
        <button type="button" className="sub-trans" onClick={onLine} style={{ display: "block", margin: "6px auto 0", fontSize: 13 }}>
          <Sparkle width={13} height={13} style={{ color: "var(--aurora-1)", verticalAlign: "-1px" }} /> line breakdown
        </button>
      )}
    </div>
  );
}

function shortGloss(g: string) {
  const s = g.split(/[(/;]/)[0].trim();
  return s.length > 18 ? s.slice(0, 17) + "…" : s;
}

/* ---------------- Word card ---------------- */

function WordCard({ entry, token, line, learner, level, bcp47, onClose, onReplay }: {
  entry: LexEntry | null; token: Token; line: Line; learner: Learner; level: Tier; bcp47: string; onClose: () => void; onReplay: () => void;
}) {
  const [saved, setSaved] = useState(!!(entry && learner.words[entry.lemma]?.saved));
  const w = entry ? learner.words[entry.lemma] : undefined;
  const strength = entry ? wordStrength(learner, entry, level) : 0;
  const earlier = w?.example && !w.example.startsWith(plainText(line.text)) ? w.example : null;
  const bandLabel = entry ? ["", "Core word", "Common", "Intermediate", "Advanced / slang"][entry.band] : "";
  return (
    <div className="glass" role="dialog" aria-label={`Word: ${token.text}`}>
      <div className="grab" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div>
          <p className="word-big" lang={bcp47}>{token.text}</p>
          {entry && entry.lemma.toLowerCase() !== token.key && <div className="word-lemma" lang={bcp47}>from <b>{entry.lemma}</b></div>}
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><Close /></button>
      </div>
      <p className="word-gloss">{entry ? entry.gloss : "No dictionary entry for this word yet."}</p>
      {entry && (
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <span className="chip">{bandLabel}</span>
          <div className="meter" style={{ flex: 1 }}><i style={{ width: `${Math.round(strength * 100)}%` }} /></div>
          <span className="dim" style={{ fontSize: 12 }}>memory {Math.round(strength * 100)}%</span>
        </div>
      )}
      <div className="glass-actions">
        <button className="btn btn-glass btn-sm" onClick={() => speak(token.text, { bcp47, gender: "f", rate: 0.7 })}><Speaker width={16} height={16} /> Hear it slowly</button>
        {entry && (
          <button className="btn btn-glass btn-sm" onClick={() => { setSaved(toggleSaved(learner, entry, level, plainText(line.text))); saveLearner(learner); }}>
            <Bookmark width={16} height={16} filled={saved} /> {saved ? "Saved" : "Save to deck"}
          </button>
        )}
        <button className="btn btn-glass btn-sm" onClick={onReplay}><Replay width={16} height={16} /> Replay line</button>
      </div>
      <SayIt target={token.text} bcp47={bcp47} />
      <div className="glass-section">
        <h5>In this scene</h5>
        <p style={{ margin: 0, fontSize: 17 }} lang={bcp47}>{plainText(line.text)}</p>
        <p className="muted" style={{ margin: "4px 0 0" }}>{line.translation}</p>
        {line.note && <div className="note-box" style={{ marginTop: 10 }}>{line.note}</div>}
      </div>
      {earlier && (
        <div className="glass-section">
          <h5>You met it before</h5>
          <p style={{ margin: 0 }} className="muted">{earlier}</p>
        </div>
      )}
    </div>
  );
}

function LineCard({ line, bcp47, lexMap, onClose, onReplay }: { line: Line; bcp47: string; lexMap: Map<string, LexEntry>; onClose: () => void; onReplay: () => void }) {
  const words = tokenize(line.text).filter((t) => t.word);
  return (
    <div className="glass" role="dialog" aria-label="Line breakdown">
      <div className="grab" />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <h5 style={{ margin: 0, fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--muted)" }}>Line breakdown</h5>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><Close /></button>
      </div>
      <p style={{ fontSize: 24, fontWeight: 700, margin: "6px 0" }} lang={bcp47}>{plainText(line.text)}</p>
      <p className="muted" style={{ marginTop: 0 }}>{line.translation}</p>
      {line.note && <div className="note-box">{line.note}</div>}
      <div className="glass-section">
        <h5>Word by word</h5>
        <div className="word-chips">
          {words.map((t, i) => {
            const e = lexMap.get(t.key);
            return <span key={i} className="word-chip"><span lang={bcp47}>{t.text}</span><small>{e ? shortGloss(e.gloss) : "—"}</small></span>;
          })}
        </div>
      </div>
      <div className="glass-actions">
        <button className="btn btn-glass btn-sm" onClick={() => speak(plainText(line.text), { bcp47, gender: "f", rate: 0.7 })}><Speaker width={16} height={16} /> Slow</button>
        <button className="btn btn-glass btn-sm" onClick={onReplay}><Replay width={16} height={16} /> Replay in scene</button>
      </div>
      <SayIt target={plainText(line.text)} bcp47={bcp47} />
    </div>
  );
}

/* ---------------- Pronunciation practice ---------------- */

function SayIt({ target, bcp47, onResult }: { target: string; bcp47: string; onResult?: (score: number) => void }) {
  const [state, setState] = useState<"idle" | "listening" | "done" | "error">("idle");
  const [res, setRes] = useState<{ transcript: string; score: number } | null>(null);
  const [err, setErr] = useState("");
  const supported = typeof window !== "undefined" && sttSupported();
  if (!supported) {
    return (
      <div className="glass-section" style={{ marginTop: 12 }}>
        <h5>Say it</h5>
        <p className="muted" style={{ margin: 0, fontSize: 14 }}>Pronunciation scoring needs a browser with speech recognition (Chrome, Edge or Safari). You can still repeat it out loud. It still helps!</p>
      </div>
    );
  }
  const go = () => {
    setState("listening");
    setErr("");
    try {
      const l = listen(bcp47, target);
      l.result.then((r) => { setRes(r); setState("done"); onResult?.(r.score); }).catch((e: Error) => { setErr(e.message === "not-allowed" ? "Microphone access was blocked." : `Couldn't hear you (${e.message}).`); setState("error"); });
    } catch {
      setErr("Speech recognition couldn't start.");
      setState("error");
    }
  };
  return (
    <div className="glass-section" style={{ marginTop: 12 }}>
      <h5>Say it</h5>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <button className={`icon-btn big ${state === "listening" ? "mic-pulse" : ""}`} style={{ background: "var(--aurora)", color: "#05050a" }} onClick={go} disabled={state === "listening"} aria-label="Record pronunciation"><Mic /></button>
        <div style={{ flex: 1 }}>
          {state === "idle" && <span className="muted">Tap the mic and say it out loud.</span>}
          {state === "listening" && <span>Listening…</span>}
          {state === "error" && <span style={{ color: "var(--danger)" }}>{err}</span>}
          {state === "done" && res && (
            <div>
              <span className="score" style={{ color: res.score >= 75 ? "var(--good)" : res.score >= 45 ? "#ffcf8a" : "var(--danger)" }}>{res.score}</span>
              <span className="muted"> / 100 · {res.score >= 75 ? "Natural!" : res.score >= 45 ? "Close, try once more" : "Let's try that again"}</span>
              <div className="dim" style={{ fontSize: 13 }}>Heard: “{res.transcript || "…"}”</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function YourLine({ line, prompter, bcp47, lexMap, onDone }: { line: Line; prompter: string; bcp47: string; lexMap: Map<string, LexEntry>; onDone: (success: boolean) => void }) {
  const [score, setScore] = useState<number | null>(null);
  const text = plainText(line.text);
  return (
    <div className="glass" role="dialog" aria-label="Your Line">
      <div className="grab" />
      <h5 style={{ margin: 0, fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--aurora-1)" }}>✦ Your Line</h5>
      <p className="muted" style={{ margin: "8px 0 4px" }}>{prompter ? `${prompter} looks at you, waiting.` : "It's your turn."} What do you say?</p>
      <p style={{ fontSize: 28, fontWeight: 750, margin: "10px 0 4px" }} lang={bcp47}>{text}</p>
      <p className="muted" style={{ marginTop: 0 }}>{line.translation}</p>
      <div className="word-chips" style={{ marginBottom: 6 }}>
        {tokenize(line.text).filter((t) => t.word).map((t, i) => <span key={i} className="word-chip"><span lang={bcp47}>{t.text}</span><small>{lexMap.get(t.key) ? shortGloss(lexMap.get(t.key)!.gloss) : ""}</small></span>)}
      </div>
      {line.note && <div className="note-box">{line.note}</div>}
      <SayIt target={text} bcp47={bcp47} onResult={setScore} />
      <div className="glass-actions" style={{ marginTop: 6 }}>
        <button className="btn btn-glass btn-sm" onClick={() => speak(text, { bcp47, gender: "f", rate: 0.75 })}><Speaker width={16} height={16} /> Hear it first</button>
        {!sttSupported() && <button className="btn btn-aurora btn-sm" onClick={() => onDone(true)}>I said it ✓</button>}
        <span style={{ flex: 1 }} />
        <button className="btn btn-glass btn-sm" onClick={() => onDone(false)}>Skip</button>
        <button className="btn btn-primary btn-sm" onClick={() => onDone((score ?? 0) >= 45)} disabled={sttSupported() && score === null}>Continue the scene</button>
      </div>
    </div>
  );
}

/* ---------------- End card ---------------- */

function EndCard({ script, session, learner, totalEpisodes, onReplay }: {
  script: EpisodeScript; session: { firstSeen: Set<string>; mastered: Set<string>; comp: number[] }; learner: Learner; totalEpisodes: number; onReplay: () => void;
}) {
  const comp = session.comp.length ? session.comp.reduce((a, b) => a + b, 0) / session.comp.length : 0;
  const newWords = Array.from(session.firstSeen).map((l) => learner.words[l]).filter((w) => w && !/\((sur)?name\)/i.test(w.gloss)).slice(0, 14);
  const hasNext = script.ep < totalEpisodes;
  return (
    <div className="endcard">
      <div className="endcard-inner">
        <p className="original-badge"><b /> End of episode {script.ep}</p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, flexWrap: "wrap", margin: "10px 0 6px" }}>
          <div className="big-pct aurora-text">{Math.round(comp * 100)}%</div>
          <p style={{ margin: "0 0 14px", fontSize: 18 }}>of this episode understood<br /><span className="muted">{session.firstSeen.size} new words met · {session.mastered.size} now known</span></p>
        </div>
        {newWords.length > 0 && (
          <div className="glass-section">
            <h5>Words you met tonight</h5>
            <div className="word-chips">{newWords.map((w) => <span key={w.lemma} className="word-chip">{w.lemma}<small>{shortGloss(w.gloss)}</small></span>)}</div>
          </div>
        )}
        {script.culture[0] && (
          <div className="glass-section">
            <h5>✦ Culture highlight</h5>
            <b>{script.culture[0].title}</b>
            <p className="muted" style={{ margin: "4px 0 0" }}>{script.culture[0].body}</p>
          </div>
        )}
        <div className="glass-actions" style={{ marginTop: 18 }}>
          {hasNext && <Link href={`/watch/${script.seriesId}/${script.ep + 1}`} className="btn btn-primary"><Play width={18} height={18} /> Next episode</Link>}
          <Link href="/review" className="btn btn-aurora">Scene Replay · 3 min</Link>
          <button className="btn btn-glass" onClick={onReplay}><Replay width={18} height={18} /> Watch again</button>
          <Link href={`/series/${script.seriesId}`} className="btn btn-glass">Episodes</Link>
        </div>
      </div>
    </div>
  );
}
