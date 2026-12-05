# AI Hallucination Hunter

AI Hallucination Hunter is a small, browser-first fact-checking game. You read four plausible statements, find the one that is wrong, and try not to get distracted by confident wording.

It is deliberately self-contained. There is no database or server account. Progress, mistakes, settings, and the question-deck history live in `localStorage`.

## What is in the box

- Boss Rush, Daily Audit, Endless Survival, friend duels, a mistake vault, museum traps, and an Auditor ID card.
- English and Bangla UI and question content.
- Four visual skins: Bento Glass, Neo-Brutalist, Cyber HUD, and Editorial Ink.
- Procedural `SoundFX`, optional `VoiceFX` clips in `public/audio/`, and no other audio dependency.
- A curated bilingual question deck with an unseen-question tracker. The tracker stores IDs in `ahh_seen_question_ids`, deals fresh questions first, and starts a new cycle after the current pool is exhausted.
- A zero-key Wikipedia feed. It fetches a short article summary, then builds either a factual card or a carefully mutated claim. If the network is unavailable, the local deck keeps the game running.
- Optional Gemini support for custom topics and study notes. The key is kept in this browser only; leaving it empty uses the offline path.

## Run it locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal. For a production check:

```bash
npm run build
```

The deployable output is written to `dist/`. Vercel and GitHub Pages can serve it as a static site.

## A note on the question engine

The local deck is the dependable baseline. Wikipedia is treated as a source of fresh material, not as an oracle: summaries are filtered, a single claim may be mutated, and the card explains which source was used. That keeps the game useful when the network is slow, unavailable, or simply not worth the round-trip.
