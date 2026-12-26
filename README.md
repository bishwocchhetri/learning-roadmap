# Learning Roadmap — Progress Tracker

A minimal, monochrome progress tracker for the **Dec 2026 → Jun 2027 Learning Roadmap** (Python backend + applied ML).

Built as a zero-dependency static site — plain HTML, CSS and JavaScript. No build step, no framework.

## Live

- **Vercel:** https://learning-roadmap-sage.vercel.app
- **GitHub:** https://github.com/bishwocchhetri/learning-roadmap

## What it does

- Breaks the roadmap into **11 stages / 76 checkable items** — setup habits, languages, CS core (with all 12 DSA patterns), backend, databases, frontend, AI/ML, DevOps, interview prep, career and the six-month map.
- **Pre-checks the `DONE` items** from the roadmap (17 items) so progress starts from where you actually are. `Reset` clears everything.
- Shows overall progress, per-stage progress, and how many `FOCUS` items are left.
- Includes the weekly time budget, the "if you fall behind" cut order, and the self-check questions.
- Saves progress in `localStorage` — no account, no backend. Collapsed/expanded sections are remembered too.
- Monochrome UI with subtle effects only: soft glows, blur, hover lift, animated checks, scroll reveals, shimmer bar.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell (hero, controls, cards, footer) |
| `styles.css` | All styling and effects |
| `data.js` | Roadmap content transcribed from the PDF |
| `app.js` | Rendering, progress math, localStorage, interactions |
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
