"use client";

import { useEffect, useMemo, useState } from "react";
import { useNavigate, useAppSearch } from "@/lib/router";
import { NotebookPen } from "lucide-react";
import { toast } from "sonner";
import { NotesHero } from "@/components/notes/NotesHero";
import { NoteFilters } from "@/components/notes/NoteFilters";
import { NotesToolbar } from "@/components/notes/NotesToolbar";
import { NoteCard } from "@/components/notes/NoteCard";
import { NoteFormDialog } from "@/components/notes/NoteFormDialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useNotes } from "@/components/notes/useNotes";
import { useI18n } from "@/lib/i18n";
import { noteText, queryNotes, type Note, type NoteDateRange, type NoteFilter, type NoteSort } from "@/lib/notes";

type NotesSearch = { note?: string; action?: "new" };


const validateSearch = (s: Record<string, unknown>): NotesSearch => ({
    ...(typeof s["note"] === "string" ? { note: s["note"] } : {}),
    ...(s["action"] === "new" ? { action: "new" as const } : {}),
  });

export function PrivateNotesPage() {
  const { t, locale } = useI18n();
  const { notes, loaded, upsert, update, remove } = useNotes();
  const search = useAppSearch(validateSearch);
  const navigate = useNavigate();
  const [filter, setFilter] = useState<NoteFilter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<NoteSort>("updated");
  const [range, setRange] = useState<NoteDateRange>("any");
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [archived, setArchived] = useState(false);
  const [deleting, setDeleting] = useState<Note | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);

  const visible = useMemo(
    () => queryNotes(notes, { filter, search: query, sort, range, pinnedOnly, archived }),
    [notes, filter, query, sort, range, pinnedOnly, archived],
  );

  const openNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };
  const openEdit = (note: Note) => {
    setEditing(note);
    setDialogOpen(true);
  };

  // Opened from search: ?note=<id> opens that note, ?action=new starts a new one.
  useEffect(() => {
    if (!loaded || (!search.note && !search.action)) return;
    const target = search.note ? notes.find((n) => n.id === search.note) : undefined;
    if (target) openEdit(target);
    else if (search.action === "new") openNew();
    void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, search.note, search.action]);

  return (
    <>
      <NotesHero />
      <NoteFilters value={filter} onChange={setFilter} onNew={openNew} />
      <NotesToolbar
        search={query}
        onSearch={setQuery}
        sort={sort}
        onSort={setSort}
        range={range}
        onRange={setRange}
        pinnedOnly={pinnedOnly}
        onPinnedOnly={setPinnedOnly}
        archived={archived}
        onArchived={setArchived}
      />

      {visible.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <NotebookPen className="h-7 w-7" />
          </span>
          <p className="mt-4 text-xl font-bold">{archived ? t("notes.emptyArchivedTitle") : t("notes.emptyTitle")}</p>
          <p className="mt-1 text-muted-foreground">{archived ? t("notes.emptyArchivedText") : t("notes.emptyText")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {visible.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onOpen={() => openEdit(note)}
              onTogglePin={() => {
                update(note.id, { pinned: !note.pinned });
                toast.success(note.pinned ? t("notes.toastUnpinned") : t("notes.toastPinned"));
              }}
              onDuplicate={() => {
                const text = noteText(note, locale);
                const now = new Date().toISOString();
                upsert({
                  ...note,
                  id: crypto.randomUUID(),
                  title: `${text.title} ${t("notes.copySuffix")}`,
                  content: text.content,
                  pinned: false,
                  createdAt: now,
                  updatedAt: now,
                });
                toast.success(t("notes.toastDuplicated"));
              }}
              onToggleArchive={() => {
                update(note.id, { archived: !note.archived });
                toast.success(note.archived ? t("notes.toastUnarchived") : t("notes.toastArchived"));
              }}
              onDelete={() => setDeleting(note)}
            />
          ))}
        </div>
      )}

      <NoteFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        note={editing}
        defaultCategory={filter === "all" ? undefined : filter}
        onSubmit={(note) => {
          upsert(note);
          toast.success(editing ? t("notes.toastUpdated") : t("notes.toastCreated"));
        }}
      />

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("notes.deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{deleting ? `“${noteText(deleting, locale).title}” — ` : ""}{t("notes.deleteText")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("form.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const note = deleting;
                if (!note) return;
                remove(note.id);
                setDeleting(null);
                toast(t("notes.toastDeleted"), { action: { label: t("notes.undo"), onClick: () => upsert(note) } });
              }}
            >
              {t("notes.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
