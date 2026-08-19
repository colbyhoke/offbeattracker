# Offbeat Wellness — The Collective

A habit companion for the OBW Collective. Members check in on practices Rachael
assigns plus their own; Rachael sees only what each member chooses to share.

**This is a prototype.** All data lives in memory and resets on reload. There is
no login and no database yet — the point is to settle how it *feels* before
building the real thing.

## Run it locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

Any one of these works. Vercel auto-detects Vite; no configuration needed.

**Drag and drop** — run `npm run build`, then drag the `dist` folder onto
https://vercel.com/new

**CLI**
```bash
npm i -g vercel
vercel        # preview URL
vercel --prod # production URL
```

**Git** — push this folder to a GitHub repo, then Import Project on Vercel.

## Changing the colours

Every colour in the app traces back to three tokens at the top of
`src/App.jsx`, under `BRAND TOKENS`. There are two sets — one for Dusk (dark)
and one for Daylight (light). Nothing is hardcoded anywhere else.

- `--accent`    practices Rachael assigned; "tended it"; primary buttons
- `--accent-2`  the member's own practices; "not today"
- `--accent-3`  highlights; "a version of it"; uploaded files

## What's real and what isn't

Working: check-ins, the rhythm ribbons, capacity sorting, per-practice privacy
toggles, adding your own practice, assigning practices, adding library entries,
sending a note, light/dark.

Not yet real: logins, persistence, actual file uploads, notifications.

## Files

```
index.html        page shell, favicon, mobile web-app meta
src/main.jsx      entry point
src/base.css      reset + the ten layout utilities the app uses
src/App.jsx       the whole app: styles, mock data, and all views
```
