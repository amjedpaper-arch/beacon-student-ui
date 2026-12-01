import { useState } from "react";
import { useNavigate } from "@/lib/router";
import { Award, Bell, BellOff, BookOpen, CheckCheck, FileText, HeartPulse, SquareCheckBig, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useTx } from "@/components/student/kit";
import { notificationsStore, useNotifications } from "@/lib/notifications-store";
import type { Notification } from "@/lib/student-demo";
import { cn } from "@/lib/utils";

const kindIcon: Record<Notification["kind"], typeof Bell> = { task: SquareCheckBig, course: BookOpen, badge: Award, wellbeing: HeartPulse, cv: FileText };

/** Header bell with a popover notification center. `className` styles the trigger; `ring` the unread dot outline. */
export function NotificationBell({ className, ring, iconClass = "h-6 w-6" }: { className: string; ring: string; iconClass?: string }) {
  const { tx, ui } = useTx();
  const list = useNotifications();
  const [tab, setTab] = useState<"all" | "unread">("all");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const unread = list.filter((n) => !n.read).length;
  const shown = tab === "all" ? list : list.filter((n) => !n.read);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger aria-label={`${tx("Notifications", "الإشعارات")}${unread ? ` (${unread})` : ""}`} className={cn(className, "relative")}>
        <Bell className={iconClass} />
        {unread > 0 && <span className={cn("absolute end-2 top-1.5 h-2.5 w-2.5 rounded-full bg-notify ring-2", ring)} />}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(24rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
          <p className="font-bold">{tx("Notifications", "الإشعارات")}</p>
          <button type="button" disabled={!unread} onClick={() => notificationsStore.markAllRead()} className="flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold text-primary hover:bg-accent disabled:opacity-40">
            <CheckCheck className="h-4 w-4" />{tx("Mark all read", "تعليم الكل كمقروء")}
          </button>
        </div>
        <div role="tablist" className="flex gap-1 px-4 pt-3">
          {(["all", "unread"] as const).map((id) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cn("rounded-full px-3 py-1 text-xs font-semibold", tab === id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
              {id === "all" ? tx("All", "الكل") : `${tx("Unread", "غير مقروء")} (${unread})`}
            </button>
          ))}
        </div>
        <ul className="max-h-96 overflow-y-auto p-2">
          {shown.length === 0 && (
            <li className="flex flex-col items-center gap-2 px-4 py-10 text-center text-sm text-muted-foreground">
              <BellOff className="h-8 w-8" />{tab === "unread" ? tx("You're all caught up.", "لا جديد، أنت مطّلع على كل شيء.") : tx("No notifications yet.", "لا توجد إشعارات بعد.")}
            </li>
          )}
          {shown.map((n) => {
            const Icon = kindIcon[n.kind];
            return (
              <li key={n.id} className={cn("group relative flex gap-3 rounded-2xl p-3 hover:bg-accent", !n.read && "bg-primary-soft/50")}>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-muted text-primary"><Icon className="h-4 w-4" /></span>
                <button type="button" onClick={() => { notificationsStore.markRead(n.id); setOpen(false); void navigate({ href: n.link }); }} className="min-w-0 flex-1 text-start">
                  <p className={cn("text-sm", !n.read && "font-bold")}>{n.title[ui]}</p>
                  <p className="text-xs text-muted-foreground">{n.body[ui]}</p>
                  <p className="mt-1 text-[0.6875rem] text-muted-foreground">{n.time[ui]}</p>
                </button>
                <button type="button" aria-label={tx("Dismiss", "إخفاء")} onClick={() => notificationsStore.remove(n.id)} className="h-7 w-7 shrink-0 rounded-full text-muted-foreground hover:bg-muted"><X className="mx-auto h-4 w-4" /></button>
              </li>
            );
          })}
        </ul>
        {list.length > 0 && <div className="border-t border-border p-2 text-center"><button type="button" onClick={() => notificationsStore.clear()} className="rounded-full px-3 py-1 text-xs text-muted-foreground hover:bg-accent">{tx("Clear all", "مسح الكل")}</button></div>}
      </PopoverContent>
    </Popover>
  );
}
