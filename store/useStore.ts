"use client";
import { create } from "zustand";
import type { StoreState } from "@/types";
import { formatDate, isToday, isYesterday } from "@/lib/utils";

const loadFromStorage = <T>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = <T>(key: string, value: T) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

export const useStore = create<StoreState>((set, get) => ({
  completed: loadFromStorage("sql_completed", {}),
  bookmarks: loadFromStorage("sql_bookmarks", {}),
  streak: loadFromStorage("sql_streak", 0),
  lastActiveDate: loadFromStorage<string | null>("sql_last_active", null),
  notes: loadFromStorage("sql_notes", {}),
  theme: loadFromStorage<"dark" | "light">("sql_theme", "dark"),
  sidebarOpen: true,

  toggleCompleted: (id: string) => {
    const { completed } = get();
    const next = { ...completed, [id]: !completed[id] };
    saveToStorage("sql_completed", next);
    set({ completed: next });
    // Update streak
    get().updateStreak();
  },

  toggleBookmark: (id: string) => {
    const { bookmarks } = get();
    const next = { ...bookmarks, [id]: !bookmarks[id] };
    saveToStorage("sql_bookmarks", next);
    set({ bookmarks: next });
  },

  setNote: (id: string, note: string) => {
    const { notes } = get();
    const next = { ...notes, [id]: note };
    saveToStorage("sql_notes", next);
    set({ notes: next });
  },

  toggleTheme: () => {
    const { theme } = get();
    const next = theme === "dark" ? "light" : "dark";
    saveToStorage("sql_theme", next);
    set({ theme: next });
  },

  toggleSidebar: () => {
    set((s) => ({ sidebarOpen: !s.sidebarOpen }));
  },

  updateStreak: () => {
    const { lastActiveDate, streak } = get();
    const today = formatDate(new Date());
    if (lastActiveDate === today) return;
    let newStreak = streak;
    if (lastActiveDate && isYesterday(lastActiveDate)) {
      newStreak = streak + 1;
    } else if (!lastActiveDate || (!isToday(lastActiveDate) && !isYesterday(lastActiveDate))) {
      newStreak = 1;
    }
    saveToStorage("sql_streak", newStreak);
    saveToStorage("sql_last_active", today);
    set({ streak: newStreak, lastActiveDate: today });
  },
}));
