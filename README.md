# Lingora

Streaming-quality original series, written natively in the language you're learning.
Entertainment first, fluency as a side effect. Product vision: [docs/PRODUCT_VISION.md](docs/PRODUCT_VISION.md).

| | |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Player](docs/screenshots/player.png) |
| ![Word card](docs/screenshots/word-card.png) | ![Your Line](docs/screenshots/your-line.png) |

## What's in the app

| Area | What it does |
|---|---|
| **Onboarding** | Pick any of 50+ languages (or type any other), your level, and genres. |
| **Home** | Cinematic browse with hero, "Continue watching", "Made for your level" and genre rows. |
| **Series page** | Episodes, synopses, a difficulty switcher (Clear / Natural / Native / Street) and availability per language. |
| **Player** | Scenes with animated sets, rain and ambience. Every line is voiced by your device's text-to-speech in the target language, with karaoke subtitles. |
| **Glass learning layer** | Tap any word for its meaning, a memory meter, slow audio, save-to-deck, pronunciation scoring by speech recognition, and where you met the word before. Tap the translation for a line breakdown with grammar and culture notes. |
| **Your Line** | The story pauses and a character waits for *you* to say a line. You're scored on intelligibility. |
| **Culture Lens** | Optional culture notes that surface during scenes. |
| **Subtitle modes** | Progressive (base-language glosses fade out word by word as you learn), Dual, Target-only, Off. |
| **Learner model** | A memory strength per word, updated from exposure, taps, speaking and review, with a forgetting curve. |
| **Spaced repetition** | Words due for review are sent to the writers' room and woven into the next episode's dialogue. |
| **Scene Replay** | A three-minute review game (meaning and listening questions) built from words in your episodes. |
| **Fluency Map** | A constellation of every word you've met, weekly rhythm (no streaks to break), episode history. |
| **Platforms** | Mobile-first responsive layout with a tab bar, installable PWA, and keyboard/remote controls (Space, ←/→, R, C, Esc) for TV and desktop. |

### Content

- **Studio cuts** play instantly with no API key: *The Last Train*, episode 1, in 9 languages: Spanish (Spain, Clear and Native tiers), Mexican Spanish, French, German, Italian, Brazilian Portuguese, Japanese, Korean and Mandarin. Each version is transcreated, not translated: Madrid, Mexico City, Paris, Munich, Rome, São Paulo, Tokyo, Seoul and Shanghai each get local food, manners and slang, and a full per-word dictionary.
- **On-demand episodes:** every other series, episode, language and tier is written by Claude the first time someone presses play. It uses the language-neutral story bible, adapts the story to the culture, writes at your tier, weaves in your review-due words, and returns a validated script with dictionary and culture notes. Results are cached on disk (`.cache/`) and in the browser.

## Run it

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY to unlock on-demand episodes
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`, or deploy to Vercel (set `ANTHROPIC_API_KEY` in project env vars).

### GitHub Pages (static)

`.github/workflows/pages.yml` builds a fully static version (`GITHUB_PAGES=1`, served from `/<repo>/`) on every push and deploys it to GitHub Pages.
Since Pages has no server, the `/api` route is left out: studio cuts play instantly, and on-demand episodes are written straight from the viewer's browser using an Anthropic API key they paste in (it's stored only in their browser and sent only to `api.anthropic.com`).
Build it locally with `npm run build:pages` (output in `out/`).

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Pages for a private repository requires a paid GitHub plan; otherwise make the repository public.

**Voices:** dialogue uses the browser's Web Speech API, so quality depends on the voices installed on the device. Chrome, Edge and Safari ship good ones. If no voice exists for a language, lines play as timed subtitles. Pronunciation scoring needs speech recognition (Chrome, Edge, Safari).

## Structure

```
app/                 Next.js App Router pages + /api/episode
components/          Player (playback engine + learning layer), SceneArt, PosterArt, Header
lib/catalog.ts       Series bibles (language-neutral story graphs)
lib/content/         Studio-finished episode scripts + dictionaries
lib/generate.ts      Claude writers' room: prompt, JSON schema, cache
lib/learner.ts       Learner model, forgetting curve, review scheduling
lib/speech.ts        TTS, speech recognition scoring, ambient audio
```
