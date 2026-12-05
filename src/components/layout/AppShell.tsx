"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { AppHeader } from "@/components/dashboard/AppHeader";
import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { MobileMenuPanel } from "@/components/layout/MobileMenuPanel";
import { SidebarCollapseButton } from "@/components/layout/SidebarCollapseButton";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SearchDialog } from "@/components/search/SearchDialog";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { preloadSearchArt } from "@/components/search/SearchDialog";

const SIDEBAR_STORAGE_KEY = "beacon.sidebar-collapsed";

export function AppShell({ children }: { children: ReactNode }) {
  const { t, dir } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Restore the sidebar preference in the browser; the static HTML remains deterministic.
  useEffect(() => {
    setCollapsed(window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "1");
  }, []);

  // Warm the search dialog artwork while the browser is idle so the empty state never pops in late.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(preloadSearchArt);
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(preloadSearchArt, 1200);
    return () => window.clearTimeout(id);
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((c) => {
      const next = !c;
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? "1" : "0");
      return next;
    });
  }, []);

  // Ctrl/⌘ + K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader onOpenMenu={() => setMenuOpen(true)} onOpenSearch={() => setSearchOpen(true)} collapsed={collapsed} />

      <SidebarCollapseButton collapsed={collapsed} onToggle={toggleCollapsed} />

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side={dir === "rtl" ? "right" : "left"}
          className="w-[18.125rem] overflow-y-auto border-sidebar-border bg-sidebar p-0 text-sidebar-foreground scrollbar-sidebar"
        >
          <SheetTitle className="sr-only">{t("nav.label")}</SheetTitle>
          <MobileMenuPanel
            onOpenSearch={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
          />
          <AppSidebar onNavigate={() => setMenuOpen(false)} className="pt-4" />
        </SheetContent>
      </Sheet>

      <div className="flex">
        <AppSidebar
          collapsed={collapsed}
          className={cn(
            "sticky top-[4.75rem] hidden h-[calc(100vh-4.75rem)] shrink-0 overflow-y-auto overflow-x-hidden scrollbar-sidebar transition-[width] duration-300 ease-out lg:flex",
            collapsed ? "w-[5.5rem]" : "w-[17.1875rem]",
          )}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="min-w-0 flex-1 space-y-5 p-3 sm:p-4 md:p-5">{children}</main>
          <SiteFooter />
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} onToggleSidebar={toggleCollapsed} />
    </div>
  );
}

