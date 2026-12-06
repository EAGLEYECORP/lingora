export interface Language {
  code: string;
  name: string;
  native: string;
  bcp47: string;
  /** written without spaces between words: scripts use "|" segmentation */
  noSpaces?: boolean;
  rtl?: boolean;
}

export const LANGUAGES: Language[] = [
  { code: "es", name: "Spanish (Spain)", native: "Español", bcp47: "es-ES" },
  { code: "es-MX", name: "Spanish (Mexico)", native: "Español (México)", bcp47: "es-MX" },
  { code: "fr", name: "French", native: "Français", bcp47: "fr-FR" },
  { code: "ja", name: "Japanese", native: "日本語", bcp47: "ja-JP", noSpaces: true },
  { code: "de", name: "German", native: "Deutsch", bcp47: "de-DE" },
  { code: "it", name: "Italian", native: "Italiano", bcp47: "it-IT" },
  { code: "pt-BR", name: "Portuguese (Brazil)", native: "Português (Brasil)", bcp47: "pt-BR" },
  { code: "pt-PT", name: "Portuguese (Portugal)", native: "Português (Portugal)", bcp47: "pt-PT" },
  { code: "ko", name: "Korean", native: "한국어", bcp47: "ko-KR" },
  { code: "zh", name: "Mandarin Chinese", native: "中文", bcp47: "zh-CN", noSpaces: true },
  { code: "yue", name: "Cantonese", native: "粵語", bcp47: "zh-HK", noSpaces: true },
  { code: "hi", name: "Hindi", native: "हिन्दी", bcp47: "hi-IN" },
  { code: "ar", name: "Arabic (Modern Standard)", native: "العربية", bcp47: "ar-SA", rtl: true },
  { code: "ar-EG", name: "Arabic (Egyptian)", native: "مصري", bcp47: "ar-EG", rtl: true },
  { code: "ru", name: "Russian", native: "Русский", bcp47: "ru-RU" },
  { code: "tr", name: "Turkish", native: "Türkçe", bcp47: "tr-TR" },
  { code: "nl", name: "Dutch", native: "Nederlands", bcp47: "nl-NL" },
  { code: "sv", name: "Swedish", native: "Svenska", bcp47: "sv-SE" },
  { code: "nb", name: "Norwegian", native: "Norsk", bcp47: "nb-NO" },
  { code: "da", name: "Danish", native: "Dansk", bcp47: "da-DK" },
  { code: "fi", name: "Finnish", native: "Suomi", bcp47: "fi-FI" },
  { code: "is", name: "Icelandic", native: "Íslenska", bcp47: "is-IS" },
  { code: "pl", name: "Polish", native: "Polski", bcp47: "pl-PL" },
  { code: "cs", name: "Czech", native: "Čeština", bcp47: "cs-CZ" },
  { code: "uk", name: "Ukrainian", native: "Українська", bcp47: "uk-UA" },
  { code: "ro", name: "Romanian", native: "Română", bcp47: "ro-RO" },
  { code: "hu", name: "Hungarian", native: "Magyar", bcp47: "hu-HU" },
  { code: "el", name: "Greek", native: "Ελληνικά", bcp47: "el-GR" },
  { code: "he", name: "Hebrew", native: "עברית", bcp47: "he-IL", rtl: true },
  { code: "fa", name: "Persian", native: "فارسی", bcp47: "fa-IR", rtl: true },
  { code: "ur", name: "Urdu", native: "اردو", bcp47: "ur-PK", rtl: true },
  { code: "bn", name: "Bengali", native: "বাংলা", bcp47: "bn-IN" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", bcp47: "pa-IN" },
  { code: "ta", name: "Tamil", native: "தமிழ்", bcp47: "ta-IN" },
  { code: "te", name: "Telugu", native: "తెలుగు", bcp47: "te-IN" },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", bcp47: "id-ID" },
  { code: "ms", name: "Malay", native: "Bahasa Melayu", bcp47: "ms-MY" },
  { code: "tl", name: "Tagalog", native: "Tagalog", bcp47: "fil-PH" },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt", bcp47: "vi-VN" },
  { code: "th", name: "Thai", native: "ไทย", bcp47: "th-TH", noSpaces: true },
  { code: "sw", name: "Swahili", native: "Kiswahili", bcp47: "sw-KE" },
  { code: "yo", name: "Yoruba", native: "Yorùbá", bcp47: "yo-NG" },
  { code: "ig", name: "Igbo", native: "Igbo", bcp47: "ig-NG" },
  { code: "ha", name: "Hausa", native: "Hausa", bcp47: "ha-NG" },
  { code: "am", name: "Amharic", native: "አማርኛ", bcp47: "am-ET" },
  { code: "zu", name: "Zulu", native: "isiZulu", bcp47: "zu-ZA" },
  { code: "ca", name: "Catalan", native: "Català", bcp47: "ca-ES" },
  { code: "eu", name: "Basque", native: "Euskara", bcp47: "eu-ES" },
  { code: "cy", name: "Welsh", native: "Cymraeg", bcp47: "cy-GB" },
  { code: "ga", name: "Irish", native: "Gaeilge", bcp47: "ga-IE" },
  { code: "qu", name: "Quechua", native: "Runasimi", bcp47: "qu-PE" },
  { code: "haw", name: "Hawaiian", native: "ʻŌlelo Hawaiʻi", bcp47: "haw-US" },
];

/** Languages with hand-finished studio episodes (instant playback, no generation needed). */
export const STUDIO_LANGS = ["es", "es-MX", "fr", "de", "it", "pt-BR", "ja", "ko", "zh"];

export function getLanguage(code: string): Language {
  return (
    LANGUAGES.find((l) => l.code === code) ?? {
      code,
      name: code,
      native: code,
      bcp47: code,
    }
  );
}

export const LEVELS = [
  { tier: 1, label: "Total beginner", cefr: "A1", desc: "I know a few words, if any." },
  { tier: 2, label: "Getting there", cefr: "A2–B1", desc: "I can handle simple conversations." },
  { tier: 3, label: "Conversational", cefr: "B2–C1", desc: "I follow most things at normal speed." },
  { tier: 4, label: "Near-native", cefr: "C1–C2", desc: "Give me slang, accents and cross-talk." },
] as const;

export const TIER_NAMES: Record<number, string> = {
  1: "Clear",
  2: "Natural",
  3: "Native",
  4: "Street",
};
