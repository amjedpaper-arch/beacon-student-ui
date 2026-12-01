"use client";

import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { NextActionCard } from "@/components/dashboard/NextActionCard";
import { AcademicOverview } from "@/components/dashboard/AcademicOverview";
import { UpcomingTasks } from "@/components/dashboard/UpcomingTasks";
import { StudyProgress } from "@/components/dashboard/StudyProgress";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { DashboardHighlights } from "@/components/dashboard/DashboardHighlights";


export function Dashboard() {
  return (
    <>
      <HeroBanner />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.47fr_1fr]">
        <NextActionCard />
        <AcademicOverview />
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.92fr_1fr]">
        <UpcomingTasks />
        <StudyProgress />
      </div>
      <DashboardHighlights />
      <QuickActions />
    </>
  );
}
