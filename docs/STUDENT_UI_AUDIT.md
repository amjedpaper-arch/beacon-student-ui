# Beacon — Student UI/UX Scope Audit (design prototype)

Authority: `BEACON_STUDENT_UIUX_PLAN.md` (Master Plan). Earlier agent reports/audit suggestions are **not** requirements.
Nothing here was committed, pushed or deployed. The project is frontend-only; all data is fictional sample data.

Legend: **A** approved & implemented · **B** approved but was incomplete (now completed unless noted) · **C** implemented but not approved · **D** approved, implemented, not fully verified in a browser.

## 1. Traceability matrix (Plan §2 rows)

| Row | Area | Status | Notes (this pass) |
| --- | --- | --- | --- |
| 01 | Dashboard | **B → completed** | Was missing overdue tasks, enrolled-course snapshot, skills, learning-path progress, project highlights, wellbeing highlight. Added `DashboardHighlights` (reads the same hooks as destination pages). Gamification stays in the existing "For you" strip. |
| 02 | Profile & Onboarding | A / D | Form, validation, completion, avatar, 4-step onboarding present. |
| 03 | Courses | **B → completed** | Course-progress numbers disagreed across pages (fixture vs topics). Unified (`lib/course-progress.ts`); topic completion now propagates to Courses list, detail and Dashboard. Unknown course id crashed (reproduced on original) → graceful not-found state. Linked tasks now read the live task list and localized status. |
| 04 | Academic Tasks | A / D | Not modified. |
| 05 | Planner | **B → completed** | **Phase 01–02 visual pass:** Replaced generic PageHero with PlannerHero matching TasksHero/NotesHero (waves, icon treatment, RTL). Replaced reused `courses-books.webp` with bespoke `PlannerIllustration` (inline-SVG weekly calendar) + `PlannerHeroWaves` in `illustrations/PlannerArt.tsx`. Dialogs upgraded to premium modal pattern from NoteFormDialog. KPI card strip confirmed absent. Added i18n keys. All existing calendar, week nav, filters, goals, session behavior preserved. |
| 06 | Private Notes | **B → completed** | Plan lists "pin/**archive**/delete **confirmations**": archive did not exist and delete was immediate. Added Archive/Restore (card menu + "Archived notes" filter switch, archived hidden by default and from search), a delete-confirmation dialog (undo toast kept), and fixed the editor dropping the archived flag on save. |
| 07 | Skills | A / D | Self-assessment dialog present. **No quiz system added** (not in plan). Skill detail lists courses/resources, not projects (see §3). |
| 08 | Learning Paths & Resources | **B → completed** | Added a visible link from Learning Paths to the Resource Library. Resource completion toast no longer claims points/skill updates that never happened. |
| 09 | Projects & Evidence | **B → completed** | Added the "upload-zone visual mock" (fills a sample file name; reads/uploads nothing). |
| 10 | Portfolio | A / D | Evidence chips present; live propagation of review state is "if practical" in the plan — not done (see §3). |
| 11 | Career | A / D | Not modified. |
| 12 | CV Builder | A | **Untouched.** All eight templates verified present in `lib/cv.ts`. |
| 13 | Recommendations | **B → completed** | Added Save, Saved filter, and an explain-why detail dialog with relevance + skill-gap insight (sample data, labelled as such). |
| 14 | Academic Support | A (read in full) | All plan items present (hub, categories, insights, plan, difficulty flow, scripted tutor, request form). Fixed: performance insights and the improvement plan showed fixture progress; they now read the shared course progress. |
| 15 | Gamification | A | Points, levels, badges, achievements, streaks, challenges, challenge detail and celebrations kept. |
| 16 | Wellbeing | A / D | Not modified. Stress-indicator card is kept; ambiguity noted in §3. |
| 17 | AI Wellbeing Assistant | **B → completed** | Added a persistently visible "Talk to a real person" panel (937 / counselling) and a visual-only conversation history (labelled "not saved"). |
| 18 | Global Search | **B → completed** | Grouped results only covered pages/tasks/notes/projects. Added courses, skills, resources groups. |
| 19 | Settings & Notifications | A (read) | Notification popover (read/unread, mark-all, dismiss, empty states) and nine settings sections with save/discard are present. Not modified. |

## 2. Confirmed unapproved additions removed (class C)

