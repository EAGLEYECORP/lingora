# Lingora: Product Vision

> **Netflix-grade original series, made from scratch in whatever language you want to learn.**
> Entertainment first, fluency as a side effect.

---

## 1. The Big Idea

Language apps teach you *about* a language. Streaming lets you *hear* a language, but at native speed, with no support, and the moment it gets too hard you switch on English subtitles and learn nothing.

Lingora sits between the two. It is a streaming service of **AI-generated original series** (drama, thriller, romance, comedy, sci-fi, action, mystery, slice-of-life). Every series is written once as a language-neutral story and then **rendered natively in any living language**. Each version gets dialogue written by and for native speakers, believable accents, culturally adapted references, and lip-sync that matches.

Two viewers can watch the same episode of the same thriller and get different scripts. A beginner gets slower, clearer lines with more familiar words. An advanced learner gets idioms, slang, overlapping speech and regional accents. The plot, the twists and the cliffhangers are the same for both.

**North-star promise:** *You'll keep watching because you want to know what happens next. You'll be fluent because you kept watching.*

---

## 2. Name Suggestions

| Name | Rationale | Notes |
|---|---|---|
| **Lingora** *(recommended)* | *Lingua* + *aura/agora*: a place where languages gather. Soft, global, pronounceable almost everywhere. | Works as a verb ("I lingora'd Korean"). Short domain-friendly. |
| **Polyverse** | Many languages, many story universes. | Strong for sci-fi branding; may be crowded in trademarks. |
| **Subtext** | Literally about subtitles, and about reading between the lines. | Clever, premium, English-centric. |
| **Mother Tongue** | Emotional, cinematic. | Long; harder to localize. |
| **Vernacula** | Native, everyday speech. | Sounds like a prestige studio. |
| **Babelight** | Babel (all languages) + light (the screen). | Distinctive, evocative. |
| **Immersa** | Immersion as the core mechanic. | Clear, slightly generic. |
| **Storytongue** | Says exactly what it does. | Approachable, less premium. |

**Brand architecture (using Lingora):**
- **Lingora Originals**: the series library
- **Lingora Shorts**: 2–5 min side stories that drive spaced repetition
- **Lingora Live**: real-time conversations with characters
- **Lingora Studio**: the internal (later creator-facing) generation pipeline

---

## 3. Who It's For

| Persona | Motivation | What Lingora gives them |
|---|---|---|
| **The Lapsed Owl** (28, marketing manager) | Hit a 200-day streak, still can't follow a conversation. Quit out of guilt. | Real listening practice at their level, with no guilt mechanics. |
| **The Heritage Learner** (34, second-gen) | Wants to talk to grandparents in Tagalog/Yoruba/Punjabi. Few good resources exist. | Stories in under-served languages, set in families like their own. |
| **The Mover** (41, relocating to Lisbon) | Needs practical European Portuguese in six months. | Workplace and daily-life series in the right regional variant. |
| **The Binge Watcher** (19, student) | Already watches K-dramas and anime with subs. | Turns hours of watching into real progress. |
| **The Polyglot** (52, retiree) | Learning a third or fourth language for fun. | Same show in several languages, comparison mode, advanced dialects. |
| **The Classroom** (teachers, schools) | Needs engaging, level-appropriate material. | Assignable episodes, class dashboards, safe content tiers. |

**Target:** anyone, anywhere, learning any language from any other language. The UI and explanations are in the user's native (or "base") language. The story is in their target language.

---

## 4. Product Principles

1. **Story beats lesson.** A learning feature that breaks immersion doesn't ship. If something feels like homework, redesign it.
2. **Comprehensible input, always.** Aim for the sweet spot of ~95–98% known words per scene. Hard enough to stretch, easy enough to follow.
3. **Zero guilt.** No crying mascots, no "you're losing your streak!" pushes, no shame. We reward progress and never punish a gap.
4. **The learner is invisible to the story but understood by it.** Adaptation is silent. You never see "Lesson 4: Past Tense". You just notice the detective started using it.
5. **Native, not translated.** Every language version is *transcreated*: jokes, idioms, social norms and setting details are rebuilt for that culture, not just converted word for word.
6. **Cinema first.** Dark, premium, cinematic. The learning layer is glass-thin and only shows up when you ask for it.
7. **Every language is a first-class citizen.** Swahili, Quechua and Icelandic get the same craft as Spanish, eventually. Under-served languages are a mission, not an afterthought.

---

## 5. The Core Experience

### 5.1 Anatomy of an Episode (~30 min)

