# HANDOFF - Beacon student design prototype

Frontend-only UI/UX prototype. Authority: `BEACON_STUDENT_UIUX_PLAN.md`. Full traceability: `docs/STUDENT_UI_AUDIT.md`.

## Phase 01 visual pass - Weekly Planner

The first visual-consistency pass is complete in source:

- Planner now uses the shared Beacon banner language with the existing `courses-books.webp` illustration, waves, icon treatment and RTL-aware placement (matching TasksHero/NotesHero).
- The four generic Planner KPI cards were confirmed absent (no StatCard strip in current implementation). Conflict feedback remains in the weekly toolbar and session details.
- Both Planner dialogs (session details + new/edit session) now use the premium modal/header/body/footer pattern reused from the Notes and Tasks dialogs (bg-modal-wave, icon container, DialogPrimitive.Title/Description, styled inputs, consistent footer).
- Native form controls, validation feedback, scrolling, close controls and RTL/LTR text direction are preserved.
- The existing calendar, week navigation, filters, goals and session behavior remain unchanged.
- Added planner translation keys to i18n dictionary (planner.title, planner.subtitle, planner.heroAlt).

Modified:
- `src/views/planner.tsx` — replaced StudentPage/PageHero with new PlannerHero, updated dialogs to match NoteFormDialog quality
- `src/components/planner/PlannerHero.tsx` — new component matching TasksHero/NotesHero visual language
- `src/lib/i18n-dict.ts` — added planner translation keys (EN/AR)

Protected files were not changed: TasksHero, NotesHero, NoteFormDialog, TaskFormDialog, CV Builder and the global dialog implementation.

## Phase 02 visual pass - Planner bespoke illustration

- Replaced the reused `courses-books.webp` in the Planner hero with a bespoke `PlannerIllustration`
  (inline SVG weekly calendar with time blocks, today highlight, check marks, pencil accent) and
  `PlannerHeroWaves`, both token-driven and RTL-aware.
- Created `src/components/illustrations/PlannerArt.tsx`.
- Modified `src/components/planner/PlannerHero.tsx` to use the new illustration (removed incorrect
  `alt` prop on the SVG component).

## Phase 03 visual pass - Page-specific heroes for the remaining generic pages

The 11 student pages that still used the generic `StudentPage`/`PageHero` (icon + eyebrow + title
+ subtitle, no artwork) were given bespoke, page-specific hero sections so the whole student set
reads as one system.

Created:
- `src/components/illustrations/PageArt.tsx` — 11 inline-SVG illustrations (Skills, Career, Profile,
  Recommendations, Resources, Achievements, Support, Wellbeing, Wellbeing Assistant, Onboarding,
  Course Detail) + shared `PageHeroWaves`. All token-driven (`--primary`, `--tone-*`, `--illus-*`,
  `--border`, `--muted-foreground`, `--primary-foreground`) and `aria-hidden`.
- `src/components/layout/ArtHero.tsx` — reusable hero mirroring TasksHero/NotesHero exactly (same
  surface, waves, icon tile, eyebrow dash, type scale, artwork pinned end / dropped under on narrow,
  RTL mirroring) plus the same `flex min-w-0 flex-col gap-5` content wrapper `StudentPage` used.

Modified (switched `StudentPage` → `ArtHero` with matching artwork; eyebrow now from i18n keys):
- `src/views/skills.tsx` (SkillsArt)
- `src/views/career.tsx` (CareerArt)
- `src/views/profile.tsx` (ProfileArt)
- `src/views/recommendations.tsx` (RecommendationsArt)
- `src/views/resources.tsx` (ResourcesArt)
- `src/views/achievements.tsx` (AchievementsArt)
- `src/views/support.tsx` (SupportArt)
- `src/views/wellbeing.tsx` (WellbeingArt)
- `src/views/wellbeing-assistant.tsx` (AssistantArt)
- `src/views/onboarding.tsx` (OnboardingArt)
- `src/views/courses.courseId.tsx` (CourseArt, both not-found and workspace branches)
- `src/lib/i18n-dict.ts` — added `hero.*.eyebrow` / `hero.*.alt` keys (EN + AR)

