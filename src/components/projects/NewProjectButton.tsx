import { Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function NewProjectButton({ onNew }: { onNew: () => void }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={onNew}
      className="inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-primary-btn px-7 text-[1.0625rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5"
    >
      <Plus className="h-5 w-5" strokeWidth={2.5} />
      {t("projects.new")}
    </button>
  );
}
