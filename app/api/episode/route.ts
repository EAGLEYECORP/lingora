import { NextResponse } from "next/server";
import { z } from "zod";
import { getSeries } from "@/lib/catalog";
import { findStudioEpisode } from "@/lib/content/last-train-ep1";
import { generateEpisode, GenerationUnavailable } from "@/lib/generate";
import type { Tier } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = z.object({
  seriesId: z.string(),
  ep: z.number().int().min(1),
  lang: z.string().min(2).max(60),
  tier: z.number().int().min(1).max(4),
  base: z.string().max(40).default("English"),
  review: z.array(z.string().max(60)).max(20).default([]),
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const { seriesId, ep, lang, base, review } = parsed.data;
  const tier = parsed.data.tier as Tier;

  const series = getSeries(seriesId);
  if (!series || ep > series.episodes.length) return NextResponse.json({ error: "Episode not found" }, { status: 404 });

  if (base === "English") {
    const studio = findStudioEpisode(seriesId, ep, lang, tier);
    if (studio) return NextResponse.json(studio);
  }

  try {
    const episode = await generateEpisode({ series, ep, lang, tier, base, review });
    return NextResponse.json(episode);
  } catch (err) {
    if (err instanceof GenerationUnavailable) {
      return NextResponse.json({ error: err.message, code: "generation_unavailable" }, { status: 503 });
    }
    console.error("episode generation failed", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "Generation failed" }, { status: 500 });
  }
}
