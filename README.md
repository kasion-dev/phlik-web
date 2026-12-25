# Phlik Career — Web

Phlik Career on the web: AI help with resumes, interview practice and a career journal.
Same brand and backend (`kasion-ai-router`) as the mobile app. The mobile app is not published on Google Play,
so the site offers the web app only and links to no store.

**Live:** https://phlik.kasion.dev (Cloudflare Worker `phlik-web`)

## Features

- **Resume polish** — drop bullets → AI rewrites with ATS scoring + tone control
- **Interview prep** — role + industry → 8 likely questions with sample answers
- **Career journal** — 5-minute mood + event reflection, AI sees the pattern
- 4 languages: Thai · English · Spanish · Chinese (auto-detect on first load)
- Free during beta, no signup: 5 answers per visitor and 50 for all visitors together per UTC day.
  Then the page says in the visitor's language that it goes on tomorrow.
- Texts go to the AI provider (DeepSeek) and are not stored by us. The last 10 results per feature stay in the browser.

## Stack

- **Astro 5** static site, **Svelte 5** islands
- **Tailwind CSS** (CDN, dark-only)
- **Cloudflare Workers** (static assets)
- Talks to the `kasion-ai-router-prod` Worker (`/v1/public/phlik/*`)

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static dist/
npm run typecheck    # astro check
npm test             # texts, limits messages, safe output, no store links; Node 22.18 or newer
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
│   ├── Notice.svelte             # limit and error messages
│   └── LangPicker.svelte         # locale switcher
├── lib/
│   ├── ai_client.ts              # calls the gateway
│   ├── results.ts                # answers and error codes to text
│   ├── history.ts                # last 10 results per feature, localStorage
│   ├── render.ts                 # AI output to HTML and interview cards
│   └── i18n.ts                   # 4-language strings
└── pages/                        # Astro routes (one .astro per URL)
```

## Backend contract

No token, no secret in the browser. The gateway accepts these three calls from the address of
this site only; prompts, answer length and limits are fixed there (`ai-router`, `src/public/phlik.ts`).

```ts
POST /v1/public/phlik/resume     { lang, current_role, target_role, tone, bullets: string[] }
POST /v1/public/phlik/interview  { lang, role, industry, target_salary_min_thb, target_salary_max_thb }
POST /v1/public/phlik/journal    { lang, emotion, event }
→ 200 { "result": { ... } }      // shapes: src/lib/results.ts
→ 4xx/5xx { "error": "limit_address" | "limit_day" | "off_topic" | "invalid_input" | "unavailable" }
```

## Good to know

- To try the AI features locally run `ai-router` with your own DeepSeek key (`npm run dev` there) and
  start this site with `PUBLIC_AI_GATEWAY_URL=http://localhost:8787 npm run dev`. The live gateway refuses localhost.
- Publish the gateway first when both change: this site needs its `/v1/public/phlik/*` routes.
- Keep `workers_dev = true` in `wrangler.toml`: old posts link to the workers.dev address.

## Related

Each in its own repository:

- `ai-router` — backend Worker
- `phlik-career` — Flutter mobile app (same brand, more features; not on Google Play)
- `kasion-site` — Kasion landing
