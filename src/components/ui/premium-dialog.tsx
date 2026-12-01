"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Premium dialog language shared with NoteFormDialog / TaskFormDialog:
 * rounded-[2rem] surface, soft navy backdrop with blur, decorative bg-modal-wave
 * header with an icon tile, strong title/subtitle hierarchy, scroll-safe body and
 * an elegant footer. Compose with PremiumDialogHeader / Body / Footer.
 */

const PremiumDialog = DialogPrimitive.Root;
const PremiumDialogTrigger = DialogPrimitive.Trigger;
const PremiumDialogClose = DialogPrimitive.Close;

const PremiumDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/45 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[46rem] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 focus:outline-none",
        className,
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
PremiumDialogContent.displayName = "PremiumDialogContent";

type HeaderProps = {
  icon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  closeLabel?: string;
  className?: string | undefined;
};

function PremiumDialogHeader({ icon: Icon, title, description, closeLabel = "Close", className }: HeaderProps) {
  return (
    <div className={cn("relative flex items-center gap-4 border-b border-border bg-card px-5 py-5 md:px-8", className)}>
      <div className="pointer-events-none absolute inset-0 bg-modal-wave" />
      {Icon && (
        <span className="relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:flex">
          <Icon className="h-7 w-7" strokeWidth={1.75} />
        </span>
      )}
      <div className="relative min-w-0 flex-1 pe-10">
        <DialogPrimitive.Title className="text-2xl font-bold tracking-tight">{title}</DialogPrimitive.Title>
        {description && (
          <DialogPrimitive.Description className="mt-0.5 text-[0.9375rem] text-muted-foreground">
            {description}
          </DialogPrimitive.Description>
        )}
      </div>
      <DialogPrimitive.Close
        aria-label={closeLabel}
        className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-card transition-colors hover:text-primary sm:end-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </DialogPrimitive.Close>
    </div>
  );
}

function PremiumDialogBody({ className, children }: { className?: string | undefined; children: React.ReactNode }) {
  return <div className={cn("min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 md:px-8", className)}>{children}</div>;
}

function PremiumDialogFooter({ className, children }: { className?: string | undefined; children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col-reverse gap-3 border-t border-border bg-card px-5 py-4 sm:flex-row sm:justify-end md:px-8", className)}>
      {children}
    </div>
  );
}

export {
  PremiumDialog,
  PremiumDialogTrigger,
  PremiumDialogClose,
  PremiumDialogContent,
  PremiumDialogHeader,
  PremiumDialogBody,
  PremiumDialogFooter,
};