```
┌─────────────────────────────────────────────────────────────────────┐
│ PREVIOUSLY ON (60–90s)  ← recap built from YOUR review-due words    │
│ COLD OPEN (2–3 min)     ← hook; low density, high emotion           │
│ ACT I   (8 min)         ← new vocabulary introduced in context      │
│ ACT II  (8 min)         ← reinforcement; 1 optional "Your Line"     │
│ ACT III (8 min)         ← climax; vocabulary pays off emotionally   │
│ CLIFFHANGER (1 min)                                                 │
│ POST-CREDITS (optional, 3 min) ← "Scene Replay" review, skippable   │
└─────────────────────────────────────────────────────────────────────┘
```

Each episode has a **learning payload** (a target set of 15–40 new lexical items, 1–2 grammar patterns and 1 cultural concept) chosen for the learner and written into the plot so it doesn't stick out. If the episode's theme is *betrayal*, the payload might include "to trust", "to lie", "promise", conditional sentences ("If you had told me…"), and a cultural note on how directness and politeness work in that culture.

### 5.2 Adaptive Dialogue Tiers

Every scene exists as a set of **dialogue tracks**, all native, all natural:

| Tier | CEFR | Speech rate | Lexicon | Syntax | Features |
|---|---|---|---|---|---|
| **Tier 1, Clear** | A1–A2 | ~70% native | Top ~1,500 words + payload | Short, simple clauses | Clear articulation, minimal slang, visual cues reinforce meaning |
| **Tier 2, Natural** | B1 | ~85% | Top ~4,000 | Subordinate clauses | Light idioms, some contractions |
| **Tier 3, Native** | B2–C1 | 100% | Unrestricted | Full complexity | Slang, humor, interruptions |
| **Tier 4, Street** | C1–C2 | 100%+ | Regional | Fragmented, overlapping | Dialects, accents, cross-talk, background chatter |

Between tiers, a **continuous adaptation layer** fine-tunes individual lines per learner: it swaps a word the learner doesn't know for one they're due to review, or upgrades a phrase they've mastered. The plot never changes.

### 5.3 Intelligent Subtitles

| Mode | Behavior |
|---|---|
| **Native** | Target language only. Words you don't know are softly underlined. |
| **Simplified** | Target language, but rewritten one tier below the audio (e.g., audio Tier 3, subs Tier 2). Helps you bridge. |
| **Dual** | Target language on top, base language below, dimmed. |
| **Progressive** *(default)* | Dual that fades out word by word: base-language glosses disappear for words you've mastered. Over a season, your subtitles become 100% target language without you noticing. |
| **Gloss-only** | Target language, with base-language hints only above unknown words (like ruby text). |
| **Ear Training** | No subtitles; tap to reveal the last line. Unlocks when listening comprehension is high enough. |

Extras: **karaoke highlighting** synced to speech, **script toggles** (romanization ↔ native script for Japanese, Hindi, Arabic, Russian, etc.), **furigana/pinyin/vowel-marking** controls, and **speaker color-coding**.

### 5.4 Interactive Moments (the "Glass Layer")

The learning overlay is a frosted-glass sheet over a dimmed, slightly blurred freeze-frame. Everything is one tap away and one swipe to dismiss.

