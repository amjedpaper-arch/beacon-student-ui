"use client";

import { CircleAlert, CircleCheck, Info, Loader2, TriangleAlert } from "lucide-react";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const tile = "flex h-10 w-10 items-center justify-center rounded-xl";

/** Beacon toasts: white rounded card, colored icon tile and side accent per type. */
const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    className="toaster group"
    icons={{
      success: <span className={`${tile} bg-success-soft text-success`}><CircleCheck className="h-5 w-5" /></span>,
      error: <span className={`${tile} bg-critical-soft text-critical`}><CircleAlert className="h-5 w-5" /></span>,
      warning: <span className={`${tile} bg-tone-amber-soft text-tone-amber`}><TriangleAlert className="h-5 w-5" /></span>,
      info: <span className={`${tile} bg-primary-soft text-primary`}><Info className="h-5 w-5" /></span>,
      loading: <span className={`${tile} bg-primary-soft text-primary`}><Loader2 className="h-5 w-5 animate-spin" /></span>,
    }}
    toastOptions={{
      unstyled: true,
      classNames: {
        toast:
          "group/toast relative flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-pill border-s-4",
        icon: "!m-0 !h-10 !w-10 shrink-0",
        content: "min-w-0 flex-1",
        title: "text-[0.9375rem] font-bold leading-snug",
        description: "mt-0.5 text-sm leading-snug text-muted-foreground",
        success: "border-s-success",
        error: "border-s-critical",
        warning: "border-s-tone-amber",
        info: "border-s-primary",
        default: "border-s-primary",
        actionButton:
          "!h-9 shrink-0 !rounded-full !bg-primary-soft !px-4 !text-sm !font-semibold !text-primary hover:!bg-primary hover:!text-primary-foreground",
        cancelButton: "!h-9 shrink-0 !rounded-full !bg-muted !px-4 !text-sm !font-semibold !text-muted-foreground",
      },
    }}
    {...props}
  />
);

export { Toaster };
