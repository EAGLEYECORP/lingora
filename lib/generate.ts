import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import crypto from "crypto";
import type { EpisodeScript } from "./types";
import { DEFAULT_MODEL, GenerationUnavailable, writeEpisode, type GenerateArgs } from "./writers-room";

export { GenerationUnavailable };
const MODEL = process.env.LINGORA_MODEL || DEFAULT_MODEL;

/* ---------- Cache: memory + disk (./.cache locally, OS tmp on read-only hosts) ---------- */

const memory = new Map<string, EpisodeScript>();
const inflight = new Map<string, Promise<EpisodeScript>>();

async function cacheDir(): Promise<string> {
  for (const dir of [path.join(process.cwd(), ".cache", "episodes"), path.join(os.tmpdir(), "lingora-episodes")]) {
    try {
      await fs.mkdir(dir, { recursive: true });
      return dir;
    } catch {
      /* try next */
    }
  }
  return os.tmpdir();
}

async function readCache(key: string): Promise<EpisodeScript | undefined> {
  if (memory.has(key)) return memory.get(key);
  try {
    const raw = await fs.readFile(path.join(await cacheDir(), `${key}.json`), "utf8");
    const ep = JSON.parse(raw) as EpisodeScript;
    memory.set(key, ep);
    return ep;
  } catch {
    return undefined;
  }
}

async function writeCache(key: string, ep: EpisodeScript) {
  memory.set(key, ep);
  try {
    await fs.writeFile(path.join(await cacheDir(), `${key}.json`), JSON.stringify(ep));
  } catch {
    /* memory cache only */
  }
}

export function cacheKey(a: GenerateArgs): string {
  const raw = JSON.stringify([a.series.id, a.ep, a.lang, a.tier, a.base, [...a.review].sort()]);
  return `${a.series.id}-${a.ep}-${a.lang}-t${a.tier}-${crypto.createHash("sha1").update(raw).digest("hex").slice(0, 10)}`;
}

export async function generateEpisode(a: GenerateArgs): Promise<EpisodeScript> {
  const key = cacheKey(a);
  const cached = await readCache(key);
  if (cached) return cached;
  const running = inflight.get(key);
  if (running) return running;
  const job = runGeneration(a)
    .then(async (ep) => {
      await writeCache(key, ep);
      return ep;
    })
    .finally(() => inflight.delete(key));
  inflight.set(key, job);
  return job;
}

async function runGeneration(a: GenerateArgs): Promise<EpisodeScript> {
  let client: Anthropic;
  try {
    client = new Anthropic();
  } catch {
    throw new GenerationUnavailable("No Anthropic credentials configured. Set ANTHROPIC_API_KEY to enable on-demand episodes.");
  }
  return writeEpisode(client, a, MODEL);
}
