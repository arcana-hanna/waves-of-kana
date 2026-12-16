# Waves of Kana
Offline-capable kana trainer: learn kana in small groups and get real words from the very first lesson. Words only appear once all their kana are learned. Handwriting is checked automatically against KanjiVG stroke data.

## Deploy (one-time)
1. Push this repo to GitHub (branch `main`).
2. Repo **Settings → Pages → Source: GitHub Actions**.

Every push then builds the stroke data from KanjiVG and publishes the site. No local setup needed.

## Attribution
Stroke data comes from [KanjiVG](https://kanjivg.tagaini.net) © Ulrich Apel, licensed CC BY-SA 3.0. The generated `strokes.json` is a derivative and carries the same licence.

## Motivation
Daily streak, 12 badges, 1–3 star session summaries, wave-race best score and optional sound. All stored in `localStorage` with the rest of the progress.

## Drawing check
Settings → Drawing check: Beginner (default), Normal, Strict. Accidental taps are ignored, wobble is smoothed, and a stroke the pen split in two is rejoined before checking.

## Code layout
`public/js/*.js` are plain scripts loaded in order from `index.html` (they share one global scope, no bundler):
`data` (kana, words, stories) · `state` (saved progress, settings) · `motivation` (streak, freeze, badges, milestones, kana map, look-alikes) · `helpers` · `checker` (stroke recognition, pure and testable) · `pad` (drawing canvas, stroke animation) · `nav` (home, path, You, Read) · `lesson` · `answers` (typing, sentences, quizzes) · `practice` · `session` · `write` (writing screen) · `debug` (feedback tool) · `boot`.

## Streak freeze
One freeze covers a single missed day. After it is used it recharges over 3 days.

## Recognition feedback (developer)
You → Developer → turn on "Ask after each kana check". After every single-kana check, tap whether it should have passed, optionally rate the drawing (Messy / OK / Neat), and if the checker was wrong say why (stroke count, shape, direction, position, order, look-alike, short stroke) and which strokes. "Live per-stroke colours" colours each stroke as soon as you lift the pen. Export the file and drop it in `tests/fixtures/`.

## Tests
`node tests/run.js` runs the checker against generated drawings (perfect, resized, jittery, stray tap, split stroke, reversed stroke, wrong kana) for all three strictness levels, then replays every labelled fixture. It uses `public/strokes.json` when present, otherwise a small synthetic set. CI runs it as an advisory step.