Notes:
- `StudentPage` remains exported in `src/components/student/kit.tsx` but is now unused by views;
  left in place to avoid touching shared infrastructure (no lint/type error).
- No dialogs, routes, flows, product requirements or real functionality were changed.
- No commit, push, merge or deployment was performed.

## Verification status (latest — Phase 03)

All checks executed and passing:

- `npm run typecheck` ✓ PASS (0 errors)
- `npm run lint` ✓ PASS (0 errors, 26 pre-existing warnings only — unchanged count, all in projects.tsx/profile.tsx)
- `npm test` ✓ PASS (16 test suites, 109 tests passed)
- `npm run build` ✓ PASS (26 routes compiled, 26 static pages generated)
- Dev server smoke: `npm run dev -- --port 3100` — all 11 refined routes returned 200 OK
- Hero SVG render check: exactly 1 page-specific `viewBox="0 0 400 320"` SVG per refined page
- Mobile/RTL: `ArtHero` reuses the exact TasksHero/NotesHero responsive + `rtl:-scale-x-100` structure
  (verified at 390/768/1440 in the prior pass for that shared structure)

## Next visual consistency pass - Priority list (remaining / optional)

Pages already using bespoke heroes (no further work needed for consistency):
- Academic Tasks, Private Notes, Weekly Planner, Courses list, Learning Paths, Projects, Portfolio,
  CV Builder, Settings (minimal, intentional), and now all 11 Phase-03 pages.

Optional / lower priority:
1. Convert the remaining `.webp` raster heroes (Courses, Portfolio, Projects, Paths, CV) to
   inline-SVG token art for full thematic parity (not required — already page-specific).
2. Remove the now-unused `StudentPage` export from `src/components/student/kit.tsx` once no page
   references it.
3. Consider rendering the `hero.*.alt` i18n keys as `alt` text if a11y tooling requires it
   (currently decorative/`aria-hidden`, matching NotesHero).

These are polish items, not consistency blockers.
## Phase 04 visual pass - Internal layouts, dialogs & UI quality (this pass)

Second consistency pass focused on internal composition, dialogs and KPI hygiene (heroes untouched).

Created:
- `src/components/ui/premium-dialog.tsx` — composable premium dialog set (rounded-[2rem],
  `bg-navy/45 backdrop-blur-sm`, `bg-modal-wave` header + icon tile, scroll-safe body, styled footer)
  mirroring NoteFormDialog/TaskFormDialog. Does NOT modify the shared `ui/dialog.tsx`.

