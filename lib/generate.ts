import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import crypto from "crypto";
import { SETTINGS, type EpisodeScript, type Series, type Tier } from "./types";
import { getLanguage } from "./languages";

const MODEL = process.env.LINGORA_MODEL || "claude-opus-5-5";

/* ---------- Schema (also used to validate the model's JSON) ---------- */

const LineSchema = z.object({
  speaker: z.string(),
  text: z.string(),
  translation: z.string(),
  note: z.string(),
  yourLine: z.boolean(),
});

const EpisodeSchema = z.object({
  title: z.string(),
  city: z.string(),
  cast: z.array(z.object({ id: z.string(), name: z.string() })),
  scenes: z.array(
    z.object({
      setting: z.enum(SETTINGS),
      title: z.string(),
      lines: z.array(LineSchema),
    }),
  ),
  lexicon: z.array(
    z.object({ s: z.string(), lemma: z.string(), gloss: z.string(), band: z.number() }),
  ),
  culture: z.array(z.object({ title: z.string(), body: z.string() })),
});

const JSON_SCHEMA = z.toJSONSchema(EpisodeSchema, { target: "draft-7" }) as Record<string, unknown>;
delete JSON_SCHEMA.$schema;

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

/* ---------- Prompt ---------- */

const TIER_SPEC: Record<Tier, string> = {
  1: "TIER 1 (Clear, CEFR A1–A2): short sentences (3–9 words), present tense mostly, the ~1,500 most frequent words plus this episode's payload, no slang, no idioms except one or two very common fixed expressions. Characters still sound like real people, just simple ones.",
  2: "TIER 2 (Natural, CEFR B1): normal everyday sentences, some subordinate clauses, past and future tenses, a few common idioms and contractions, top ~4,000 words.",
  3: "TIER 3 (Native, CEFR B2–C1): fully natural native dialogue at normal speed: colloquialisms, idioms, humour, ellipsis, interruptions, the way people actually talk.",
  4: "TIER 4 (Street, CEFR C1–C2): fast, regional, slangy, overlapping speech; dialect features of the city; fragments and cultural references a native would get.",
};

const SYSTEM = `You are the head writer and cultural transcreator at Lingora, a streaming studio that makes original TV series for people learning languages. Story comes first: every scene must be gripping, emotionally specific and fun to watch. Learning is woven in invisibly.

You write episodes NATIVELY in the target language. Never translate from English. Use the language-neutral story bible and synopsis as intents, then:
- Transcreate culturally: relocate the story to a fitting city where the language is spoken, give characters native names, and adapt food, places, forms of address, politeness, humour and social norms to that culture.
- Keep the plot beats of the synopsis.
- Write the dialogue at exactly the requested difficulty tier.
- Repeat key payload words naturally 2–3 times across the episode, in contexts where the meaning is clear from the situation.

Output rules:
- 4 to 5 scenes, 20 to 28 lines in total. Each line is one short utterance by one character.
- "speaker" must be one of the cast ids from the bible.
- "translation" is a natural translation into the learner's base language.
- "note": for about one line in three, a short, friendly explanation (in the base language) of a grammar point, idiom or cultural detail in that line; otherwise "".
- Exactly one line in the episode has "yourLine": true. Make it a short, useful, sayable line spoken by the protagonist (an order, a greeting, a question). All others are false.
- If the language is normally written without spaces between words (Japanese, Chinese, Cantonese, Thai, Lao, Khmer, Burmese), put a "|" between every word and punctuation mark in "text" (e.g. "これ|は|ペン|です|。"). Otherwise write normal text with normal spaces and NO "|".
- "lexicon": one entry for EVERY distinct word form that appears in the dialogue (excluding punctuation). "s" is the exact surface form in lower case as it appears in text (for no-space languages: the exact segment). "lemma" is the dictionary form. "gloss" is a short base-language meaning as used in context (add a brief usage hint in parentheses for idioms). "band" is the frequency band: 1 = top ~500 words, 2 = top ~2,000, 3 = top ~5,000, 4 = rarer/slang. Character names get band 1 and gloss "(name)".
- "culture": 2–3 short cultural notes (title + 1–3 sentences, in the base language) tied to moments in this episode.
- "cast": every cast id from the bible with the localized character name.
- "setting" for each scene must be one of the allowed settings listed in the bible.
- "title": the episode title in the target language. "city": the city where this version is set.`;

