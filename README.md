<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-2D9CDB?style=for-the-badge" alt="version" />
  <img src="https://img.shields.io/badge/Next.js-14.2.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="next" />
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="react" />
  <img src="https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="ts" />
  <img src="https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="py" />
  <img src="https://img.shields.io/badge/Zero--Backend-00C853?style=for-the-badge&logo=databricks&logoColor=white" alt="zero-backend" />
</p>

<h1 align="center">Soul-Abhi · DSA Path</h1>

<p align="center">
  <b>A 30-day LeetCode roadmap &amp; topic-wise tracker — solve day-by-day, mark as you go, progress saved right in your browser.</b>
</p>

<p align="center">
  <i>150 curated problems across 30 days · 143 more across 11 topic tracks · 293 total · no account, no server.</i>
</p>

---

## Why this exists

DSA preparation typically fails on two fronts: not knowing what to solve next, and losing track of what has already been done. This application addresses both from a single screen — a structured 30-day plan plus a topic drill-down, with a checkbox that works offline, on the user's own machine.

> Built for the grind. Progress is stored locally · no account · no backend.

## Features

| Feature | Description |
|---------|-------------|
| 30-Day Roadmap | Six themed weeks, five problems per day, in a deliberate learning order. |
| Topic Tracks | Eleven focused tracks (Trees, Graphs, DP, Tries, and more) for targeted practice. |
| One-Tap Progress | Select *Mark* to mark a problem solved; it is struck through and dimmed. Select again to revert. |
| Local-First | All state persists in `localStorage`. Close the tab and return — progress remains. |
| Light / Dark | A monochrome interface that toggles with a button and remembers the choice. |
| Live Progress | Per-day, per-topic, and overall completion bars update instantly. |
| Deep Links | Every card links directly to its LeetCode problem in a new tab. |
| Zero Backend | A static Next.js application — deploy anywhere, own your data. |

## Tech Stack

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-App%20Router-black?logo=nextdotjs&logoColor=white" alt="next-app-router" />
  <img src="https://img.shields.io/badge/React%2018-Client%20Components-61DAFB?logo=react&logoColor=black" alt="react18" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="ts-strict" />
  <img src="https://img.shields.io/badge/CSS-Variables%20%2F%20Theming-663399?logo=css3&logoColor=white" alt="css" />
  <img src="https://img.shields.io/badge/Web%20Storage-localStorage-FFCA28?logo=html5&logoColor=black" alt="storage" />
  <img src="https://img.shields.io/badge/Python-Data%20Pipeline-3776AB?logo=python&logoColor=white" alt="py-pipeline" />
</p>

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router, `reactStrictMode`)
- **UI:** React 18 + TypeScript 5 (strict mode)
- **Styling:** Hand-rolled CSS with custom properties for light/dark theming
- **State:** React hooks + `localStorage` (no external state library)
- **Data:** Python generator (`gen_data.py`) -> typed `data/questions.ts`

## UI at a glance

The interface is intentionally minimal and monochrome — a sticky header with a live progress bar, a hero section, a tab switcher, and a responsive grid of problem cards.

```
┌────────────────────────────────────────────────────────────┐
│  Soul-Abhi   DSA PATH       12 / 293 solved · 4%   [Dark]  │
│  ▓░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░      │
├────────────────────────────────────────────────────────────┤
│  30-Day DSA Roadmap                                        │
│  [ Roadmap · 30 Days ]  [ By Topic ]                       │
│                                                            │
│  WEEK 1 — ARRAYS & HASHING                                 │
│  Day 1   3/5  ▓▓▓▓░░                                       │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ #217  Easy  │ │ #242  Easy  │ │ #1    Easy  │  ...      │
│  │ Contains …  │ │ Valid Anag… │ │ Two Sum     │           │
│  │ Open   Mark │ │ Open   Mark │ │ Open   Mark │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
└────────────────────────────────────────────────────────────┘
```

Solved cards switch to a solid fill with a struck-through title, providing immediate visual confirmation of progress.

## Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- *(Optional)* Python 3, if the problem dataset needs to be regenerated

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
#  -> open http://localhost:3000

# 3. Build for production
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## The 30-Day Roadmap

Six themed weeks, twenty-five problems each — **150 problems total**.

| Week | Theme | Problems |
|------|-------|---------:|
| 1 | Arrays & Hashing | 25 |
| 2 | Two Pointers + Sliding Window | 25 |
| 3 | Binary Search | 25 |
| 4 | Strings + Recursion + Backtracking | 25 |
| 5 | Linked List | 25 |
| 6 | Stack + Queue | 25 |
| **Total** | **Roadmap total** | **150** |

## Topic Tracks

After the roadmap, continue with **11 focused tracks** — **143 problems**.

