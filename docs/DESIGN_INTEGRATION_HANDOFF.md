# Beacon Design — Integration Handoff

This document describes the approved Beacon **student UI/UX design** so the functional Beacon
engineering team can integrate it page by page. The design prototype is a standalone Next.js app
with mock data. It is **not** connected to Firebase or Supabase and must stay separate from the
functional application.

> Scope reminder: the functional application has completed 13 approved student phases. Its Master
> Source of Truth controls which features may be integrated. Extra visual pages in this design
> prototype (e.g. a full gamification surface, wellbeing assistant, 8 CV templates) are **visual
> references only** and do not authorize implementing or activating deferred features.

## 1. Design repository URL
- Design source location (this Codespace): `/workspaces/beacon-design-preview/beacon-next`
- GitHub remote: **not configured in this Codespace** (the design folder is not a git working tree).
  The only GitHub remote present is the functional repo `amjedpaper-arch/Beacon`, which must NOT be
  used for the design handoff. See §16 for the exact handoff-branch status.

## 2. Design branch and commit SHA
- Handoff branch: `beacon-design-handoff`
- Commit SHA: recorded in `LATEST_RESPONSE.md` after the local commit is created (see §16).

## 3. Approved page / route inventory
All routes live under `src/app/(app)/…` and share one persistent shell (`AppShell`):

| Route | Page | View source |
| --- | --- | --- |
| `/` | Dashboard | `src/views/dashboard.tsx` |
| `/academic-tasks` | Academic Tasks | `src/views/academic-tasks.tsx` |
| `/private-notes` | Private Notes | `src/views/private-notes.tsx` |
| `/planner` | Weekly Planner | `src/views/planner.tsx` |
| `/courses` | Courses list | `src/views/courses.index.tsx` |
| `/courses/[courseId]` | Course detail | `src/views/courses.courseId.tsx` |
| `/learning-paths` | Learning Paths | `src/views/learning-paths.tsx` |
| `/projects` | Projects | `src/views/projects.tsx` |
| `/portfolio` | Portfolio | `src/views/portfolio.tsx` |
| `/cv-builder` | CV Builder | `src/views/cv-builder.tsx` (+ `cv-builder.templates.tsx`, `cv-builder.preview.templateId.tsx`) |
| `/skills` | Skills & progress | `src/views/skills.tsx` |
| `/career` | Career Journey | `src/views/career.tsx` |
| `/profile` | Profile | `src/views/profile.tsx` |
| `/recommendations` | For You | `src/views/recommendations.tsx` |
| `/resources` | Resource Library | `src/views/resources.tsx` |
| `/achievements` | Achievements / Gamification | `src/views/achievements.tsx` |
| `/support` | Study Support | `src/views/support.tsx` |
| `/wellbeing` | Wellbeing | `src/views/wellbeing.tsx` |
| `/wellbeing-assistant` | Wellbeing Assistant | `src/views/wellbeing-assistant.tsx` |
| `/onboarding` | Onboarding | `src/views/onboarding.tsx` |
| `/settings` | Settings | `src/views/settings.tsx` |