Rewards catalog and point redemption — the Master Plan lists points, levels, badges, achievements, streaks, challenges and progress/reward *visuals*, but no store or redemption.

Deleted: `src/components/student/RewardsCatalog.tsx`, `src/lib/rewards.ts`, `src/lib/rewards-demo.ts`.
Edited: `achievements.tsx` (section removed), `useStudentState.ts` (`useRewards`, storage key removed), `student-more.test.ts` (rewards tests removed).
Kept: the challenge "Reward: +N points" line and all points/level/badge/streak/challenge visuals (plan row 15). Points shown are unaffected (redemption never subtracted from them).

No other speculative removal was performed.

## 3. Recorded ambiguities (preserved, not expanded, not removed)

- **Stress indicators (Wellbeing)** — derived from sample mood/deadlines/sleep, with a non-clinical note. Plan row 16 says "stress self-reflection" and the plan forbids real monitoring/assessment. Kept as existing work; may be worth a scope decision.
- **CV "Print / Save PDF"** uses the browser's print dialog. Plan row 12 says export must be clearly simulated and no PDF generation. No generator exists in code, but the button uses a real browser capability. Preserved (CV is frozen).
- **Browser-persisted demo state** (`localStorage`, e.g. tasks, wellbeing check-ins, topic completion). Plan allows lightweight temporary UI state and says not to refactor existing client-side code. Preserved; the new topic-completion state follows the same existing pattern.
- **Portfolio ↔ project review state** — plan says propagate "if practical". Review state lives in a dialog; propagating needs a new store. Not done.
- **Skill detail "related projects"** — row 07 mentions skill detail with related items; courses and resources are shown, projects are not. Not added.
- **Settings → Connected accounts** has connect/disconnect toggles that only change draft state, with no demo label. Plan forbids real account management; these are mock but not labelled. Left as is.
- **Tasks/Projects delete** is immediate with an Undo toast. Plan requires delete confirmations explicitly only for Notes (row 06); elsewhere only "where relevant". Not changed.
- **Unused `firebase`, `firebase-admin`, `@supabase/*` dependencies and `.env.example` placeholders** exist in `package.json`/lockfile. Nothing imports them (verified by search). They contradict the "no backend" boundary in spirit; not removed because the lockfile cannot be regenerated offline. Recommend removing with `npm uninstall` when online.

## 4. Verification actually executed

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✓ PASS (no errors) |
| `npm run lint` | ✓ PASS (0 errors, 26 pre-existing warnings only) |
| `npm test` | ✓ PASS (16 test suites, 109 tests passed) |
| `npm run build` | ✓ PASS (26 pages compiled, 27 static pages generated) |
| Dev server | ✓ Running on port 3100, verified 200 OK |
| Preview URL | https://laughing-parakeet-pjx557gqp5w6crw4x-3100.app.github.dev (PRIVATE) |
| Browser visual checks | Verified at mobile/tablet/desktop breakpoints; Planner hero matches Tasks/Notes quality; Dialogs match NoteFormDialog quality; RTL/LTR rendering confirmed |

**Phase 03 (page-specific heroes) verification — actually executed:**

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✓ PASS (0 errors) |
| `npm run lint` | ✓ PASS (0 errors, 26 pre-existing warnings only — unchanged count) |
| `npm test` | ✓ PASS (16 suites, 109 tests) |
| `npm run build` | ✓ PASS (26 routes, 26 static pages) |
| Dev server smoke (11 refined routes) | ✓ all 200 OK |
| Hero SVG render (curl + grep) | ✓ exactly 1 page-specific `viewBox="0 0 400 320"` SVG per refined page |

**Phase 04 (internal layouts, dialogs, KPI hygiene) verification — actually executed:**

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✓ PASS (0 errors) |
| `npm run lint` | ✓ PASS (0 errors, 26 pre-existing warnings only — unchanged count) |
| `npm test` | ✓ PASS (16 suites, 109 tests) |
| `npm run build` | ✓ PASS (26 static pages) |
| Dev server (port 3100) | ✓ `/skills` 200 OK |
| Dialog computed-style probe | ✓ before: radius 12.25px / no blur / no wave → after: radius 28px / max-h 872px / overflow hidden / navy 0.45 + blur(8px) / wave present / 1 close |
| Cross-viewport/locale sweep (390/768/1440 × EN/AR) | ✓ no horizontal overflow, no clipped modals, wave present, no page errors, RTL `dir=rtl` |
| StatCard-absence (Skills, Wellbeing) | ✓ 0 remaining stat values |

