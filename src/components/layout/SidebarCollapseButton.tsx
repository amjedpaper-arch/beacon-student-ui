import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const WIDTH = { expanded: "17.1875rem", collapsed: "5.5rem" };
/** Half of h-10/w-10: keeps the button centred on the sidebar's inner edge. */
const HALF = "1.25rem";

/**
 * Maximise / minimise control for the side menu: a white round button that
 * straddles the sidebar edge, sitting at the top of the menu just under the header.
 */
export function SidebarCollapseButton({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { t, dir } = useI18n();
  const rtl = dir === "rtl";
  const label = collapsed ? t("header.expand") : t("header.collapse");

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      aria-expanded={!collapsed}
      style={{ insetInlineStart: `calc(${collapsed ? WIDTH.collapsed : WIDTH.expanded} - ${HALF})` }}
      className={cn(
        "fixed top-[5.75rem] z-40 hidden h-10 w-10 items-center justify-center rounded-full",
        "bg-sidebar-primary text-sidebar-primary-foreground ring-1 ring-foreground/10 shadow-menu",
        "transition-[inset-inline-start,transform] duration-300 ease-out",
        "hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring",
        "lg:flex",
      )}
    >
      <ChevronLeft
        className={cn("h-5 w-5 transition-transform duration-300", collapsed !== rtl && "rotate-180")}
        strokeWidth={2.5}
      />
    </button>
  );
}
