"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Library, Map as MapIcon } from "lucide-react";
import { Link } from "@/lib/router";
import { toast } from "sonner";
import { PathsHero } from "@/components/paths/PathsHero";
import { PathsToolbar } from "@/components/paths/PathsToolbar";
import { PathCard } from "@/components/paths/PathCard";
import { PathRoadmap } from "@/components/paths/PathRoadmap";
import { usePathProgress } from "@/components/paths/usePathProgress";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { useI18n } from "@/lib/i18n";
import { roadmapFor } from "@/lib/path-roadmaps";
import { resources, skillName } from "@/lib/student-demo";
import { advancePath, modulesDone, pathProgress, queryPaths, samplePaths, type LearningPath, type PathTab } from "@/lib/paths";


export function LearningPathsPage() {
  const { t, l, locale } = useI18n();
  const { progress, set } = usePathProgress();
  const [tab, setTab] = useState<PathTab>("all");
  const [search, setSearch] = useState("");
  const [details, setDetails] = useState<LearningPath | null>(null);
  const visible = useMemo(() => queryPaths(samplePaths, progress, tab, search), [progress, tab, search]);

  const advance = (p: LearningPath) => {
    const before = pathProgress(progress, p.id);
    const next = advancePath(p, before);
    set(p.id, next);
    if (next >= 100) toast.success(t("paths.toastCompleted"));
    else if (before === 0) toast.success(t("paths.toastStarted", { title: l(p.title), total: p.modules }));
    else toast.success(t("paths.toastModule", { n: modulesDone(p, next), total: p.modules }));
  };

  const detailPercent = details ? pathProgress(progress, details.id) : 0;
  const detailDone = details ? modulesDone(details, detailPercent) : 0;

  return (
    <>
      <PathsHero />
      <PathsToolbar tab={tab} onTab={setTab} search={search} onSearch={setSearch} />

      <Link to="/resources" className="inline-flex w-fit items-center gap-2 text-[1.0625rem] font-bold text-primary hover:underline">
        <Library className="h-5 w-5" />
        {locale === "ar" ? "تصفح مكتبة المصادر" : "Browse the resource library"}
        <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
      </Link>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <MapIcon className="h-7 w-7" />
          </span>
          <p className="mt-4 text-xl font-bold">{t("paths.emptyTitle")}</p>
          <p className="mt-1 text-muted-foreground">{t("paths.emptyText")}</p>
          <button
            type="button"
            onClick={() => {
              setTab("all");
              setSearch("");
            }}
            className="mt-5 h-11 rounded-full border border-btn-soft-border bg-btn-soft px-6 font-semibold text-btn-soft-foreground"
          >
            {t("paths.showAll")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
          {visible.map((p) => (
            <PathCard
              key={p.id}
              path={p}
              percent={pathProgress(progress, p.id)}
              onAdvance={() => advance(p)}
              onDetails={() => setDetails(p)}
              onComplete={() => {
                set(p.id, 100);
                toast.success(t("paths.toastCompleted"));
              }}
              onReset={() => {
                const before = pathProgress(progress, p.id);
                set(p.id, 0);
                toast(t("paths.toastReset"), { action: { label: t("paths.undo"), onClick: () => set(p.id, before) } });
              }}
            />
          ))}
        </div>
      )}

      <PremiumDialog open={!!details} onOpenChange={(o) => !o && setDetails(null)}>
        <PremiumDialogContent>
          {details && (
            <>
              <PremiumDialogHeader icon={MapIcon} closeLabel={t("form.close")} title={l(details.title)} description={l(details.description)} />
              <PremiumDialogBody>
                <p className="font-semibold">
                  {t("paths.modulesTitle")} · {t("paths.moduleCount", { done: detailDone, total: details.modules })}
                </p>
                {(() => {
                  const roadmap = roadmapFor(details.id);
                  return roadmap ? (
                    <PathRoadmap
                      roadmap={roadmap}
                      modulesDone={detailDone}
                      skillName={(id) => skillName(id, locale)}
                      resourceTitle={(id) => resources.find((r) => r.id === id)?.title[locale] ?? id}
                      {...(detailPercent < 100 ? { onAdvance: () => advance(details) } : {})}
                    />
                  ) : null;
                })()}
              </PremiumDialogBody>
            </>
          )}
        </PremiumDialogContent>
      </PremiumDialog>
    </>
  );
}
