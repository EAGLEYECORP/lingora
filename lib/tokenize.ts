import type { LexEntry } from "./types";

export interface Token {
  text: string;
  word: boolean;
  key: string; // lower-case lookup key
  space: boolean; // trailing space after this token
}

const WORD_RE = /[\p{L}\p{M}\p{N}]+(?:['’\-][\p{L}\p{M}\p{N}]+)*/gu;

/** Split a line into tokens. Lines written with "|" separators (CJK, Thai) are split on the pipes. */
export function tokenize(text: string): Token[] {
  if (text.includes("|")) {
    return text.split("|").filter((s) => s.length > 0).map((seg) => ({
      text: seg,
      word: /[\p{L}\p{N}]/u.test(seg),
      key: seg.toLocaleLowerCase(),
      space: false,
    }));
  }
  const tokens: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(WORD_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) pushPunct(tokens, text.slice(last, idx));
    tokens.push({ text: m[0], word: true, key: m[0].toLocaleLowerCase().replace(/’/g, "'"), space: false });
    last = idx + m[0].length;
  }
  if (last < text.length) pushPunct(tokens, text.slice(last));
  return tokens;
}

function pushPunct(tokens: Token[], chunk: string) {
  // Attach whitespace to the previous token as "space"; keep punctuation as non-word tokens.
  const parts = chunk.split(/(\s+)/);
  for (const p of parts) {
    if (!p) continue;
    if (/^\s+$/.test(p)) {
      if (tokens.length) tokens[tokens.length - 1].space = true;
      else tokens.push({ text: "", word: false, key: "", space: true });
    } else {
      tokens.push({ text: p, word: false, key: "", space: false });
    }
  }
}

export function plainText(text: string): string {
  return text.replace(/\|/g, "");
}

export function buildLexMap(lexicon: LexEntry[]): Map<string, LexEntry> {
  const m = new Map<string, LexEntry>();
  for (const e of lexicon) m.set(e.s.toLocaleLowerCase().replace(/’/g, "'"), e);
  return m;
}