## 4. Route-to-component mapping (heroes + dialogs)
| Route | Hero component | Dialog(s) |
| --- | --- | --- |
| `/` | `HeroBanner` (dashboard) | — |
| `/academic-tasks` | `TasksHero` | `TaskFormDialog` (premium, raw Radix) |
| `/private-notes` | `NotesHero` | `NoteFormDialog` (premium, raw Radix) |
| `/planner` | `PlannerHero` (`PlannerArt`) | premium session + edit dialogs |
| `/courses` | `CoursesHero` | — |
| `/courses/[courseId]` | `ArtHero` (`CourseArt`) | `PremiumDialog` topic |
| `/learning-paths` | `PathsHero` | `PremiumDialog` detail |
| `/projects` | `ProjectsHero` | `PremiumDialog` detail (`ProjectDetailDialog`), `ProjectFormDialog` |
| `/portfolio` | `PortfolioHero` | `PremiumDialog` preview (custom navy header) |
| `/cv-builder` | `CvHero` | template preview routes |
| `/skills` | `ArtHero` (`SkillsArt`) | `PremiumDialog` self-assessment |
| `/career` | `ArtHero` (`CareerArt`) | — |
| `/profile` | `ArtHero` (`ProfileArt`) | — |
| `/recommendations` | `ArtHero` (`RecommendationsArt`) | `PremiumDialog` review |
| `/resources` | `ArtHero` (`ResourcesArt`) | `PremiumDialog` preview |
| `/achievements` | `ArtHero` (`AchievementsArt`) | `PremiumDialog` challenge + celebration |
| `/support` | `ArtHero` (`SupportArt`) | — |
| `/wellbeing` | `ArtHero` (`WellbeingArt`) | — |
| `/wellbeing-assistant` | `ArtHero` (`AssistantArt`) | — |
| `/onboarding` | `ArtHero` (`OnboardingArt`) | — |
| `/settings` | `SettingsHero` | `PremiumDialog` profile |

## 5. Shared UI components
- Layout/shell: `src/components/layout/AppShell.tsx`, `AppHeader`, `AppSidebar`, `SiteFooter`, `ArtHero`, `PageHero`.
- Student kit: `src/components/student/kit.tsx` — `Panel`, `ToneIcon`, `SectionHeading`, `ItemCard`, `Meter`, `PillTabs`, `StatCard`, `EmptyState`, `SampleNote`, `ProgressRing`, `useTx`.
- Premium dialog: `src/components/ui/premium-dialog.tsx` — `PremiumDialog`, `PremiumDialogContent`, `PremiumDialogHeader`, `PremiumDialogBody`, `PremiumDialogFooter`.
- Base UI: `src/components/ui/*` (shadcn-style Button, Input, Textarea, Dialog, Sheet, etc.).
- Routing/i18n: `src/lib/router.tsx` (`Link`, `navigate`), `src/lib/i18n.tsx` (`useI18n`, `t`), `src/lib/i18n-dict.ts`.

## 6. Design tokens and styling dependencies
- Tailwind CSS v4 + `src/app/globals.css` tokens: `--primary`, `--primary-soft`, `--primary-glow`, `--tone-blue/green/amber/pink/violet` (+ `-soft`), `--illus-*`, `--hero-wave-back/front`, `--navy`, `--navy-deep`, `--navy-border`, `--navy-foreground`, `--border`, `--muted-foreground`, `--card`, `--background`, `--success`, `--info`, `--destructive`.
- Fonts: `@fontsource-variable/plus-jakarta-sans`, `@fontsource/ibm-plex-sans-arabic`.
- Effects: `shadow-card`, `shadow-pill`, `bg-notes-hero`, `bg-modal-wave`, `bg-search-header`, `bg-cv-desk`, `animate-fade-up`.

## 7. Hero artwork and asset paths
- Inline-SVG (token-driven): `src/components/illustrations/PageArt.tsx` (11 illustrations + `PageHeroWaves`), `PlannerArt.tsx` (`PlannerIllustration` + `PlannerHeroWaves`), `TasksLaptopArt.tsx`.
- Raster WebP (approved originals — do NOT convert): `src/assets/*.webp` and `public/img/*` (`tasks-checklist`, `notes-calendar`, `courses-books`, `paths-road`, `projects-laptop`, `portfolio-showcase`, `cv-documents`, `hero-dashboard`, `logo.webp`, `avatar.webp`, `search-empty.webp`). Referenced via `src/lib/images.ts`.

## 8. Premium dialog components
- `src/components/ui/premium-dialog.tsx` (reusable).
- Reference premium dialogs (raw Radix, same visual language): `NoteFormDialog`, `TaskFormDialog`, `ProjectFormDialog`.
- Migrated to PremiumDialog: Skills, Recommendations, Resources, Achievements (×2), Course Detail, Projects detail, Portfolio preview, Learning Paths detail, Settings profile.