function buildPrompt(series: Series, ep: number, langName: string, tier: Tier, base: string, review: string[]): string {
  const episode = series.episodes[ep - 1];
  const prev = series.episodes.slice(0, ep - 1).map((e, i) => `Ep ${i + 1} "${e.title}": ${e.synopsis}`).join("\n");
  return `TARGET LANGUAGE: ${langName}
LEARNER'S BASE LANGUAGE (for translations, notes, glosses): ${base}
${TIER_SPEC[tier]}

SERIES: "${series.title}" (${series.genres.join(" / ")})
Logline: ${series.logline}
Allowed settings: ${series.settings.join(", ")}
Cast (ids are fixed):
${series.characters.map((c) => `- ${c.id} (${c.voice === "f" ? "female" : "male"}): ${c.role}; ${c.personality}`).join("\n")}
${prev ? `\nPreviously:\n${prev}\n` : ""}
THIS EPISODE: Ep ${ep} "${episode.title}"
Synopsis: ${episode.synopsis}
${review.length ? `\nSPACED-REPETITION CALLBACKS: the learner is due to review these words. Weave as many as fit naturally into the dialogue, at emotionally meaningful moments: ${review.join(", ")}\n` : ""}
End the episode on a cliffhanger.`;
}

/* ---------- Generation ---------- */

export class GenerationUnavailable extends Error {}

export interface GenerateArgs {
  series: Series;
  ep: number;
  lang: string;
  tier: Tier;
  base: string;
  review: string[];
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
  const language = getLanguage(a.lang);
  const langName = language.name === language.code ? a.lang : `${language.name} (${language.native}, ${language.bcp47})`;

  let message;
  try {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 64000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      thinking: { type: "adaptive" },
      output_config: { effort: "medium", format: { type: "json_schema", schema: JSON_SCHEMA } },
      system: SYSTEM,
      messages: [{ role: "user", content: buildPrompt(a.series, a.ep, langName, a.tier, a.base, a.review) }],
    });
    message = await stream.finalMessage();
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError || (err instanceof Error && /api key|apiKey|credentials|authToken/i.test(err.message))) {
      throw new GenerationUnavailable("No valid Anthropic credentials configured. Set ANTHROPIC_API_KEY to enable on-demand episodes.");
    }
    throw err;
  }

  if (message.stop_reason === "refusal") throw new Error("The writers' room declined to write this episode.");
  if (message.stop_reason === "max_tokens") throw new Error("Episode script was cut off. Please try again.");
  const text = message.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  const parsed = EpisodeSchema.parse(JSON.parse(text));

  const bible = new Map(a.series.characters.map((c) => [c.id, c]));
  return {
    seriesId: a.series.id,
    ep: a.ep,
    lang: a.lang,
    tier: a.tier,
    title: parsed.title,
    city: parsed.city,
    source: "generated",
    cast: a.series.characters.map((c) => ({
      id: c.id,
      name: parsed.cast.find((p) => p.id === c.id)?.name ?? c.id,
      voice: c.voice,
      color: c.color,
    })),
    scenes: parsed.scenes.map((s) => ({
      ...s,
      lines: s.lines.map((l) => ({ ...l, speaker: bible.has(l.speaker) ? l.speaker : a.series.characters[0].id })),
    })),
    lexicon: parsed.lexicon.map((e) => ({ ...e, s: e.s.toLocaleLowerCase(), band: Math.min(4, Math.max(1, Math.round(e.band))) as 1 | 2 | 3 | 4 })),
    culture: parsed.culture,
  };
}
