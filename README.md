# Beacon — Student Learning Hub (Next.js)

Next.js 16.4.5 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · TypeScript · Jest · Playwright.
Versions follow the project's `versions.txt` report. `firebase`, `firebase-admin`, `@supabase/supabase-js`
and `@supabase/ssr` are declared but **not wired yet** — the UI still runs on demo data and browser storage.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm test           # jest (unit tests)
npm run typecheck
npm run lint
npm run test:e2e   # playwright smoke test (needs: npx playwright install chromium)
```

## Structure

```
src/app/layout.tsx        root layout: lang/dir from the locale cookie, self-hosted fonts
src/app/(app)/layout.tsx  ONE persistent shell (header, sidebar, search) for all pages
src/app/(app)/**/page.tsx server pages with `metadata`, each rendering a client view
src/views/*               the page UIs (client components)
src/components/layout/PageHero.tsx   shared banner used by all "student" pages
src/components/student/kit.tsx       StudentPage, Panel, ItemCard, PillTabs, StatCard ...
src/lib/router.tsx        Link / useNavigate / useAppSearch on top of next/navigation
public/img/*.webp         pre-sized avatar, logo and search artwork
```

## What changed vs. the Lovable / TanStack Start prototype

- TanStack Start → Next.js App Router (all 26 routes, dynamic `courses/[courseId]` and
  `cv-builder/preview/[templateId]` return real 404s via `notFound()`; `?task=`, `?action=new`, `?section=` still work).
- Unified design: every student page (Skills, Career, Achievements, Wellbeing, Support, Planner, Resources,
  For You, Profile, Onboarding, Course detail) now uses `PageHero` + shared card/filter components, same spacing and heading scale.
- Images: 3.5 MB of PNG/JPG → pre-sized WebP; the 2000×2000 avatar (loaded on every page) is now a 7 KB file;
  hero artwork uses `next/image` (AVIF/WebP, `sizes`); the dashboard hero is `priority` and no longer fades in from opacity 0.
- Search dialog: artwork is no longer `loading="lazy"`; it is preloaded on idle and on hover/focus of the search button.
- Locale and sidebar state are stored in cookies and read on the server → no LTR→RTL flash for Arabic users.
- Fonts are self-hosted (`@fontsource`) instead of a render-blocking Google Fonts stylesheet; CV template fonts load only under `/cv-builder`.
- Header/sidebar/search no longer remount on navigation (shared route-group layout).

## Known follow-ups

- Two translation styles coexist: dictionary `t("key")` and inline `tx("English", "عربي")` (~350 calls). Migrate `tx` to the dictionary over time.
- Skills, Achievements and Career now persist in this browser (`localStorage`: `beacon.skills.v1`, `beacon.challenges.v1`,
  `beacon.career.v1`) via `src/lib/persist.ts` + `src/components/student/useStudentState.ts`; merge/validation logic is in
  `src/lib/student-persist.ts` (unit-tested). Swap `usePersistentState` for a Firebase/Supabase-backed store when accounts exist.
  Other student pages (Planner, Wellbeing, Resources bookmarks …) are still in-memory.
- `react-hooks/set-state-in-effect` and `static-components` are warnings (not errors) in `eslint.config.mjs` — see the 24 warnings.

## Design audit

See `docs/STUDENT_UI_AUDIT.md` (per-module status with VERIFIED / PARTIAL / MISSING labels) and `HANDOFF.md`.