## 9. Arabic RTL and English LTR behavior
- Direction from `useI18n().dir`; `<html dir>` set by provider; Arabic font applied automatically.
- Directional utilities use logical properties / `rtl:` variants (e.g. `rtl:-scale-x-100`, `rtl:group-hover:-translate-x-1`, `end-*`/`start-*`). Phone/email use `dir="ltr"`.

## 10. CV design templates and source paths
Defined in `src/lib/cv.ts` (`cvTemplates`), rendered by `src/components/cv/CvPreview.tsx` / `CvEditor.tsx`.
Design prototype ships **8** templates:
`ember`, `counsel`, `lilac`, `essential`, `editorial`, `technical`, `slate`, `copper`.

> Difference to document: the functional application currently has **6 approved** CV templates.
> The 2 extra design templates (`slate`, `copper` — or whichever the functional team has not
> approved) are visual references only. Do not silently expand the functional scope.

## 11. Mock data and mock interactions
- Seed data: `src/lib/student-demo.ts`, `dashboard-data.ts`, `planner-demo.ts`, `cv-demo.ts`, `project-evidence-demo.ts`, etc.
- Persistence: browser `localStorage` via `src/lib/persist.ts` (e.g. tasks, wellbeing check-ins, topic completion, CV library). Nothing is sent to a server.
- Simulated actions: project review (`simulateReview`), evidence "upload" (visual mock only), wellbeing assistant (pre-written replies), points/levels (local only). All clearly labelled as sample/preview in the UI.

## 12. Visual-only modules NOT approved for functional implementation
- Rewards store / point redemption (does not exist here; gamification is points/levels/badges/challenges display only).
- Additional gamification functionality beyond the approved 13 phases.
- Unapproved wellbeing functionality / wellbeing assistant AI.
- New AI workflows.
- Unapproved KPI dashboards (KPI strips were removed from Skills/Wellbeing in Phase 02; only the approved Achievements gamification strip remains).
- The 2 extra CV templates beyond the functional 6.

## 13. Recommended safe integration order
1. Design tokens + fonts + globals.css + shared kit (`student/kit.tsx`) + `ui/*` primitives.
2. `AppShell` + header/sidebar + `SiteFooter` + routing/i18n layer.
3. Heroes + `PageArt`/`PlannerArt`/WebP assets.
4. `premium-dialog` + reference dialogs.
5. Page-by-page: start with already-approved pages (Tasks, Notes, Courses, Planner), then the Phase-03/04/05 pages, replacing only presentation while keeping the functional app's real services/business logic.
6. CV: integrate only the 6 approved templates; treat `slate`/`copper` as deferred.

## 14. Known visual issues
- None blocking. Shared `ui/dialog.tsx` remains generic by design (primary dialogs use PremiumDialog).
- `StudentPage` is an unused export in `student/kit.tsx` (harmless).
- Screenshots in `qa-artifacts/` were captured but could not be visually inspected by the authoring model (limitation); human visual sign-off is the remaining acceptance step.

## 15. Test commands and results (actually executed)
| Check | Command | Result |
| --- | --- | --- |
| Type check | `npm run typecheck` | ✓ PASS (0 errors) |
| Lint | `npm run lint` | ✓ PASS (0 errors, 26 pre-existing warnings) |
| Unit tests | `npm test` | ✓ PASS (16 suites, 109 tests) |
| Build | `npm run build` | ✓ PASS (26 static pages) |
| E2E | `npm run test:e2e` (`npx playwright test`) | ✓ PASS (10/10) |

## 16. Handoff branch status
See `LATEST_RESPONSE.md` §"Git handoff" for the exact branch/commit/push outcome. If no design
remote is configured, the commit is created locally on `beacon-design-handoff` and the push is
reported as blocked (no design remote; the functional repo must not be used).