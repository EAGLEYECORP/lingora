"use client";
import type { LexEntry, Tier } from "./types";
import { safeGet, safeSet } from "./prefs";

/**
 * Per-language learner model. Every lemma carries a memory strength in [0,1]
 * updated from exposure, taps, speaking attempts and review answers, with a
 * simple exponential forgetting curve between sessions.
 */
export interface WordState {
  lemma: string;
  gloss: string;
  band: number;
  strength: number;
  seen: number;
  taps: number;
  last: number; // ms epoch
  firstSeen: number;
  example?: string; // a line where it appeared
  saved?: boolean;
}

export interface EpisodeRecord {
  key: string;
  seriesId: string;
  ep: number;
  tier: Tier;
  comprehension: number; // 0..1
  progress: number; // 0..1 (lines played / total)
  scene: number;
  line: number;
  updated: number;
  newWords: number;
}

export interface Learner {
  lang: string;
  words: Record<string, WordState>;
  episodes: Record<string, EpisodeRecord>;
  seconds: number;
  spoken: number; // successful "Say it" / Your Line attempts
  week: Record<string, number>; // ISO date -> seconds watched
}

const key = (lang: string) => `lingora:learner:${lang}`;
const DAY = 86_400_000;

export function loadLearner(lang: string): Learner {
  return safeGet<Learner>(key(lang), { lang, words: {}, episodes: {}, seconds: 0, spoken: 0, week: {} });
}

export function saveLearner(l: Learner) {
  safeSet(key(l.lang), l);
}

/** Strength after forgetting: halves every `halfLife` days, where half-life grows with strength. */
export function currentStrength(w: WordState, now = Date.now()): number {
  const days = (now - w.last) / DAY;
  const halfLife = 1 + w.strength * 14 + Math.min(w.seen, 20) * 0.5;
  return w.strength * Math.pow(0.5, days / halfLife);
}

/** Prior knowledge from placement level: words in lower bands are probably known already. */
export function priorStrength(band: number, level: Tier): number {
  if (band < level) return 0.75;
  if (band === level) return 0.35;
  return 0.05;
}

export function wordStrength(l: Learner, e: LexEntry, level: Tier): number {
  const w = l.words[e.lemma];
  return w ? currentStrength(w) : priorStrength(e.band, level);
}

export const KNOWN = 0.6;

function ensure(l: Learner, e: LexEntry, level: Tier, example?: string): WordState {
  let w = l.words[e.lemma];
  if (!w) {
    w = {
      lemma: e.lemma,
      gloss: e.gloss,
      band: e.band,
      strength: priorStrength(e.band, level),
      seen: 0,
      taps: 0,
      last: Date.now(),
      firstSeen: Date.now(),
      example,
    };
    l.words[e.lemma] = w;
  }
  return w;
}

/** Passive exposure: the word was heard and read in context without needing help. */
export function expose(l: Learner, e: LexEntry, level: Tier, example: string) {
  const w = ensure(l, e, level, example);
  const s = currentStrength(w);
  w.strength = s + (1 - s) * 0.12;
  w.seen += 1;
  w.last = Date.now();
  if (!w.example) w.example = example;
}

/** The learner tapped the word: they needed help, so it's weaker than we thought. */
export function tapped(l: Learner, e: LexEntry, level: Tier, example: string) {
  const w = ensure(l, e, level, example);
  w.strength = Math.min(currentStrength(w), 0.3) * 0.8;
  w.taps += 1;
  w.last = Date.now();
}

export function reinforce(l: Learner, lemma: string, correct: boolean) {
  const w = l.words[lemma];
  if (!w) return;
  const s = currentStrength(w);
  w.strength = correct ? s + (1 - s) * 0.35 : s * 0.5;
  w.last = Date.now();
}

export function toggleSaved(l: Learner, e: LexEntry, level: Tier, example: string): boolean {
  const w = ensure(l, e, level, example);
  w.saved = !w.saved;
  return !!w.saved;
}

/** Words most in need of review: weakest first, saved words prioritised. */
export function dueWords(l: Learner, n = 12): WordState[] {
  return Object.values(l.words)
    .map((w) => ({ w, s: currentStrength(w) - (w.saved ? 0.2 : 0) }))
    .filter(({ w }) => currentStrength(w) < 0.85)
    .sort((a, b) => a.s - b.s)
    .slice(0, n)
    .map(({ w }) => w);
}

export function addTime(l: Learner, seconds: number) {
  l.seconds += seconds;
  const d = new Date().toISOString().slice(0, 10);
  l.week[d] = (l.week[d] ?? 0) + seconds;
}

export function stats(l: Learner) {
  const all = Object.values(l.words);
  const known = all.filter((w) => currentStrength(w) >= KNOWN).length;
  return { known, met: all.length, minutes: Math.round(l.seconds / 60), spoken: l.spoken, episodes: Object.values(l.episodes).filter((e) => e.progress >= 0.98).length };
}

export function episodeKey(seriesId: string, ep: number) {
  return `${seriesId}#${ep}`;
}
