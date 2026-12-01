import { Archive, ArchiveRestore, CalendarDays, Copy, MoreVertical, Pencil, Pin, PinOff, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import { noteText, noteTone, type Note } from "@/lib/notes";
import { categoryChip, categoryIcons, toneTile } from "./note-styles";

type Props = {
  note: Note;
  onOpen: () => void;
  onTogglePin: () => void;
  onDuplicate: () => void;
  onToggleArchive: () => void;
  onDelete: () => void;
};

export function NoteCard({ note, onOpen, onTogglePin, onDuplicate, onToggleArchive, onDelete }: Props) {
  const { t, locale, formatDate } = useI18n();
  const text = noteText(note, locale);
  const Icon = categoryIcons[note.category];

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-3xl border bg-card p-5 shadow-card transition-all animate-fade-up hover:-translate-y-0.5 hover:shadow-pill",
        note.pinned ? "border-primary-glow ring-1 ring-primary-glow/40" : "border-border hover:border-primary-glow/60",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={cn("flex h-12 w-12 items-center justify-center rounded-xl", toneTile[noteTone(note)])}>
          <Icon className="h-6 w-6" strokeWidth={2} />
        </span>
        <div className="relative z-10 flex items-center gap-1">
          {note.pinned && (
            <span className="flex h-8 w-8 items-center justify-center text-primary" title={t("notes.pinned")}>
              <Pin className="h-4 w-4 fill-current" />
              <span className="sr-only">{t("notes.pinned")}</span>
            </span>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("notes.more", { title: text.title })}
              className="rounded-lg p-1.5 text-foreground hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              <MoreVertical className="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onSelect={onOpen}>
                <Pencil className="h-4 w-4" /> {t("notes.edit")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={onTogglePin}>
                {note.pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                {note.pinned ? t("notes.unpin") : t("notes.pin")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={onDuplicate}>
                <Copy className="h-4 w-4" /> {t("notes.duplicate")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={onToggleArchive}>
                {note.archived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
                {note.archived ? t("notes.unarchive") : t("notes.archive")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="h-4 w-4" /> {t("notes.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <h2 className="mt-3 text-xl font-bold tracking-tight">
        {/* Whole card opens the note; the menu above sits on top of this overlay. */}
        <button type="button" onClick={onOpen} className="text-start after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring/50">
          {text.title}
        </button>
      </h2>
      <p className="mt-1.5 line-clamp-2 text-[1rem] leading-snug text-muted-foreground">{text.content}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
        <span className="inline-flex items-center gap-2 text-[0.9375rem]">
          <CalendarDays className="h-5 w-5 text-muted-foreground" />
          <time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
        </span>
        <span className={cn("inline-flex h-8 items-center rounded-lg px-3 text-[0.875rem] font-semibold", categoryChip[note.category])}>
          {t(`notes.cat.${note.category}`)}
        </span>
      </div>
    </article>
  );
}
