"use client";
import Anthropic from "@anthropic-ai/sdk";
import { writeEpisode, GenerationUnavailable, type GenerateArgs } from "./writers-room";
import type { EpisodeScript } from "./types";

/** True for the static GitHub Pages build, where there is no server route. */
export const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

const KEY = "lingora:anthropic-key";

export function getApiKey(): string {
  try { return localStorage.getItem(KEY) ?? ""; } catch { return ""; }
}

export function setApiKey(v: string) {
  try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch { /* ignore */ }
}

/** Write an episode directly from the browser with the viewer's own key. The key goes only to api.anthropic.com. */
export async function writeInBrowser(args: GenerateArgs): Promise<EpisodeScript> {
  const apiKey = getApiKey();
  if (!apiKey) throw new GenerationUnavailable("Add your Anthropic API key to write new episodes.");
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  return writeEpisode(client, args);
}
