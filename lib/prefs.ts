"use client";
import { useEffect, useState, useCallback } from "react";
import type { Tier } from "./types";

export type SubtitleMode = "progressive" | "dual" | "target" | "off";

export interface Prefs {
  onboarded: boolean;
  target: string;
  base: string;
  level: Tier;
  subtitleMode: SubtitleMode;
  genres: string[];
  ambient: boolean;
}

const KEY = "lingora:prefs";
export const DEFAULT_PREFS: Prefs = {
  onboarded: false,
  target: "es",
  base: "English",
  level: 1,
  subtitleMode: "progressive",
  genres: [],
  ambient: true,
};

export function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export function safeSet(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: run without persistence */
  }
}

export function loadPrefs(): Prefs {
  return safeGet(KEY, DEFAULT_PREFS);
}

export function savePrefs(p: Prefs) {
  safeSet(KEY, p);
  window.dispatchEvent(new Event("lingora:prefs"));
}

/** React hook: prefs are null until loaded on the client. */
export function usePrefs(): [Prefs | null, (patch: Partial<Prefs>) => void] {
  const [prefs, setPrefs] = useState<Prefs | null>(null);
  useEffect(() => {
    const sync = () => setPrefs(loadPrefs());
    sync();
    window.addEventListener("lingora:prefs", sync);
    return () => window.removeEventListener("lingora:prefs", sync);
  }, []);
  const update = useCallback((patch: Partial<Prefs>) => {
    const next = { ...loadPrefs(), ...patch };
    savePrefs(next);
  }, []);
  return [prefs, update];
}