- **Tap-a-word.** Pauses and opens a card: meaning in context, part of speech, native pronunciation (character's voice + neutral voice), slow playback, example from earlier in the series ("You heard this in Ep. 2 when Mara lied to the police"), and a **Say It** mic button with instant pronunciation scoring and a waveform/pitch comparison.
- **Tap-a-line.** Breaks a sentence down: literal translation, natural translation, grammar pattern ("this is the subjunctive — used because she's doubting"), and cultural notes.
- **Rewind & Replay.** A double-tap on the left edge replays the last line. Long-press replays it at 0.75×.
- **Culture Lens.** A small ✦ icon appears in the corner when a scene carries cultural meaning (a gesture, a form of address, a food, a holiday). Tap it for a 15-second explainer. Ignore it and nothing happens.
- **Your Line** (1–2 per episode, optional). The scene pauses on a natural beat and a character turns to *you*. Speak the response: there's a suggested line, or you can improvise in freer mode. An AI judge scores intelligibility rather than perfection, and the character reacts to what you said. Skip with one tap; the story continues either way.
- **Branch Points** (in Interactive series). Choose what the protagonist says in the target language, and the story branches. Choices are written in the target language at your tier, so reading comprehension drives the plot.
- **Save to Deck.** Swipe up on any word or line to save it. Saved items get priority in your spaced-repetition queue.

### 5.5 Spaced Repetition, Woven In

Traditional SRS is a deck of flashcards. Lingora's SRS is **the story itself**:

1. **Learner model.** Every lexeme, collocation and grammar pattern carries a per-user memory-strength estimate (knowledge tracing + forgetting-curve model), updated from passive exposure, taps, "Your Line" attempts, quizzes, and comprehension signals like rewinds and subtitle toggles.
2. **Callback scheduling.** When an item is due for review, the generation layer *writes it into upcoming dialogue*. A word learned in Episode 2 shows up naturally in Episode 5 at the moment you're about to forget it, ideally at an emotional moment so it sticks better.
3. **"Previously On" recaps** are personalized: the recap edit is chosen to replay scenes that contain your review-due items.
4. **Lingora Shorts.** 2–5 minute side stories (a minor character's backstory, a text-message thread between characters, a radio broadcast in-universe) built entirely from your due items. Ideal for commutes, made for vertical mobile viewing.
5. **Scene Replay** (post-credits, optional). A 3-minute rapid-fire game: hear a line from the episode → pick its meaning, fill the gap, or say it. It feels like a trivia game about the show, not a test.
6. **Character Chats.** In-universe messaging: the characters text you between episodes ("Did you see what Tomas did?? 😱"). You reply in the target language. It's a low-pressure writing practice loop built from review-due vocabulary.

### 5.6 Multi-Language Mode

- **Switch mid-series.** Every language version of a series shares the same story graph, so you can switch from Italian to Spanish at Episode 6 and pick up exactly where you left off. Your learner model is per-language; your story progress is per-series.
- **Same Story, Many Tongues.** Polyglot mode: watch a scene in Language A, then instantly replay it in Language B. A split-screen script view shows how each culture handled the same moment (the joke that became a different joke, the formal "you" that became informal).
- **Bridge Learning.** For related languages (Spanish→Portuguese, Hindi→Urdu, Swedish→Norwegian), the system uses what you already know: cognates are flagged, false friends are highlighted, and difficulty is calibrated using your stronger language.
- **Dialect Dial.** For pluricentric languages, pick the variant: Mexican / Castilian / Rioplatense Spanish; Brazilian / European Portuguese; Gulf / Levantine / Egyptian / Maghrebi Arabic; Quebec / Parisian French. Advanced users can turn on "Mixed Cast" where characters speak different regional varieties, just like real life.

---

## 6. Core User Flows

### 6.1 Onboarding: "From download to first cliffhanger in under 3 minutes"

```
1. Splash → cinematic sizzle reel (5s, auto-dubbed into the device language)
2. "What language do you want to live in?"  → searchable globe/grid; 
   trending + "Languages of your region" + full list (7,000+, with
   availability tiers shown honestly)
3. "What do you speak?" → base language (pre-filled from device)
4. "Why?" (optional, 1 tap) → Travel / Family / Work / Moving / Love it / School
5. Placement Trailer (60–90s) → watch a trailer at Tier 2; tap anything
   you didn't catch; answer 2–3 tap-based comprehension questions.
   An adaptive algorithm estimates level (or tap "Total beginner").
6. "Pick your first story" → 3 hand-picked series posters by genre taste
   (quick swipe: 👍 / 👎 on 6 genre posters)
7. Episode 1 starts. Account creation is deferred until after the first
   episode ends (or at the first cliffhanger).
```

### 6.2 Home (Browse)

- **Hero banner**: autoplaying muted trailer in your target language, with subtitles in Progressive mode.
- **Rows**: *Continue Watching* · *Made for Your Level* · *Because you learned "betrayal" vocabulary…* · *Top 10 in Japanese this week* · *Short on time? (Shorts)* · *New this week* · *Set in [target country]* · *Interactive Series*.
- **Poster badges**: level range (e.g., A2–B2), dialect flag, "Interactive", "New words this episode: ~22".
- **Fluency Ring**: a small, unobtrusive ring around your avatar shows weekly progress. Tap it for your stats.

### 6.3 Watching

```
Play → Full-screen video, minimalist chrome
     → Subtitles in chosen mode, unknown words softly underlined
     → [Tap word] → freeze + blur + glass card → [Say It] → swipe down → resume
     → [Your Line beat] → character addresses you → speak / skip → resume
     → [✦ Culture Lens] → optional explainer
     → Episode ends → Cliffhanger → "Next episode in 10s"
                    → Optional: "Scene Replay (3 min) · Unlock bonus scene"
```

Controls: tap to show chrome; swipe right/left on the subtitle line to move between lines; long-press on the speed control for tier switching ("Make it easier/harder" — instant, mid-scene).

### 6.4 Post-Episode

A 5-second "**episode card**" that is skippable and never blocks autoplay:
- "You understood **~91%** of this episode" (up from 84%)
- "**18 new words** met · 6 mastered"
- One cultural highlight
- [Continue] [Scene Replay] [Share a clip]

### 6.5 Switching Languages Mid-Series

```
Player → ⋯ → Language → pick new language
→ (if new language) quick 30s placement or "Use beginner tier"
→ "Continue Ep. 6 in Korean from 12:34?" → resume
```

### 6.6 TV App + Second Screen

The TV is the cinema; the phone becomes the **learning remote**:
- The TV shows the video with minimal subtitles.
- The phone (paired via QR code) shows the live scrolling script, tap-to-learn cards, the "Say It" mic, and Your Line prompts.
- Family / co-watch mode: each paired phone shows *its owner's* level and subtitle mode while everyone watches one screen. Mixed-language households can each learn something different from the same show (e.g., parent learning Korean via English, child learning English via Korean).
- Without a phone: a D-pad press on "↑" shows the last line's breakdown on-screen.

### 6.7 Mobile-Specific

- **Vertical Shorts feed** (swipeable, TikTok-like) for side content and review.
- **Offline downloads** that include all dialogue tiers and a local learner model, synced when you're back online.
- **Audio-only mode**: "Radio Drama" playback for commuting or running, with optional spoken glosses.
- **Lock-screen widget**: "Word from last night's episode", plus a character quote.

### 6.8 Web

- Full player + **Study Desk** view: side-by-side script, personal dictionary, export to Anki, notes.
- Classroom dashboard (Lingora for Education).

---

## 7. Content Pipeline: How Lingora Series Are Made

The key architectural decision is to **separate story from language from rendering**. A series is authored once as a language-neutral **Story Graph**, then transcreated into each language, then rendered.

```
┌────────────┐   ┌──────────────┐   ┌────────────────┐   ┌──────────────┐
│ 1. WRITERS │──▶│ 2. STORY     │──▶│ 3. LANGUAGE    │──▶│ 4. DIALOGUE  │
│ ROOM (AI + │   │ GRAPH        │   │ TRANSCREATION  │   │ TIERING      │
│ humans)    │   │ (neutral)    │   │ (per culture)  │   │ (per level)  │
└────────────┘   └──────────────┘   └────────────────┘   └──────┬───────┘
                                                                 │
┌────────────┐   ┌──────────────┐   ┌────────────────┐   ┌──────▼───────┐
│ 8. DELIVERY│◀──│ 7. QA &      │◀──│ 6. LEARNING    │◀──│ 5. RENDERING │
│ & PERSONAL-│   │ NATIVE       │   │ ANNOTATION     │   │ (voice, lip- │
│ IZATION    │   │ REVIEW       │   │ LAYER          │   │ sync, video) │
└────────────┘   └──────────────┘   └────────────────┘   └──────────────┘
```

### Stage 1: Writers' Room (Human-led, AI-amplified)

- **Showrunners** (human creative directors) set premise, tone, genre, arcs and characters, using AI tools to brainstorm, outline and draft.
- An AI **story engine** generates episode beat sheets against a **pedagogical curriculum map** for the season: a season of a Tier 1–2 drama covers roughly ~800 core words, a set of grammar patterns, and a range of cultural themes. The payload is assigned to the scenes where it fits naturally (a hospital scene teaches body parts; an argument teaches conditionals and apologies).
- Constraint: **story quality gates come first.** Each episode passes a "would you watch this without the learning?" review with retention-proxy scoring (pacing, hook strength, cliffhanger quality) before any learning optimization.

### Stage 2: Story Graph (Language-Neutral Master)

A structured, machine-readable representation of the episode:
- **Scenes** → **beats** → **intents** ("Mara deflects the question with a joke, revealing nervousness").
- Character bible: personality, speech style (formal/blunt/sarcastic), age, social class, region, relationships.
- Visual direction: shot list, blocking, locations, props, lighting, music cues.
- **Cultural slots**: points where the content must adapt to the culture (food at a family dinner, a holiday, a gesture, honorifics, a joke).
- **Learning slots**: payload targets attached to intents, not to specific words.

### Stage 3: Language Transcreation (per language/variant)

- A **culture adapter model** (LLM + per-culture knowledge base, vetted by native cultural consultants) fills cultural slots: names, settings, food, forms of address, humor style, social conventions. A Tokyo version of the dinner scene isn't a translated Madrid dinner scene.
- **Visual adaptation flags**: some cultural changes require visual changes (signage, food on the table, a gesture). These go into a per-language visual delta list.
- Dialogue is written *natively from intents*, not translated from another language's script. That's what keeps humor, rhythm and register native.

### Stage 4: Dialogue Tiering

- For each language, the dialogue model generates **all four tiers** from the same intents, under constraints: vocabulary frequency bands, syntax depth, sentence length, speech rate targets, idiom density.
- Tier consistency checks make sure every tier carries the same plot information, and that each tier's payload words appear in sufficiently supportive context (visual cues, repetition, contrast) to be learnable.
- **Per-learner micro-variants** are generated at the line level, not the episode level (see Stage 8).

### Stage 5: Rendering

- **Visual master**: generated once per episode by video generation models from the shot list. Characters are kept consistent through persistent identity embeddings (face, body, costume, style). Locations are generated as persistent 3D/neural scenes so each episode reuses the same sets.
- **Voices**: each character has a **voice identity** that persists across languages (timbre, age, emotional range), rendered by multilingual TTS with native-quality prosody and the right accent per variant. Voices are either fully synthetic or *licensed from consenting voice actors* with revenue share (see §12).
- **Per-language passes**:
  - **Lip-sync re-rendering** of the mouth/face region to match the language's audio.
  - **Visual deltas** (signage, text in the world, props, gestures) re-rendered where the culture adapter flagged them.
  - Text in the world (signs, phone screens, letters) is rendered in the target language and becomes tappable.
- **Tier audio**: each tier gets its own audio and lip-sync pass. Because tiers differ in line length, editing uses **elastic timing**: scene shots are generated with slack (held reactions, cutaways) so tiers can stretch without breaking the edit.
- **Music & sound**: a shared score with per-culture adaptations where music is diegetic (a radio playing local music).

### Stage 6: Learning Annotation Layer

- Every line is aligned word by word (forced alignment), lemmatized, tagged for part of speech, sense-disambiguated, linked to a dictionary sense, frequency band, grammar patterns, and cultural notes.
- Native-pronunciation references are generated per word/line for the Say It feature.
- Comprehension checks, Scene Replay items and Your Line prompts are generated and attached to the timeline.

### Stage 7: QA & Native Review

- **Automated**: grammaticality, naturalness scoring, register consistency per character, tier compliance, toxicity/stereotype detection, lip-sync error, visual continuity, audio artifacts.
- **Human**: a global network of **native-speaker reviewers** (paid, credited) checks naturalness, cultural authenticity, and humor. Head languages get full human review; long-tail languages get sampled review that increases with viewership.
- **Cultural councils** for sensitive representation (religion, ethnicity, regional identity), especially for indigenous and minority languages, partnering with community institutions.
- **Viewer feedback loop**: a native speaker watching can flag "No one says this" on any line. Flags go back into the models and the reviewer queue (with rewards for accepted corrections).

### Stage 8: Delivery & Personalization

- **Pre-rendered**: the visual master + 4 tiers × each "Head" language (top ~40 languages by learner demand) are pre-rendered and CDN-cached.
- **On-demand**: long-tail languages and variants render on first request (with a "Premiere in ~N minutes" countdown for the very first viewer), then cache.
- **Line-level personalization**: for a learner's personal SRS callbacks and difficulty fine-tuning, the system picks from **pre-generated alternate takes** of key lines (5–10 variants per adaptable line) rather than rendering in real time. This keeps latency at zero and costs bounded while still delivering a strongly personalized experience. Real-time generation is reserved for interactive features (Your Line reactions, Character Chats, Lingora Live).

### Pipeline Economics (directional)

| Cost driver | Strategy |
|---|---|
| Video generation | One visual master per episode; per-language work limited to face/lip region + visual deltas |
| Voice | Cheap relative to video; all tiers rendered for head languages |
| Long-tail languages | Render on demand, cache forever; subsidized by mission budget |
| Personalization | Pre-generated alternate takes + selection, instead of per-user generation |
| Human review | Concentrated where viewership is; crowd-sourced native corrections everywhere |

### Content Library Strategy

- **Launch slate**: 12 flagship series across genres (~8–10 episodes each), 20 launch languages, plus 50 additional languages at Tier 1–2 with on-demand rendering.
- **Cadence**: 2 new series per month at scale; Shorts produced continuously by the pipeline.
- **Franchises**: shared universes (a crime-thriller universe whose characters appear in a comedy spin-off), so vocabulary and characters carry over and fans stay.
- **Genre-to-level mapping**: slice-of-life, romance and comedy tend to work best for beginners (everyday language, visual context); thrillers, legal dramas and sci-fi for intermediate/advanced learners.
- **Kids & Teens catalog**: separate content safety tier with age-appropriate stories (animated styles), parental controls.

---

## 8. Gamification Layer: "Addictive Without Guilt"

The story is the primary hook. Gamification should **amplify intrinsic motivation** (curiosity, mastery, belonging) and never replace it with anxiety.

### 8.1 What We Don't Do

- No punishing streaks that reset to zero.
- No guilt notifications ("You made the owl sad").
- No hearts/lives that block content.
- No leaderboards on by default.

### 8.2 What We Do

| Mechanic | Description | Motivation |
|---|---|---|
| **Fluency Map** | A beautiful, explorable constellation of every word you know, clustered by theme. Each episode lights up new stars. | Mastery, visible progress |
| **Comprehension Score** | "% understood" per episode and over time. The one stat that matters. | Mastery |
| **Season Passes** | Each series season is a "season" of progress. Finish it and you get a season recap: words, hours, "most-used phrase", and favorite scene. | Completion, story |
| **Weekly Rhythm** (instead of daily streaks) | A flexible weekly goal (e.g., "3 episodes a week"). Miss a day and nothing breaks. Hit your rhythm 4 weeks running and you earn a bonus scene. | Consistency without guilt |
| **Bonus Scenes & Director's Cuts** | Optional review games unlock deleted scenes, alternate endings, and character backstories. Review becomes a way to get more story. | Curiosity |
| **Cast Affinity** | Interacting with a character (Your Line, Character Chats) builds affinity. High affinity unlocks exclusive chats, voice messages, and side-stories with them. | Relationships, parasocial pull |
| **Phrase Collection** | Collect memorable lines ("signature lines") as cinematic cards with the character's voice clip. Share them as stickers. | Collection, social |
| **Subtitle Freedom milestones** | "First episode with no base-language subtitles", "First Tier 3 episode", "First episode in Ear Training mode". Real fluency milestones, celebrated cinematically. | Meaningful achievement |
| **Leagues (opt-in)** | Weekly leagues based on comprehension minutes, not lessons. Opt-in only. | Competition (for those who want it) |
| **Watch Parties** | Synced viewing with friends learning the same or different languages. Live reactions, shared Your Line moments. | Belonging |
| **Language Exchange Matching** | Pair with a native speaker learning *your* language. Watch each other's language versions of the same show and discuss. | Belonging, real conversation |
| **Creator Credits** | Native speakers who submit accepted corrections are credited in the episode's end credits. | Contribution, status |

### 8.3 The Engagement Loop

```
   ┌──────────── Cliffhanger ─────────────┐
   │                                      ▼
Watch episode ──▶ Learn in context ──▶ Want next episode
   ▲                                      │
   │        Shorts / Character Chats      │ 
   └──── (review-due vocab, between eps) ◀┘
              │
              ▼
     Fluency Map grows → Subtitle Freedom milestone → Tier up → harder, richer story
```

The loop drives itself: **better comprehension → more enjoyment → more watching → better comprehension.**

### 8.4 Notifications (Respectful)

- Story-driven, in character, max 1/day, easy to turn off: *"Mara: I need to tell you something about Tomas… 👀 (Ep. 5 is ready)."*
- Never shame. "Welcome back" messages celebrate past progress ("You still know 1,240 words. Let's pick up where Mara left off.").

---

## 9. Visual Design System

### 9.1 Direction: "Cinematic Glass"

- **Canvas**: near-black (#0A0A0C) with deep tonal gradients pulled from each series' key art (ambient color from poster/scene).
- **Accent**: one signature color, a luminous "aurora" gradient (teal → violet), used only for learning moments, so learning has its own consistent visual identity without breaking the cinematic palette.
- **Learning overlay**: frosted glass (backdrop blur 24–40px, 8–12% white tint), rounded 20–28px corners, soft inner glow. It sits *on top of* a dimmed, blurred freeze-frame so the scene is still present behind it.
- **Typography**: a high-legibility variable sans with excellent multi-script support (Latin, Cyrillic, Greek, Arabic, Hebrew, Devanagari, CJK, Thai, Ethiopic, etc.) and a cinematic display face for titles. Subtitles get **dyslexia-friendly** and **large** options.
- **Motion**: slow, film-like easing (300–500ms), focus-pull blur transitions when entering the learning layer, haptic ticks on mobile for word taps and correct pronunciation.
- **Sound design**: subtle, warm UI sounds that duck the show's audio rather than interrupt it.

### 9.2 Overlay Rules (never break immersion)

1. Nothing appears on screen during playback unless the user tapped it or it's a scheduled Your Line beat.
2. Underlines on unknown words are subtle (1px, 40% opacity aurora) and can be turned off.
3. Every overlay dismisses with a single downward swipe or the back button.
4. Video resumes 0.5s *before* the paused line so context is restored.
5. Max 2 interruptions per episode (Your Line), all skippable, none in the final act's climax.

### 9.3 Platform Notes

| Platform | Specific design notes |
|---|---|
| **Mobile** | Portrait browse, landscape playback; vertical Shorts; thumb-reachable controls; haptics |
| **TV** | 10-foot UI, D-pad navigation, focus states with glow; phone as second screen; voice remote for Say It |
| **Web** | Study Desk layout; keyboard shortcuts (←/→ line jump, S to save, R to replay, space to pause) |
| **Accessibility** | Screen-reader support, caption customization, color-blind-safe accent, reduced-motion mode, audio descriptions in the target language (which also make great listening practice) |

---

## 10. Why Lingora Wins

### 10.1 vs. Traditional Language Apps (Duolingo, Babbel, etc.)

| Problem with apps | Lingora's answer |
|---|---|
| **Motivation decays.** Gamification is extrinsic; once the streak breaks, many users quit. | Narrative curiosity is intrinsic and self-renewing. People binge stories; nobody binges flashcards. |
| **Artificial input.** "The bear drinks the beer." Disconnected sentences with no context and no emotion. | Every word appears in a meaningful, emotional, visual context, which is what memory research says sticks. |
| **Weak listening.** Little exposure to real-speed, accented, natural speech. | Hours of native-quality listening with a ramp from clear speech to street speech. |
| **No culture.** Language without the people who speak it. | Culture is in every scene, through transcreation. |
| **Plateau at intermediate.** Apps get you to A2/B1 and stall. | The content gets *richer* as you improve. Advanced tiers are prestige TV. |
| **Guilt-driven retention.** | Anticipation-driven retention ("what happens next?"). |

### 10.2 vs. Regular Streaming (Netflix with subtitles)

| Problem with streaming-for-learning | Lingora's answer |
|---|---|
| **Wrong difficulty.** Native content is far above most learners' level, so they fall back to base-language subtitles and learn little. | Every episode is pitched at your level and adapts as you improve. |
| **Passive.** No feedback, no speaking, no review. | Tap-to-learn, Say It, Your Line, and SRS woven into the story. |
| **Limited languages.** Original content exists in only a few dozen major languages. | Any living language, including those that have almost no TV at all. |
| **Translated, not native.** Dubs often feel unnatural and don't match lips or culture. | Native transcreation, matched lip-sync, culture-specific details. |
| **One version for all.** | Your episode, at your level, with your vocabulary callbacks. |

### 10.3 The Learning Science Underneath

- **Comprehensible input** (Krashen's i+1): we can measure and control input difficulty per learner, scene by scene.
- **Narrative and emotional memory**: words learned during emotionally charged story moments are remembered better.
- **Spaced repetition** (forgetting-curve models): applied invisibly, through callbacks.
- **Dual coding**: visual context + audio + text all reinforce each other.
- **Output practice** (Swain's output hypothesis): Your Line, Character Chats, and Lingora Live push learners to produce language, not just consume it.
- **Massive exposure volume**: a 30-minute episode delivers roughly 3,000–4,500 spoken words, typically far more meaningful input than a short app session.

### 10.4 Moats

1. **Pipeline**: Story Graph → transcreation → tiers → render is hard to build and gets cheaper with scale.
2. **Learner model data**: the largest dataset of how people learn languages from narrative, which keeps improving adaptation.
3. **IP library**: original characters and franchises that people love and that we own.
4. **Language coverage**: the long tail (Yoruba, Tagalog, Amharic, Quechua, Welsh…) with real quality is a mission no competitor will match quickly.
5. **Native-speaker community**: reviewers, correctors, and exchange partners form a network effect.

---

## 11. Business Model

| Tier | Price (directional) | Includes |
|---|---|---|
| **Free** | $0 | First 2 episodes of every series, limited Shorts, Tier 1–2, ads between episodes (never mid-scene) |
| **Premium** | ~$12.99/mo | Full library, all tiers, all languages, offline, Your Line, Character Chats, no ads |
| **Family** | ~$19.99/mo | Up to 6 profiles, co-watch mode, kids catalog, parental controls |
| **Premium+ / Live** | ~$24.99/mo | Lingora Live (real-time voice conversations with characters), advanced dialects, tutor sessions |
| **Education** | Per seat | Classroom dashboards, assignments, curriculum alignment, safe content |
| **Enterprise** | Per seat | Workplace-language series (hospitality, healthcare, business), team progress |

**Regional pricing** (purchasing-power adjusted) and a **Mission Fund** that subsidizes access for learners of endangered and indigenous languages, and for refugees and migrants learning the language of their new country.

Additional revenue: licensing series to broadcasters and schools, merchandise/IP for hit franchises, and (later) **Lingora Studio** as a creator platform where educators and creators build their own series on the pipeline (revenue share).

---

## 12. Trust, Ethics & Safety

- **Voice & likeness consent**: no cloning of real people without explicit, compensated, revocable consent. Licensed voice actors are paid royalties per usage. All characters are synthetic or licensed; no real-person deepfakes.
- **AI transparency**: clearly labeled as AI-generated original series, with human showrunners and native reviewers credited.
- **Cultural respect**: cultural councils and community partnerships, especially for indigenous and minority languages. Communities have a voice in (and benefit from) how their language and culture are represented, with revenue share for language communities where appropriate.
- **Stereotype guardrails**: automated + human review for bias and stereotypes in characters, accents, and settings.
- **Content ratings & child safety**: age ratings per series; kids catalog with strict generation constraints; Character Chats for minors are restricted and moderated.
- **Privacy**: voice recordings for pronunciation scoring are processed on-device where possible, never sold, and deletable. Learner data is used only to improve your learning.
- **Honest coverage**: language availability tiers are shown honestly (e.g., "Full", "Beta", "Community-reviewed"), so learners of low-resource languages know what quality to expect.

---

## 13. Success Metrics

| Category | Metric |
|---|---|
| **North Star** | **Weekly Comprehended Minutes**: minutes watched at ≥90% estimated comprehension |
| **Entertainment** | Episode completion rate, series completion rate, binge rate (episodes per session), NPS for the story ("Would you watch this without the learning?") |
| **Learning** | Comprehension score growth, CEFR progression (validated against external tests), retention of payload words at 7/30/90 days, Subtitle Freedom milestones reached |
| **Retention** | D1/D7/D30/D90, month-12 retention, weekly rhythm adherence |
| **Engagement** | Taps per episode (healthy range, not maximized), Your Line participation, Shorts views, Character Chat replies |
| **Quality** | Native "No one says this" flag rate per 1,000 lines, lip-sync error rate, reviewer naturalness scores |
| **Business** | Free→Premium conversion, ARPU, CAC/LTV, churn |

---

## 14. Roadmap

### Phase 0: Prototype (0–6 months)
- 1 pilot series (romance-comedy, 6 episodes), 3 target languages (Spanish, Japanese, French), English base.
- Tiers 1–3, Progressive subtitles, tap-a-word, basic learner model.
- Mobile only. Validate: completion rate, comprehension growth, "would watch anyway" score.

### Phase 1: Launch (6–15 months)
- 12 flagship series, 20 languages fully, 50 more on-demand at Tier 1–2.
- Your Line, Shorts, Scene Replay, Fluency Map, Weekly Rhythm.
- iOS, Android, Web. Freemium launch.

### Phase 2: Scale (15–30 months)
- TV apps + second-screen mode, Watch Parties, Character Chats, Interactive (branching) series.
- 100+ languages, dialect dial, multi-language mode, Bridge Learning.
- Education tier.

### Phase 3: Universe (30+ months)
- **Lingora Live**: real-time spoken conversations with characters in-world.
- Shared franchises, kids catalog, Enterprise tier.
- Lingora Studio opens to creators and educators.
- Mission Fund expansion to endangered languages with community partners.

---

## 15. Key Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **AI-generated stories feel generic** | Human showrunners own creative direction; story quality gates before learning optimization; invest in franchise IP and memorable characters. |
| **Uncanny valley in video/voice** | Use stylized visual styles where photorealism isn't ready (premium animation, graphic-novel looks); invest heavily in voice acting quality; iterate on lip-sync. |
| **Unnatural dialogue in long-tail languages** | Honest availability tiers, community correction loop, native reviewer network, partnerships with universities and language institutions. |
| **Compute cost** | One visual master per episode, pre-generated alternate takes, on-demand caching, cost curves falling. |
| **"It's just TV": low learning efficacy** | Measure learning with external tests, publish efficacy research, tune the learner model, keep the interactive layer strong. |
| **Content safety/representation incidents** | Cultural councils, layered review, quick takedown + regenerate capability. |
| **Incumbent response** (language apps adding video, streamers adding learning features) | Speed, depth of the pipeline, long-tail coverage, and our learner data moat. Incumbents' products are optimized for different things. |

---

## 16. A Day With Lingora (narrative)

> **7:40 a.m.** On the train, Aisha opens a 3-minute Lingora Short: a voicemail from Kenji, the café owner in *Rain on Shimokita*, to his estranged brother. It quietly reviews six words she learned last week. She understands all of it.
>
> **12:15 p.m.** A Character Chat from Yui: *「ねえ、昨日のケンジ見た？」* ("Hey, did you see Kenji yesterday?"). Aisha replies in clumsy but understandable Japanese. Yui writes back, gently using the correct form of the verb Aisha got wrong.
>
> **9:30 p.m.** On her TV, Episode 7. Her phone shows the scrolling script. Mid-episode, Kenji turns to the camera: *"What would you tell him?"* Aisha says her line. Kenji smiles and the scene continues.
>
> **10:02 p.m.** Cliffhanger. Post-episode card: *"You understood 93% — your first episode above 90% at Tier 2."* A golden constellation lights up on her Fluency Map. She doesn't think about studying. She thinks about Episode 8.

---

*Lingora: Live inside the story. Wake up fluent.*
