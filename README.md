# Pathfind — College Discovery Platform

A frontend MVP for a college discovery and decision-making platform, built for the
**Frontend Engineer** track. Scope: **College Listing + Search**, **College Detail Page**,
and **Compare Colleges** — built deep rather than building all six features shallowly.

## Why these 3 features

Listing → Detail → Compare is one cohesive user journey: browse, inspect, decide. It's
also the journey Careers360 and Collegedunia (the reference sites) are actually built
around. Each feature exercises a different hard frontend problem on purpose:

- **Listing** → search UX, debounced input, filter state, pagination
- **Detail** → dynamic routing, tabbed information architecture
- **Compare** → cross-page state (Zustand + localStorage persistence), tabular UI

Predictor and Q&A were left out because they need real backend logic/datasets to be
honest implementations rather than decorative forms. Auth was left out because, on a
frontend track, wiring fake login screens has low signal compared to polishing the three
chosen flows end-to-end.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** This project was built in an environment with no internet access, so
> `npm install` has not been run or verified here. The code is standard Next.js 14 /
> React 18 / TypeScript / Tailwind — running `npm install` followed by `npm run dev`
> on a normal machine should work without modification. If you hit a dependency
> resolution issue, the most likely culprit is a version mismatch in `package.json`;
> pin `next` to `14.2.5` and `react`/`react-dom` to `18.3.x` as listed.

## Architecture

```
src/
  app/
    page.tsx                  → landing page
    colleges/page.tsx         → listing + search + filters + infinite scroll
    colleges/[id]/page.tsx    → detail page (overview / courses / placements / reviews)
    compare/page.tsx          → side-by-side comparison (2-3 colleges)
    layout.tsx, globals.css
  components/                 → reusable, presentation-focused UI
  lib/
    api.ts                    → simulated REST API (the one module to swap for a real backend)
    use-async.ts               → generic loading/error/data hook with stale-response guarding
    use-debounced-value.ts     → search input debounce
    compare-store.ts           → Zustand store (persisted) for cross-page compare selection
    format.ts                  → currency formatting, classnames helper
  types/college.ts             → shared domain types
public/data/colleges.json      → mock dataset (12 colleges, realistic fields)
```

### Why a fake API layer instead of importing JSON directly

`lib/api.ts` is the single seam between "frontend" and "backend." Every function
(`fetchColleges`, `fetchCollegeById`, `fetchCollegesByIds`, `fetchFacets`) is `async`,
adds artificial network latency, and does filtering/sorting/pagination over the dataset
the way a real `GET /api/colleges?query=&state=&page=` endpoint would. No component
ever filters or paginates data itself — they all go through this layer and handle
`loading` / `error` / `success` / `empty` exactly as they would against a live backend.

**This means swapping mock data for a real backend later means changing only this file.**
Nothing else in the app needs to change. That was the explicit goal in the assignment
brief: avoid hardcoded frontend-only implementations.

### State handling patterns

- **`useAsync`**: generic hook wrapping any async fetcher with `status`
  (`idle | loading | success | error`), `data`, `error`, and `refetch`. Includes a
  request-id guard so that if filters change quickly, a slow stale response can't
  overwrite a newer one — a real race condition in search UIs that's easy to miss.
- **Debounced search**: the search input doesn't trigger a fetch on every keystroke;
  it waits 300ms after the user stops typing.
- **Infinite scroll**: implemented with `IntersectionObserver` on a sentinel div, with
  a manual "Load more" button as a fallback/accessible alternative (not everyone wants
  scroll-triggered loading, and observers can be flaky on some devices).
- **Compare state**: lives in a Zustand store persisted to `localStorage`, so a
  selection made on the listing page survives navigation to `/compare` and a page
  refresh. Capped at 3 colleges, enforced both in the store and in the UI (disabled
  checkboxes once the cap is hit, with a clear label explaining why).

### Design decisions

- Tailwind with a small custom token set (`ink-*` for neutrals, `brand-*` for the
  primary action color, `signal-*` for good/warn/bad states) instead of default grays —
  keeps every screen visually consistent without a component library.
  
- Loading states are real skeletons shaped like the content they replace, not spinners —
  reduces layout shift and reads as more "production" than a centered spinner.

- Empty and error states explain what happened and offer a specific next action
  (reset filters, retry, browse) rather than a generic "Something went wrong."

## Known limitations (by design, given scope)

- Data is static JSON, not a real database — but the access pattern is API-shaped so a
  real backend can be dropped in by rewriting only `lib/api.ts`.
- No auth — "Add to compare" and saved state live in `localStorage`, not a user account.
- No SSR/ISR for college pages — everything is client-rendered for simplicity given the
  fake API; in a real backend-connected version, `colleges/[id]/page.tsx` would become
  a server component fetching directly from the database.

## If I had another day

- Server-side rendering for the detail page (better SEO, faster first paint)
- URL-synced filter state (`?state=Karnataka&maxFees=500000`) so searches are shareable
- Virtualized list for the college grid if the dataset grew to hundreds of entries
