"use client";

import { useEffect, useMemo, useState } from "react";
import { useNavigate, useAppSearch } from "@/lib/router";
import { FolderOpen } from "lucide-react";
import { toast } from "sonner";
import { ProjectsHero } from "@/components/projects/ProjectsHero";
import { NewProjectButton } from "@/components/projects/NewProjectButton";
import { ProjectsToolbar, type ProjectView } from "@/components/projects/ProjectsToolbar";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFormDialog } from "@/components/projects/ProjectFormDialog";
import { ProjectDetailDialog } from "@/components/projects/ProjectDetailDialog";
import { useProjects } from "@/components/projects/useProjects";
import { useI18n } from "@/lib/i18n";
import {
  allSkills,
  defaultProjectQuery,
  projectText,
  queryProjects,
  type Project,
  type ProjectQuery,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectsSearch = { project?: string; action?: "new" };
const VIEW_KEY = "beacon.projects-view";


const validateSearch = (s: Record<string, unknown>): ProjectsSearch => ({
    ...(typeof s["project"] === "string" ? { project: s["project"] } : {}),
    ...(s["action"] === "new" ? { action: "new" as const } : {}),
  });

export function ProjectsPage() {
  const { t, locale } = useI18n();
  const { projects, loaded, upsert, update, remove } = useProjects();
  const search = useAppSearch(validateSearch);
  const navigate = useNavigate();
  const [query, setQuery] = useState<ProjectQuery>(defaultProjectQuery);
  const [view, setView] = useState<ProjectView>("grid");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [detail, setDetail] = useState<Project | null>(null);

  useEffect(() => {
    if (window.localStorage.getItem(VIEW_KEY) === "list") setView("list");
  }, []);
  const changeView = (v: ProjectView) => {
    setView(v);
    window.localStorage.setItem(VIEW_KEY, v);
  };

  const visible = useMemo(() => queryProjects(projects, query, locale), [projects, query, locale]);
  const skills = useMemo(() => allSkills(projects), [projects]);
  const courses = useMemo(
    () => [...new Set(projects.map((p) => p.course).filter((c): c is string => !!c))].sort(),
    [projects],
  );
  const filtered =
    query.search !== "" || query.status !== "all" || query.category !== "all" || query.course !== "all" || query.skill !== "all";

  const openNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (p: Project) => {
    setEditing(p);
    setDialogOpen(true);
  };

  // Opened from search: ?project=<id> edits that project, ?action=new starts a new one.
  useEffect(() => {
    if (!loaded || (!search.project && !search.action)) return;
    const target = search.project ? projects.find((p) => p.id === search.project) : undefined;
    if (target) openEdit(target);
    else if (search.action === "new") openNew();
    void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, search.project, search.action]);

  return (
    <>
      <ProjectsHero />
      <div className="flex justify-end">
        <NewProjectButton onNew={openNew} />
      </div>
      <ProjectsToolbar
        query={query}
        onChange={(patch) => setQuery((q) => ({ ...q, ...patch }))}
        courses={courses}
        skills={skills}
        view={view}
        onView={changeView}
      />

      {visible.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <FolderOpen className="h-7 w-7" />
          </span>
          <p className="mt-4 text-xl font-bold">{t("projects.emptyTitle")}</p>
          <p className="mt-1 text-muted-foreground">{t("projects.emptyText")}</p>
          {filtered && (
            <button
              type="button"
              onClick={() => setQuery((q) => ({ ...defaultProjectQuery, tab: q.tab, sort: q.sort }))}
              className="mt-5 h-11 rounded-full border border-btn-soft-border bg-btn-soft px-6 font-semibold text-btn-soft-foreground transition-colors hover:border-btn-soft-foreground"
            >
              {t("projects.clearFilters")}
            </button>
          )}
        </div>
      ) : (
        <>
          {filtered && (
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {t("projects.count", { n: visible.length, total: projects.length })}
            </p>
          )}
          <div className={cn("grid grid-cols-1 gap-4", view === "grid" && "lg:grid-cols-2 2xl:grid-cols-3")}>
            {visible.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                layout={view}
                onEdit={() => openEdit(p)}
                onDetails={() => setDetail(p)}
                onComplete={() => {
                  update(p.id, { status: "Completed" });
                  toast.success(t("projects.toastCompleted"));
                }}
                onReopen={() => update(p.id, { status: "In progress", progress: 90 })}
                onToggleFeatured={() => {
                  update(p.id, { featured: !p.featured });
                  toast.success(p.featured ? t("projects.toastUnfeatured") : t("projects.toastFeatured"));
                }}
                onTogglePortfolio={() => {
                  update(p.id, { portfolioReady: !p.portfolioReady });
                  toast.success(p.portfolioReady ? t("projects.toastPortfolioOff") : t("projects.toastPortfolioOn"));
                }}
                onDuplicate={() => {
                  const text = projectText(p, locale);
                  upsert({
                    ...p,
                    id: crypto.randomUUID(),
                    title: `${text.title} ${t("projects.copySuffix")}`,
                    description: text.description,
                    featured: false,
                  });
                  toast.success(t("projects.toastDuplicated"));
                }}
                onDelete={() => {
                  remove(p.id);
                  toast(t("projects.toastDeleted"), { action: { label: t("projects.undo"), onClick: () => upsert(p) } });
                }}
              />
            ))}
          </div>
        </>
      )}

      <ProjectDetailDialog project={detail} onClose={() => setDetail(null)} />
      <ProjectFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={editing}
        onSubmit={(p) => {
          upsert(p);
          toast.success(editing ? t("projects.toastUpdated") : t("projects.toastCreated"));
        }}
      />
    </>
  );
}
