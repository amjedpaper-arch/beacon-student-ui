import { useCallback, useEffect, useState } from "react";
import { sampleNotes, type Note } from "@/lib/notes";

const STORAGE_KEY = "beacon.private-notes.v1";

/** Reads the saved notes once (e.g. for search) without subscribing to changes. */
export function loadStoredNotes(): Note[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Note[]) : sampleNotes;
  } catch {
    return sampleNotes;
  }
}

/** Notes are kept in this browser only (no account/database yet). */
export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(sampleNotes);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setNotes(loadStoredNotes());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes, loaded]);

  const upsert = useCallback((note: Note) => {
    setNotes((prev) => (prev.some((n) => n.id === note.id) ? prev.map((n) => (n.id === note.id ? note : n)) : [note, ...prev]));
  }, []);

  const update = useCallback((id: string, patch: Partial<Note>) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  }, []);

  const remove = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return { notes, loaded, upsert, update, remove };
}