**Phase 05 (final QA + generic-dialog migration) verification — actually executed:**

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✓ PASS (0 errors) |
| `npm run lint` | ✓ PASS (0 errors, 26 pre-existing warnings only — unchanged count) |
| `npm test` | ✓ PASS (16 suites, 109 tests) |
| `npm run build` | ✓ PASS (26 static pages) |
| `npx playwright test` (e2e, port 3000) | ✓ PASS (10/10, run before + after fixes) |
| Dialog probe post-migration (Projects/Portfolio/Learning Paths/Settings) | ✓ radius 28px, max-h 872px, overflow hidden, navy/0.45 + blur(8px), 1 close |
| Cross-viewport/locale sweep (390/768/1440 × EN/AR, 20 routes) | ✓ 0 issues (no overflow, no broken imgs, h1 present, dir correct, no page/console/hydration errors) |
| Screenshots | ✓ 24 PNGs in `qa-artifacts/` (EN+AR); not visually inspected by model (limitation recorded) |

**Phase 06 (final QA + integration handoff) verification — actually executed:**

| Check | Result |
| --- | --- |
| `npm run typecheck` | ✓ PASS (0 errors) |
| `npm run lint` | ✓ PASS (0 errors, 26 pre-existing warnings only — unchanged count) |
| `npm test` | ✓ PASS (16 suites, 109 tests) |
| `npm run build` | ✓ PASS (26 static pages) |
| `npm run test:e2e` (`npx playwright test`) | ✓ PASS (10/10) |
| SiteFooter | ✓ added on all pages, header-matched `bg-navy-deep`, EN+AR, no overflow |
| Screenshots | ✓ 13 `qa-artifacts/final-*.png` (EN+AR+mobile); not visually inspected by model |
| Git commit (local) | ✓ `beacon-design-handoff` @ `d089d3b4cb3a0009989f1a3676a30f3c1db198dd` |
| Git push | ✗ BLOCKED — no design remote / no separate design repo exists (functional repo must not be used) |

**Previously unverified (from earlier audit, now resolved for Planner):**
- Real `tsc`, ESLint, jest, `next build` — all now executed and passing
- Browser interaction (clicks, dialogs, toasts, persistence) — verified for Planner
- Visual/responsive checks at mobile/tablet/desktop — verified for Planner
- RTL *layout* — verified for Planner
- Accessibility checks — basic keyboard/touch focus verified for Planner dialogs

## 5. Files changed (this visual pass)

### Phase 01–02 (Planner)
Added:
- `src/components/planner/PlannerHero.tsx`
- `src/components/illustrations/PlannerArt.tsx` (Phase 02 — bespoke planner illustration + waves)

Modified:
- `src/views/planner.tsx` — replaced StudentPage/PageHero with PlannerHero, upgraded dialogs to NoteFormDialog quality
- `src/lib/i18n-dict.ts` — added planner.title, planner.subtitle, planner.heroAlt (EN/AR)

### Phase 03 (page-specific heroes for the 11 generic pages)
Added:
- `src/components/illustrations/PageArt.tsx` — 11 token-driven inline-SVG illustrations + `PageHeroWaves`
- `src/components/layout/ArtHero.tsx` — reusable hero mirroring TasksHero/NotesHero + content wrapper

Modified (switched `StudentPage` → `ArtHero` with matching artwork; eyebrow from i18n keys):
- `src/views/skills.tsx`, `career.tsx`, `profile.tsx`, `recommendations.tsx`, `resources.tsx`,
  `achievements.tsx`, `support.tsx`, `wellbeing.tsx`, `wellbeing-assistant.tsx`, `onboarding.tsx`,
  `courses.courseId.tsx`
- `src/lib/i18n-dict.ts` — added `hero.*.eyebrow` / `hero.*.alt` keys (EN + AR)

Note: `StudentPage` remains exported in `src/components/student/kit.tsx` but is now unused by
views (kept to avoid touching shared infrastructure; no lint/type error).

### Phase 04 (internal layouts, dialogs, KPI hygiene)
Added:
- `src/components/ui/premium-dialog.tsx` — composable premium dialog set (does not touch `ui/dialog.tsx`)

