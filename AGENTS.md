# Rules for every AI model working in this repo

Paste or point your AI tool at this file before asking it to change anything.

## What this is

A TSA Webmaster competition entry: an AI learning portal for high school students (grades 9-12).
Static site: Vite + React + JavaScript (JSX) + Tailwind CSS v4 + React Router. No backend.

## Commands

- `npm install` once, then `npm run dev` to work
- `npm test` and `npm run build` must both pass before opening a PR

## Where things go

| Path | What | Who edits |
|---|---|---|
| `src/modules/prompt-engineering/` | Prompt Engineering lessons (`content.js`, `PromptLab.jsx`) | prompt engineering owner |
| `src/modules/concepts/` | AI Fundamentals lessons (`content.js`, `NextWordDemo.jsx`) | concepts owner |
| `src/modules/ethics/` | Ethical AI lessons | ethics owner |
| `src/pages/Start.jsx`, `src/game.js`, `src/profile.js` | Start page, AI models, trophies, ranks | start page owner |
| `src/pages/LearnHub.jsx` | Folder-style learning hub | learn hub owner |
| `src/progress/` | XP, levels, badges | gamification owner |
| `src/pages/References.jsx` | Sources (required by TSA) | everyone adds their sources |
| `src/components/` (except `reactbits/`; includes `PageBackground.jsx`, the per-page React Bits backgrounds (Flux Lines, Topography, Particles)), `src/index.css`, `src/palette.js`, `src/site.js`, `src/types.js`, `src/App.jsx`, `src/pages/Learn.jsx` | Shared shell | change only in a dedicated PR the whole team agrees to |

Stay inside your own folder. If your task seems to need a shared-file change, stop and ask the team.

## Adding a lesson

1. Add one entry to the list in your module's `content.js`: `id`, `title`, `xp`, `blocks` (headings, paragraphs, lists, notes), a `quiz` of 3 questions and the `sources` keys it relies on.
2. If a lesson uses new sources, add them to `src/sources.js` (APA 7). The References page prints them automatically.

That is all: routing, page title, the "Mark complete" button, XP, badges and credits work automatically. Each correct quiz answer pays credits once (see `CREDITS` in `src/game.js`). Answer order is shuffled on every visit; `answer` is the index of the right option in the list you wrote.
Never rename a lesson `id` once merged; it is the saved-progress key. `npm test` checks every quiz and every source key.

## Hard rules

- **No accounts, logins, passwords or backend.** Progress is saved with the existing store in `src/progress/`. Do not write to `localStorage` anywhere else; new saved state goes through `createPersisted` in `src/lib/persisted.js` (see `src/profile.js`).
- **No names, school, city or state anywhere** (pages, images, alt text, comments, metadata). TSA allows the team ID only.
- **No new npm dependencies** without team agreement. If one is added, also list it in `References.jsx`.
- **Colors and fonts come from `src/index.css` tokens** (`bg-brand`, `text-muted`, `bg-card`...). No hex codes or new fonts in components (React Bits props that need real color strings use `src/palette.js`, which mirrors the tokens).
- **Check React Bits first** (https://reactbits.dev) for any UI component or animation. Copied components live in `src/components/reactbits/` next to their `LICENSE.md`; list each one in `References.jsx`.
- **Reuse** `.btn`, `.card`, `.prose-lesson` and `ProgressBar` before creating anything similar.
- **Every fact gets a source** added to `References.jsx` in the team's citation style. No invented statistics, quotes or links.
- **Every image is original or cited.** No copyrighted images, logos or music without written permission.
- **Must work on a phone** (375px wide) and with keyboard only. Images need `alt` text.
- **No API keys in the code**, and no calls to paid AI APIs.
- English only. No broken links.

## Pull requests

- One section per PR, small enough to review in ten minutes.
- Fill in the AI log in the PR template honestly; it feeds the required TSA AI Reflection form.
- Someone else reviews and merges. You must be able to explain your own code out loud: the interview scores it.
