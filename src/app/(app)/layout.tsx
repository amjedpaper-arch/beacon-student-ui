import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";

export default function AppLayout({ children }: { children: ReactNode }) {
  // Sidebar preference is restored in the browser so this shared layout remains statically renderable.
  return <AppShell>{children}</AppShell>;
}

