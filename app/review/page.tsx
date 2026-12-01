"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { getLanguage } from "@/lib/languages";
import { currentStrength, dueWords, loadLearner, reinforce, saveLearner, type Learner, type WordState } from "@/lib/learner";
import { loadVoices, speak } from "@/lib/speech";
import { Speaker } from "@/components/Icons";

interface Q { word: WordState; kind: "meaning" | "listen"; options: string[]; answer: string }

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

function short(g: string) { return g.split(/[(;]/)[0].trim(); }

export default function ReviewPage() {
  const [prefs] = usePrefs();
  const [learner, setLearner] = useState<Learner | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => { if (prefs) { setLearner(loadLearner(prefs.target)); void loadVoices(); } }, [prefs, round]);

  const lang = prefs ? getLanguage(prefs.target) : null;
  const questions = useMemo<Q[]>(() => {
    if (!learner) return [];
    const all = Object.values(learner.words).filter((w) => !/\(name\)|\(surname\)/i.test(w.gloss));
    const due = dueWords(learner, 8).filter((w) => all.includes(w));
    return due.map((w, k) => {
      const distractors = shuffle(all.filter((x) => x.lemma !== w.lemma && short(x.gloss) !== short(w.gloss))).slice(0, 3).map((x) => short(x.gloss));
      return { word: w, kind: k % 3 === 2 ? "listen" : "meaning", options: shuffle([short(w.gloss), ...distractors]), answer: short(w.gloss) };
    });
  }, [learner]);

  const q = questions[i];
  useEffect(() => {
    if (q && q.kind === "listen" && lang) speak(q.word.lemma, { bcp47: lang.bcp47, gender: "f", rate: 0.8 });
  }, [q, lang]);

  if (!prefs || !learner || !lang) return <main className="page" />;

  if (!questions.length) {
    return (
      <main className="page container">
        <h1 className="display" style={{ fontSize: 56, margin: "10px 0" }}>Scene Replay</h1>
        <p className="muted" style={{ maxWidth: 560 }}>Scene Replay is a three-minute trivia game built from the words in the episodes you&apos;ve watched. Nothing&apos;s due yet. Watch an episode and come back.</p>
        <Link href="/watch/the-last-train/1" className="btn btn-primary">Watch The Last Train</Link>
      </main>
    );
  }

  const done = i >= questions.length;
  const choose = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    const ok = opt === q.answer;
    if (ok) setRight((r) => r + 1);
    reinforce(learner, q.word.lemma, ok);
    saveLearner(learner);
    speak(q.word.lemma, { bcp47: lang.bcp47, gender: "f", rate: 0.85 });
  };

  return (
    <main className="page container">
      <div className="quiz">
        <p className="original-badge"><b /> Scene Replay · {lang.native}</p>
        {!done ? (
          <>
            <div className="progress-bar" style={{ margin: "14px 0 26px" }}><i style={{ width: `${(i / questions.length) * 100}%` }} /></div>
            {q.kind === "meaning" ? (
              <>
                <p className="muted" style={{ margin: 0 }}>What does this mean?</p>
                <h1 style={{ fontSize: 52, margin: "6px 0 4px" }} lang={lang.bcp47}>{q.word.lemma}</h1>
              </>
            ) : (
              <>
                <p className="muted" style={{ margin: 0 }}>Listen. What did you hear?</p>
                <button className="icon-btn big" style={{ margin: "14px 0", background: "var(--aurora)", color: "#05050a" }} onClick={() => speak(q.word.lemma, { bcp47: lang.bcp47, gender: "f", rate: 0.8 })} aria-label="Play word"><Speaker /></button>
              </>
            )}
            {q.word.example && <p className="dim" style={{ fontSize: 14, marginTop: 0 }}>From the scene: {picked || q.kind === "meaning" ? q.word.example.split(" (")[0] : "…"}</p>}
            <div style={{ marginTop: 18 }}>
              {q.options.map((o) => (
                <button key={o} className={`option ${picked ? (o === q.answer ? "right" : o === picked ? "wrong" : "") : ""}`} onClick={() => choose(o)}>{o}</button>
              ))}
            </div>
            {picked && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, gap: 12 }}>
                <span className="muted">{picked === q.answer ? "Nice. That one's sticking." : <>It&apos;s <b lang={lang.bcp47}>{q.word.lemma}</b>: {q.word.gloss}</>}</span>
                <button className="btn btn-primary" onClick={() => { setPicked(null); setI(i + 1); }}>Next</button>
              </div>
            )}
          </>
        ) : (
          <div style={{ marginTop: 20 }}>
            <div className="big-pct aurora-text">{right}/{questions.length}</div>
            <p style={{ fontSize: 18 }}>Scene Replay complete. These words will come back in future episodes right when you&apos;re about to forget them.</p>
            <div className="word-chips" style={{ margin: "16px 0" }}>
              {questions.map((x) => <span key={x.word.lemma} className="word-chip">{x.word.lemma}<small>{Math.round(currentStrength(learner.words[x.word.lemma]) * 100)}%</small></span>)}
            </div>
            <div className="glass-actions">
              <button className="btn btn-aurora" onClick={() => { setI(0); setRight(0); setPicked(null); setRound((s) => s + 1); }}>Another round</button>
              <Link href="/" className="btn btn-glass">Back to the shows</Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
