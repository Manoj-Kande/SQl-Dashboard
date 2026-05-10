export type Difficulty = "Easy" | "Medium" | "Hard";
export type Platform = "LeetCode" | "DataLemur" | "StrataScratch" | "HackerRank";

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  platform: Platform;
  url: string;
  tags: string[];
  note?: string;
  stageId?: string | number;
}

export interface Concept {
  name: string;
  desc: string;
}

export interface Stage {
  id: number;
  slug: string;
  title: string;
  icon: string;
  color: string;
  colorDim: string;
  desc: string;
  pattern: string;
  difficulty: string;
  concepts: string[];
  problems: Problem[];
  syntax?: string;
}

export interface CheatsheetItem {
  name: string;
  desc: string;
  sql: string;
}

export interface CompanyQuestion {
  id: string;
  company: string;
  day?: string;
  topic: string;
  difficulty: Difficulty;
  title: string;
  desc: string;
  url: string;
}

export interface TopicMeta {
  id: string;
  label: string;
  color: string;
  icon: string;
  title: string;
  concepts: Concept[];
  patterns: string[];
  syntax: string;
  problems: Problem[];
}

export interface Resource {
  name: string;
  url: string;
  desc: string;
  badge: string;
  color: string;
  bg: string;
}

export interface StoreState {
  completed: Record<string, boolean>;
  bookmarks: Record<string, boolean>;
  streak: number;
  lastActiveDate: string | null;
  notes: Record<string, string>;
  theme: "dark" | "light";
  sidebarOpen: boolean;
  toggleCompleted: (id: string) => void;
  toggleBookmark: (id: string) => void;
  setNote: (id: string, note: string) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  updateStreak: () => void;
}
