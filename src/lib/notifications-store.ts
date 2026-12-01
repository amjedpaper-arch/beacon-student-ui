import { useSyncExternalStore } from "react";
import { notifications as seed, type Notification } from "./student-demo";

/** In-memory notification list shared by the header bell and the phone menu (resets on reload). */
let items: Notification[] = seed.map((n) => ({ ...n }));
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());

export const notificationsStore = {
  subscribe(fn: () => void) { listeners.add(fn); return () => { listeners.delete(fn); }; },
  get: () => items,
  markRead(id: string) { items = items.map((n) => (n.id === id ? { ...n, read: true } : n)); emit(); },
  markAllRead() { items = items.map((n) => ({ ...n, read: true })); emit(); },
  remove(id: string) { items = items.filter((n) => n.id !== id); emit(); },
  clear() { items = []; emit(); },
};

export function useNotifications() {
  return useSyncExternalStore(notificationsStore.subscribe, notificationsStore.get, () => seed);
}
