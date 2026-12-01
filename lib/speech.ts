"use client";

/* ---------- Text-to-speech (Web Speech API) ---------- */

let voicesCache: SpeechSynthesisVoice[] = [];

export function ttsSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!ttsSupported()) return Promise.resolve([]);
  const v = speechSynthesis.getVoices();
  if (v.length) {
    voicesCache = v;
    return Promise.resolve(v);
  }
  return new Promise((resolve) => {
    const done = () => {
      voicesCache = speechSynthesis.getVoices();
      resolve(voicesCache);
    };
    speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1200);
  });
}

const FEMALE = /female|woman|samantha|monica|paulina|amelie|audrey|marie|kyoko|o-ren|sayaka|haruka|nanami|elvira|helena|laura|lucia|sabina|alice|anna|ioana|yuna|tingting|meijia|zira|susan|hazel|google .*(español|français|日本)/i;
const MALE = /male|man|jorge|diego|juan|pablo|thomas|daniel|nicolas|henri|otoya|hattori|ichiro|keita|alvaro|raul|david|mark|george|luca|xander|rishi/i;

export function hasVoiceFor(bcp47: string): boolean {
  const lang = bcp47.toLowerCase().split("-")[0];
  return voicesCache.some((v) => v.lang.toLowerCase().replace("_", "-").startsWith(lang));
}

/** Pick a voice for a language and character gender; `slot` spreads characters across available voices. */
export function pickVoice(bcp47: string, gender: "f" | "m", slot = 0): SpeechSynthesisVoice | null {
  const full = bcp47.toLowerCase();
  const lang = full.split("-")[0];
  const norm = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace("_", "-");
  let pool = voicesCache.filter((v) => norm(v) === full);
  if (!pool.length) pool = voicesCache.filter((v) => norm(v).startsWith(lang));
  if (!pool.length) return null;
  const byGender = pool.filter((v) => (gender === "f" ? FEMALE.test(v.name) && !/\bmale\b/i.test(v.name) : MALE.test(v.name)));
  const list = byGender.length ? byGender : pool;
  return list[slot % list.length];
}

export interface SpeakOptions {
  bcp47: string;
  gender: "f" | "m";
  slot?: number;
  rate?: number;
  pitch?: number;
  onBoundary?: (charIndex: number) => void;
}

/** Speak text; resolves when finished (or immediately-ish if cancelled). Falls back to a timed pause without TTS. */
export function speak(text: string, o: SpeakOptions): { done: Promise<void>; cancel: () => void } {
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const fallbackMs = Math.max(1400, text.length * 75 / (o.rate ?? 1));
  if (!ttsSupported() || !hasVoiceFor(o.bcp47)) {
    const done = new Promise<void>((resolve) => {
      const start = Date.now();
      const tick = () => {
        if (cancelled) return resolve();
        const p = (Date.now() - start) / fallbackMs;
        o.onBoundary?.(Math.floor(p * text.length));
        if (p >= 1) return resolve();
        timer = setTimeout(tick, 120);
      };
      tick();
    });
    return { done, cancel: () => { cancelled = true; if (timer) clearTimeout(timer); } };
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = o.bcp47;
  const voice = pickVoice(o.bcp47, o.gender, o.slot ?? 0);
  if (voice) u.voice = voice;
  u.rate = o.rate ?? 1;
  u.pitch = o.pitch ?? (o.gender === "f" ? 1.08 : 0.88);
  const done = new Promise<void>((resolve) => {
    u.onend = () => resolve();
    u.onerror = () => resolve();
    u.onboundary = (e) => o.onBoundary?.(e.charIndex);
    // Safety net: some engines never fire onend.
    timer = setTimeout(resolve, fallbackMs * 2.5 + 2000);
  });
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return {
    done: done.finally(() => timer && clearTimeout(timer)),
    cancel: () => {
      cancelled = true;
      speechSynthesis.cancel();
    },
  };
}

export function stopSpeaking() {
  if (ttsSupported()) speechSynthesis.cancel();
}

/* ---------- Speech recognition (pronunciation practice) ---------- */

type Recognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export function sttSupported(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export interface ListenResult {
  transcript: string;
  score: number; // 0..100
}

export function listen(bcp47: string, target: string): { result: Promise<ListenResult>; stop: () => void } {
  const w = window as unknown as Record<string, new () => Recognition>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  const rec = new Ctor();
  rec.lang = bcp47;
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  const result = new Promise<ListenResult>((resolve, reject) => {
    let got = false;
    rec.onresult = (e) => {
      got = true;
      const alts = Array.from(e.results[0] as ArrayLike<{ transcript: string; confidence: number }>);
      let best = { transcript: alts[0]?.transcript ?? "", score: 0 };
      for (const a of alts) {
        const s = similarity(a.transcript, target);
        if (s > best.score) best = { transcript: a.transcript, score: s };
      }
      resolve(best);
    };
    rec.onerror = (e) => reject(new Error(e.error));
    rec.onend = () => {
      if (!got) resolve({ transcript: "", score: 0 });
    };
  });
  rec.start();
  return { result, stop: () => rec.stop() };
}

function normalize(s: string): string {
  return s
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

/** Character-level similarity (0..100), forgiving of punctuation, case and accents. */
export function similarity(a: string, b: string): number {
  const x = normalize(a);
  const y = normalize(b.replace(/\|/g, ""));
  if (!x.length || !y.length) return 0;
  const dp = Array.from({ length: x.length + 1 }, (_, i) => [i, ...new Array(y.length).fill(0)]);
  for (let j = 1; j <= y.length; j++) dp[0][j] = j;
  for (let i = 1; i <= x.length; i++)
    for (let j = 1; j <= y.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
  const dist = dp[x.length][y.length];
  return Math.max(0, Math.round((1 - dist / Math.max(x.length, y.length)) * 100));
}

/* ---------- Ambient rain (Web Audio, generated noise) ---------- */

let ambientCtx: AudioContext | null = null;
let ambientGain: GainNode | null = null;

export function setAmbient(on: boolean, intensity = 0.5) {
  if (typeof window === "undefined") return;
  if (!on) {
    if (ambientGain && ambientCtx) ambientGain.gain.setTargetAtTime(0, ambientCtx.currentTime, 0.4);
    return;
  }
  if (!ambientCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ambientCtx = new Ctx();
    const len = ambientCtx.sampleRate * 3;
    const buf = ambientCtx.createBuffer(1, len, ambientCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ambientCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ambientCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1400;
    const hp = ambientCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 300;
    ambientGain = ambientCtx.createGain();
    ambientGain.gain.value = 0;
    src.connect(hp).connect(lp).connect(ambientGain).connect(ambientCtx.destination);
    src.start();
  }
  void ambientCtx.resume();
  ambientGain!.gain.setTargetAtTime(0.05 * intensity, ambientCtx.currentTime, 0.6);
}
