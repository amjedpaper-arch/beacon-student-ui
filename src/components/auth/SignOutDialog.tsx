"use client";

import { useEffect, useState } from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { CloudCheck, LogOut, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/lib/i18n";

const EVENT = "beacon:sign-out";

/** Opens the sign-out confirmation from anywhere (sidebar, header menu, phone menu). */
export function openSignOutDialog() {
  window.dispatchEvent(new Event(EVENT));
}

/** Design-only confirmation styled like the search dialog: confirming shows a notice, nobody is signed out. */
export function SignOutDialog() {
  const { locale } = useI18n();
  const tx = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  const confirm = () => {
    setOpen(false);
    toast.info(tx("Sign out is a preview", "تسجيل الخروج للمعاينة فقط"), {
      description: tx("Accounts aren't connected yet, so you're still here.", "الحسابات غير مفعّلة بعد، لذلك ما زلت هنا."),
    });
  };

  const points = [
    { icon: CloudCheck, text: tx("Tasks, notes and courses stay saved on this device.", "تبقى المهام والملاحظات والمقررات محفوظة على هذا الجهاز.") },
    { icon: ShieldCheck, text: tx("You can sign back in anytime to continue.", "يمكنك تسجيل الدخول مجدداً في أي وقت للمتابعة.") },
  ];

  return (
    <AlertDialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <AlertDialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex w-[calc(100%-1.5rem)] max-w-[34rem] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 focus:outline-none">
          <div className="relative bg-search-header px-5 pb-6 pt-6 text-navy-foreground sm:px-7">
            <div className="flex items-start gap-4 pe-12">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-foreground/10 ring-1 ring-navy-foreground/15">
                <LogOut className="h-6 w-6 rtl:-scale-x-100" />
              </span>
              <div className="min-w-0">
                <AlertDialogPrimitive.Title className="text-2xl font-bold tracking-tight">{tx("Sign out of Beacon?", "تسجيل الخروج من Beacon؟")}</AlertDialogPrimitive.Title>
                <AlertDialogPrimitive.Description className="mt-1 text-[0.9375rem] text-navy-foreground/80">
                  {tx("You'll return to the sign-in screen.", "ستعود إلى شاشة تسجيل الدخول.")}
                </AlertDialogPrimitive.Description>
              </div>
            </div>
            <AlertDialogPrimitive.Cancel aria-label={tx("Close", "إغلاق")}
              className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy-foreground/10 text-navy-foreground transition-colors hover:bg-navy-foreground/20 sm:end-6 sm:top-6">
              <X className="h-5 w-5" />
            </AlertDialogPrimitive.Cancel>
          </div>

          <ul className="space-y-2 px-5 py-5 sm:px-7">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 rounded-2xl bg-muted p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-card"><Icon className="h-5 w-5" /></span>
                <span className="text-[0.9375rem] font-medium">{text}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col-reverse gap-3 border-t border-border bg-muted/60 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <span className="hidden items-center gap-2 whitespace-nowrap text-sm text-muted-foreground sm:flex">
              <kbd dir="ltr" className="rounded-lg border border-border bg-card px-2 py-0.5 font-sans text-xs shadow-card">Esc</kbd>
              {tx("to cancel", "للإلغاء")}
            </span>
            <AlertDialogPrimitive.Cancel className="h-11 whitespace-nowrap rounded-full border border-border bg-card px-6 font-semibold shadow-card transition-colors hover:border-primary-glow hover:text-primary sm:ms-auto">
              {tx("Stay signed in", "البقاء متصلاً")}
            </AlertDialogPrimitive.Cancel>
            <AlertDialogPrimitive.Action onClick={confirm}
              className="inline-flex h-11 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-destructive px-6 font-semibold text-destructive-foreground shadow-pill transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-destructive/40 focus-visible:ring-offset-2">
              <LogOut className="h-[1.125rem] w-[1.125rem] rtl:-scale-x-100" /> {tx("Sign out", "تسجيل الخروج")}
            </AlertDialogPrimitive.Action>
          </div>
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