Modified:
- `src/views/skills.tsx` — removed unapproved 4-card StatCard KPI strip (info already in "Biggest
  gaps" panel); converted self-assessment dialog to premium.
- `src/views/wellbeing.tsx` — removed unapproved 4-card StatCard KPI strip (info already in check-in /
  week / self-care / journal panels); removed now-unused trend/moodTrend/icons.
- `src/views/recommendations.tsx` — premium review dialog.
- `src/views/resources.tsx` — premium preview dialog.
- `src/views/achievements.tsx` — premium challenge + celebration dialogs (gamification StatCard strip
  KEPT — explicitly approved by plan row 15).
- `src/views/courses.courseId.tsx` — premium topic dialog.

Preserved: all heroes (ArtHero/PageArt/PlannerHero/PlannerArt), all `.webp` artwork, CV templates,
`NoteFormDialog`/`TaskFormDialog`, shared `ui/dialog.tsx`, router/layout/navigation/tokens, Dashboard.
No routes/flows/features changed. No commit/push/deploy.

Verification (Phase 04, actually executed):
- `npm run typecheck` ✓ 0 errors
- `npm run lint` ✓ 0 errors, 26 pre-existing warnings (unchanged)
- `npm test` ✓ 16 suites / 109 tests
- `npm run build` ✓ 26 static pages
- Dev server on 3100 ✓ 200 OK
- Playwright (chromium + deps installed): dialog probe before (radius 12.25px, no blur, no wave) vs
  after (radius 28px, max-h 872px, overflow hidden, navy/0.45 + blur(8px), wave present, 1 close);
  cross-viewport/locale sweep 390/768/1440 × EN/AR over Skills/Recommendations/Resources/Course/
  Achievements dialogs — no overflow, no clipped modals, no page errors, RTL confirmed;
  StatCard-absence confirmed on Skills + Wellbeing.

Remaining (optional, not blockers): shared `ui/dialog.tsx` still generic (approved pages use it —
left untouched); unused `StudentPage` export in kit.tsx. Recommended next: run `npm run test:e2e`
against a prod build on port 3000; capture human before/after screenshots for Skills/Wellbeing.

## Phase 05 visual pass - Final QA & consistency completion (this pass)

Final verification + smallest-safe fixes. No redesign, no new features.

Migrations (presentation-only, logic/fields/validation preserved):
- `src/components/projects/ProjectDetailDialog.tsx` → PremiumDialog (header/body/footer).
- `src/views/portfolio.tsx` → PremiumDialogContent (custom navy `bg-search-header` header preserved,
  Radix Title/Description + single close, scroll-safe body).
- `src/views/learning-paths.tsx` → PremiumDialog + PremiumDialogHeader (MapIcon) + Body.
- `src/views/settings.tsx` → PremiumDialog + PremiumDialogHeader (UserRound) + Body (form intact).

Defect fix:
- `src/components/illustrations/PlannerArt.tsx` — duplicate React key warning (`["S","M","T","W","T","F","S"]`
  used `key={d}`; "S"/"T" repeat) → `key={`${d}-${i}`}`. Visual output identical.

Preserved: all heroes (TasksHero/NotesHero/CoursesHero/ProjectsHero/PortfolioHero/PathsHero/CvHero/
ArtHero/PageArt/PlannerHero/PlannerArt), all `.webp`, all 8 CV templates, NoteFormDialog/TaskFormDialog,
global `ui/dialog.tsx`, router/layout/navigation/tokens, Dashboard. No routes/flows/features changed.
No commit/push/deploy. Dev preview kept on port 3100.

Verification (Phase 05, actually executed):
- `npm run typecheck` ✓ 0 errors
- `npm run lint` ✓ 0 errors, 26 pre-existing warnings (unchanged)
- `npm test` ✓ 16 suites / 109 tests
- `npm run build` ✓ 26 static pages
- `npx playwright test` (e2e, port 3000) ✓ 10/10 passed (run before + after fixes)
- Custom Playwright sweep 390/768/1440 × EN/AR over 20 routes: 0 issues (no overflow, no broken imgs,
  h1 present, dir correct, no page/console/hydration errors)
- Dialog probes post-fix: radius 28px, max-h 872px, overflow hidden, navy/0.45 + blur(8px), 1 close
- Screenshots: `qa-artifacts/` (24 PNGs, EN+AR pages + skills dialog). NOTE: model cannot view images;
  captured for human review only.

Remaining (non-blocking): shared `ui/dialog.tsx` still generic (unused by primary dialogs now);
unused `StudentPage` export. Next: human sign-off of `qa-artifacts/*.png`.

## Phase 06 - Final QA & GitHub integration handoff (this pass)

- Ran full QA gates: typecheck ✓ 0 errors; lint ✓ 0 errors/26 pre-existing warnings; test ✓ 109/109;
  build ✓ 26 pages; e2e ✓ 10/10.
- Added SiteFooter (header-matched `bg-navy-deep`) across all pages (mounted in AppShell).
- Created `docs/DESIGN_INTEGRATION_HANDOFF.md` (full integration reference).
- Git: design folder had NO git/remote. Initialized repo, created branch `beacon-design-handoff`,
  committed approved files only (260 files; excluded node_modules/.next/out/.swc/qa-artifacts/.env).
  Commit SHA: d089d3b4cb3a0009989f1a3676a30f3c1db198dd.
- PUSH BLOCKED: no design remote / no separate design GitHub repo exists (only functional
  amjedpaper-arch/Beacon, which must not be used). Auth valid; blocker is missing design repo.
- Screenshots: qa-artifacts/final-*.png (13, EN+AR+mobile). Not visually inspected by model.
- Next: add design repo as origin, `git push -u origin beacon-design-handoff`.
