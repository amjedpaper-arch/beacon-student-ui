import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { AppShell } from "@/components/layout/AppShell";
import { SIDEBAR_COOKIE } from "@/lib/i18n-cookie";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const jar = await cookies();
  const collapsed = jar.get(SIDEBAR_COOKIE)?.value === "1";
  // One persistent shell for every page: header, sidebar and search no longer remount on navigation.
  return <AppShell initialCollapsed={collapsed}>{children}</AppShell>;
}