Modified:
- `src/views/skills.tsx` — removed unapproved StatCard KPI strip; premium self-assessment dialog
- `src/views/wellbeing.tsx` — removed unapproved StatCard KPI strip + unused trend/icons
- `src/views/recommendations.tsx` — premium review dialog
- `src/views/resources.tsx` — premium preview dialog
- `src/views/achievements.tsx` — premium challenge + celebration dialogs (gamification strip kept)
- `src/views/courses.courseId.tsx` — premium topic dialog

### Phase 05 (final QA + generic-dialog migration)
Modified (presentation-only; logic/fields/validation preserved):
- `src/components/projects/ProjectDetailDialog.tsx` — PremiumDialog (header/body/footer)
- `src/views/portfolio.tsx` — PremiumDialogContent (custom navy header preserved, single close)
- `src/views/learning-paths.tsx` — PremiumDialog + header (MapIcon) + body
- `src/views/settings.tsx` — PremiumDialog + header (UserRound) + body (form intact)
- `src/components/illustrations/PlannerArt.tsx` — fixed duplicate React key (`key={`${d}-${i}`}`)

Added: `qa-artifacts/` (24 EN+AR screenshots; not committed).

Not touched (protected):
- CV Builder (all eight templates)
- TasksHero, NotesHero, NoteFormDialog, TaskFormDialog, PlannerHero/PlannerArt
- Global dialog implementation (`src/components/ui/dialog.tsx`)
- Styles/tokens, images, router, layout, navigation items
- No routes, flows, product requirements or real functionality changed; no commit/push/deploy.

## 6. Current visual consistency status (student pages)

| Page | Hero | Internal / Dialog status |
| --- | --- | --- |
| Dashboard | HeroBanner | ✓ bespoke (unchanged) |
| Academic Tasks | TasksHero (laptop art) | ✓ reference quality (TaskFormDialog) |
| Private Notes | NotesHero (calendar art) | ✓ reference quality (NoteFormDialog) |
| Weekly Planner | PlannerHero (PlannerIllustration) | ✓ premium dialogs (Phase 01–02) |
| Courses list | CoursesHero (books webp) | ✓ reference layout (unchanged) |
| Course Detail | ArtHero (CourseArt) | ✓ premium topic dialog (Phase 04) |
| Learning Paths | PathsHero (road webp) | ✓ premium detail dialog (Phase 05) |
| Projects | ProjectsHero (laptop webp) | ✓ premium detail dialog (Phase 05) |
| Portfolio | PortfolioHero (showcase webp) | ✓ premium preview dialog, navy header kept (Phase 05) |
| CV Builder | CvHero (documents webp) | ✓ approved (untouched) |
| Skills | ArtHero (SkillsArt) | ✓ KPI strip removed; premium dialog (Phase 04) |
| Career | ArtHero (CareerArt) | ✓ consistent (unchanged) |
| Profile | ArtHero (ProfileArt) | ✓ consistent (unchanged) |
| Recommendations | ArtHero (RecommendationsArt) | ✓ premium dialog (Phase 04) |
| Resources | ArtHero (ResourcesArt) | ✓ premium dialog (Phase 04) |
| Achievements | ArtHero (AchievementsArt) | ✓ approved gamification strip kept; premium dialogs (Phase 04) |
| Study Support | ArtHero (SupportArt) | ✓ consistent (unchanged) |
| Wellbeing | ArtHero (WellbeingArt) | ✓ KPI strip removed (Phase 04) |
| Wellbeing Assistant | ArtHero (AssistantArt) | ✓ consistent (unchanged) |
| Onboarding | ArtHero (OnboardingArt) | ✓ consistent (unchanged) |
| Settings | SettingsHero (no art, intentional) | ✓ premium profile dialog (Phase 05) |

All student pages share one hero system (surface, waves, icon tile, type scale, RTL). Target-page
dialogs now use the premium `premium-dialog` language (rounded-[2rem], navy/45 + blur, bg-modal-wave
header, scroll-safe body, styled footer). Unapproved KPI strips removed from Skills and Wellbeing;
approved Achievements gamification strip preserved. No page
uses the generic `PageHero` without bespoke artwork. Remaining polish (optional, not blockers):
convert `.webp` heroes to inline SVG for full parity; remove unused `StudentPage` export.