export type Tier = 1 | 2 | 3 | 4;

export const SETTINGS = [
  "platform-night",
  "street-rain",
  "cafe-night",
  "apartment-night",
  "rooftop-dawn",
  "office-day",
  "market-day",
  "car-night",
  "forest-dusk",
  "starship",
  "kitchen",
  "hospital",
] as const;
export type SettingKey = (typeof SETTINGS)[number];

export interface CastMember {
  id: string;
  name: string;
  voice: "f" | "m";
  color: string;
}

export interface Line {
  speaker: string; // cast id
  /** Target-language text. Languages written without spaces use "|" between words. */
  text: string;
  translation: string;
  /** Optional grammar / culture note shown in the line breakdown ("" when none). */
  note: string;
  /** A "Your Line" beat: the viewer is asked to say this line. */
  yourLine: boolean;
}

export interface Scene {
  setting: SettingKey;
  title: string;
  lines: Line[];
}

export interface LexEntry {
  /** surface form, lower-case, as it appears in the text */
  s: string;
  lemma: string;
  gloss: string;
  /** frequency band: 1 = core (~500), 2 = common (~2k), 3 = intermediate (~5k), 4 = advanced */
  band: 1 | 2 | 3 | 4;
}

export interface CultureNote {
  title: string;
  body: string;
}

export interface EpisodeScript {
  seriesId: string;
  ep: number;
  lang: string; // language code, e.g. "es"
  tier: Tier;
  title: string;
  city: string;
  cast: CastMember[];
  scenes: Scene[];
  lexicon: LexEntry[];
  culture: CultureNote[];
  source: "studio" | "generated";
}

export interface CharacterBible {
  id: string;
  role: string;
  voice: "f" | "m";
  color: string;
  personality: string;
}

export interface Series {
  id: string;
  title: string;
  tagline: string;
  logline: string;
  genres: string[];
  levels: string;
  year: number;
  rating: string;
  palette: [string, string, string];
  motif: "train" | "pan" | "planet" | "ledger" | "letter" | "lantern" | "diamond" | "pulse";
  settings: SettingKey[];
  characters: CharacterBible[];
  episodes: { title: string; synopsis: string }[];
}
