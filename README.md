# Learning Roadmap — Progress Tracker

A minimal, monochrome progress tracker for the **Dec 2026 → Jun 2027 Learning Roadmap** (Python backend + applied ML).

Built as a zero-dependency static site — plain HTML, CSS and JavaScript. No build step, no framework.

## Live

- **Vercel:** https://learning-roadmap-sage.vercel.app
- **GitHub:** https://github.com/bishwocchhetri/learning-roadmap

## What it does

- Breaks the roadmap into **11 stages / 76 checkable items** — setup habits, languages, CS core (with all 12 DSA patterns), backend, databases, frontend, AI/ML, DevOps, interview prep, career and the six-month map.
- **Content comes only from the roadmap PDF** (`Learning-Roadmap-Dec2026-Jun2027.pdf`): every topic, status (`DONE` / `REVIEW` / `NEW` / `FOCUS`), note, "Done when" rule, resources line, the weekly time budget, the cut order and the self-check questions.
- **Pre-checks the `DONE` items** from the roadmap (17 items) so progress starts from where you actually are. `Reset` clears everything.
- Shows overall progress, per-stage progress, and how many `FOCUS` items are left.
- **Focus timer** (Pomodoro style): Focus 25 / Short break 5 / Long break 15, with start/pause/reset, a progress ring, a soft chime when a session ends, and automatic focus ↔ break switching.
  - Pick a topic from the roadmap and focus minutes are added to it. Tracked time shows on the item, in its stage header, and as "today" in the timer card.
  - The timer keeps running across reloads (it stores the end time), and the browser tab title shows the countdown while running.
- Saves progress and timer data in `localStorage` — no account, no backend.
- Monochrome UI with subtle effects only: soft glows, blur, hover lift, animated checks, scroll reveals, shimmer bar.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell (hero, timer, how-to, controls, cards, footer) |
| `styles.css` | All styling and effects |
| `data.js` | Roadmap content transcribed from the PDF |
| `app.js` | Rendering, progress math, focus timer, localStorage, interactions |
| `favicon.svg` | Icon |

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

Static site — Vercel serves the root folder directly:

```bash
vercel --prod
```

## Editing the roadmap

All content lives in `data.js`. Each item has:

```js
{ id: "unique-id", text: "Item text", status: ["DONE", "REVIEW", "NEW", "FOCUS"], note: "optional" }
```

- `DONE` items are checked by default on first visit.
- `FOCUS` items count toward the "focus left" stat.
- `note` renders as a small tag (e.g. `next`, `later`, `from March`).

Source: `Learning-Roadmap-Dec2026-Jun2027.pdf` · Generated 23 Dec 2026 · Bishwojit Chhetri
