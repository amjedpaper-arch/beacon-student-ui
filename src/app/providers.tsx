"use client";

import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SignOutDialog } from "@/components/auth/SignOutDialog";
import { I18nProvider, useI18n, type Locale } from "@/lib/i18n";

function LocalizedToaster() {
  const { dir } = useI18n();
  return <Toaster dir={dir} position={dir === "rtl" ? "top-left" : "top-right"} />;
}

export function Providers({ children, initialLocale }: { children: ReactNode; initialLocale: Locale }) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <TooltipProvider delayDuration={150}>
        {children}
        <LocalizedToaster />
        <SignOutDialog />
      </TooltipProvider>
    </I18nProvider>
  );
}
