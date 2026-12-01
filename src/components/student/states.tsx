"use client";

import type { ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTx } from "@/components/cv/cv-ui";
import { cn } from "@/lib/utils";

/** Loading + error visuals shared by every student page. Pure presentation: no data, no fetching. */

export function CardGridSkeleton({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-3", className)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="rounded-3xl border border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 w-11 rounded-xl" />
            <div className="flex-1 space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-1/3" /></div>
          </div>
          <Skeleton className="mt-4 h-3 w-full" />
          <Skeleton className="mt-2 h-3 w-4/5" />
          <Skeleton className="mt-4 h-9 w-full rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** Route-level placeholder shown inside the persistent shell while a page loads. */
export function PageSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex min-w-0 flex-col gap-5">
      <span className="sr-only">Loading… / جارٍ التحميل…</span>
      <Skeleton className="h-40 w-full rounded-3xl" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
      </div>
      <CardGridSkeleton count={6} />
    </div>
  );
}

export function ErrorState({ title, body, onRetry, action }: { title?: string; body?: string; onRetry?: () => void; action?: ReactNode }) {
  const { tx } = useTx();
  return (
    <div role="alert" className="flex flex-col items-center rounded-3xl border border-dashed border-destructive/40 bg-card px-6 py-12 text-center shadow-card animate-fade-up">
      <span className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-destructive/10 text-destructive"><AlertTriangle className="h-8 w-8" /></span>
      <h3 className="text-xl font-bold">{title ?? tx("This page couldn't load", "تعذّر تحميل هذه الصفحة")}</h3>
      <p className="mt-1 max-w-md text-muted-foreground">{body ?? tx("Something went wrong in this preview. Try again — your other pages are not affected.", "حدث خطأ في هذه المعاينة. حاول مرة أخرى — بقية الصفحات لا تتأثر.")}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {onRetry && <Button className="rounded-full" onClick={onRetry}><RotateCcw className="h-4 w-4" />{tx("Try again", "حاول مرة أخرى")}</Button>}
        {action}
      </div>
    </div>
  );
}
