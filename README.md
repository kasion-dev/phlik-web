# Phlik Career — Web

Phlik Career on the web: AI help with resumes, interview practice and a career journal.
Same brand and backend (`kasion-ai-router`) as the mobile app. The mobile app is not published on Google Play,
so the site offers the web app only and links to no store.

**Live:** https://phlik.kasion.dev (Cloudflare Worker `phlik-web`)

## Features

- **Resume polish** — drop bullets → AI rewrites with ATS scoring + tone control
- **Interview prep** — role + industry → 20 likely questions with sample answers
- **Career journal** — 5-minute mood + event reflection, AI sees the pattern
- 4 languages: Thai · English · Spanish · Chinese (auto-detect on first load)
- Free during beta, no signup required

## Stack

- **Astro 5** static site, **Svelte 5** islands
- **Tailwind CSS** (CDN, dark-only)
- **Cloudflare Workers** (static assets)
- Talks to `kasion-ai-router` Worker (`/v1/invoke`)

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static dist/
npm run typecheck    # astro check
npm test             # no store links or mobile-app texts in src/
```

## Deploy

By hand. Wrangler is not a dependency here, so `npm run deploy` works only with a global one. Needs Node 22 (`nvm use 22`):

```bash
npm run build && npx wrangler@4 deploy
```

## Settings

`PUBLIC_AI_GATEWAY_URL` (optional, in `.env`): address of the AI gateway, read at build time. Without it the site calls the production gateway. For a local gateway use `http://localhost:8787`.

## Layout

```
src/
├── layouts/Layout.astro          # shell, header, footer, theme
├── components/
│   ├── ResumePolisher.svelte     # /resume island
│   ├── InterviewPrep.svelte      # /interview island
│   ├── Journal.svelte            # /journal island
│   ├── HistoryPanel.svelte       # reopen past results
│   └── LangPicker.svelte         # locale switcher
├── lib/
│   ├── ai_client.ts              # /v1/invoke wrapper
│   ├── identity.ts               # localStorage UUID + dev token
│   ├── history.ts                # last 10 results per feature, localStorage
│   ├── render.ts                 # AI output to HTML and interview cards
│   └── i18n.ts                   # 4-language strings
└── pages/                        # Astro routes (one .astro per URL)
```

## Backend contract

Mirrors the Flutter app so the same gateway prompts run for both.

```ts
POST /v1/invoke
Authorization: Bearer dev-<userId>-<tier>      // development token
{
  "app_id": "phlik_career",
  "task":   "resume_polish" | "interview_prep" | "mood_reflect",
  "input":  { ... },
  "session_id": "<optional HMAC-scoped id>"
}
```

## Good to know

- The production gateway is configured to refuse development tokens and this site has no sign-in yet, so test the AI features against a local gateway.
- The gateway answers browsers only from a fixed list of addresses. Locally that is port 4321, so stop whatever else uses it if Astro picks another port.
- Keep `workers_dev = true` in `wrangler.toml`: old posts link to the workers.dev address.

## Related

In the same local `kasion` folder, each in its own repository:

- `packages/ai-router` — backend Worker
- `apps/phlik_career` — Flutter mobile app (same brand, more features; not on Google Play)
- `kasion-site` — Kasion landing
