import type { LexEntry, Line } from "../types";

export function L(speaker: string, text: string, translation: string, note = "", yourLine = false): Line {
  return { speaker, text, translation, note, yourLine };
}

/** Parse a compact lexicon: one entry per line, "surface|lemma|gloss|band". */
export function lex(src: string): LexEntry[] {
  return src
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [s, lemma, gloss, band] = l.split("|");
      return { s: s.toLowerCase(), lemma, gloss, band: (Number(band) || 2) as LexEntry["band"] };
    });
}