| # | Track | Problems |
|---|-------|---------:|
| 1 | Trees | 29 |
| 2 | Graphs | 20 |
| 3 | Dynamic Programming | 20 |
| 4 | Advanced | 16 |
| 5 | Heaps | 10 |
| 6 | Greedy | 10 |
| 7 | Math | 10 |
| 8 | Tries | 8 |
| 9 | Bit Manipulation | 8 |
| 10 | Segment Tree / Fenwick Tree | 6 |
| 11 | Union Find (DSU) | 6 |
| **Total** | **Topics total** | **143** |

## Project Structure

```text
leetcodepath/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # The full tracker (client component)
│   └── globals.css       # Monochrome theming via CSS variables
├── data/
│   └── questions.ts      # AUTO-GENERATED problem dataset (typed)
├── gen_data.py           # Python generator -> data/questions.ts
├── lc_all.json           # LeetCode problem API dump (gitignored)
├── next.config.mjs       # Next.js config (reactStrictMode)
├── tsconfig.json         # Strict TypeScript
└── package.json
```

## Data Pipeline

The problem list is generated rather than maintained by hand:

1. `lc_all.json` holds a raw LeetCode problem dump.
2. `gen_data.py` maps problem IDs to titles, slugs, and difficulty, then builds the **roadmap** (weeks -> days -> questions) and **topics** (track -> questions) structures.
3. It writes a fully typed `data/questions.ts` containing `roadmap`, `topics`, and the `TOTAL_ROADMAP` / `TOTAL_TOPICS` constants.

```bash
# Regenerate the dataset after editing gen_data.py
python3 gen_data.py
```

> `lc_all.json` and `gen_data.py` are gitignored, so the heavy raw dump is never committed — only the generated `data/questions.ts` ships.

## Progress & Storage

- Solved problems are stored under the `soul-abhi:solved:v1` localStorage key.
- Theme selection is stored under `soul-abhi:theme:v1`.
- **Reset** in the header clears the solved history (with confirmation).
- No network calls, no analytics, no accounts — only the user and the problems.

## Accounts & Sync (optional backend)

Progress is still localStorage-first, but the app can sync to a per-user account
backed by **Neon Postgres**. When signed in, every "Mark" is written to your
account; when signed out, it falls back to the browser.

### Setup

1. Install deps: `npm install`
2. Create `.env.local` (git-ignored) with:
   ```
   DATABASE_URL=postgresql://USER:PASS@HOST/neondb?sslmode=require
   JWT_SECRET=<openssl rand -base64 48>
   ```
   A ready-to-edit template is in `.env.example`.
3. Provision the schema (or apply `db/schema.sql` manually):
   ```sql
   -- users(id uuid pk, email unique, password_hash, timestamps)
   -- user_progress(user_id fk, question_id int, solved, attempts, last_solved_at)
   ```

### How it works

- **Auth:** email + password. Passwords are hashed with bcrypt (cost 12); the
  session is a JWT in an `httpOnly`, `SameSite=Lax`, secure cookie.
- **CSRF:** mutations (`/api/progress`) require an `X-CSRF-Token` header that
  matches a claim embedded in the session JWT — never a readable cookie.
- **Schema (`db/schema.sql`):** `users` + `user_progress` keyed on each
  problem's stable `id`, recording solved / attempts / last-solved per user.
  Day- and topic-level completion are derived by aggregating against the static
  `roadmap` / `topics` data.
- **Security:** all SQL is parameterized, inputs validated with `zod`, auth
  routes are rate-limited, and `next.config.mjs` sets CSP / `X-Frame-Options` /
  `X-Content-Type-Options` / `Referrer-Policy`.

### API

| Method | Route | Auth | Purpose |
|--------|-------|------|---------|
| POST | `/api/auth/signup` | – | create account, set session |
| POST | `/api/auth/login` | – | authenticate, set session |
| POST | `/api/auth/logout` | – | clear session |
| GET | `/api/auth/me` | cookie | current user + CSRF token |
| GET | `/api/progress` | cookie | your solved map |
| POST | `/api/progress` | cookie + CSRF | mark one problem |
| POST | `/api/progress/bulk` | cookie + CSRF | sync many at once |

## Contributing

This is a personal tracker, but improvements are welcome:

1. Fork and clone the repository.
2. Edit `gen_data.py` to adjust the problem mix (or the `roadmap` / `topics` lists).
3. Run `python3 gen_data.py` to regenerate `data/questions.ts`.
4. Run `npm run dev` to preview, then open a pull request.

## License

No license file is currently attached to this repository. If you intend to reuse or adapt it, add a license or contact the author first.

---

<p align="center">
  <b>Soul-Abhi</b> · built for the grind · progress stored locally, nowhere else.
</p>
