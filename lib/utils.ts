import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Difficulty } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDifficultyColor(diff: Difficulty) {
  switch (diff) {
    case "Easy":
      return { text: "#10b981", bg: "#064e3b", border: "rgba(16,185,129,0.3)" };
    case "Medium":
      return { text: "#f59e0b", bg: "#451a03", border: "rgba(245,158,11,0.3)" };
    case "Hard":
      return { text: "#ef4444", bg: "#450a0a", border: "rgba(239,68,68,0.3)" };
  }
}

export function getPlatformColor(platform: string) {
  switch (platform) {
    case "LeetCode":
      return { text: "#f97316", bg: "#431407" };
    case "DataLemur":
      return { text: "#3b82f6", bg: "#1e3a5f" };
    case "StrataScratch":
      return { text: "#8b5cf6", bg: "#3b1f6e" };
    default:
      return { text: "#64748b", bg: "#1e293b" };
  }
}

export function getStageProgress(
  stageProblems: { id: string }[],
  completed: Record<string, boolean>
) {
  const done = stageProblems.filter((p) => completed[p.id]).length;
  const total = stageProblems.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { done, total, pct };
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(date: Date) {
  return date.toISOString().split("T")[0];
}

export function isToday(dateStr: string) {
  return dateStr === formatDate(new Date());
}

export function isYesterday(dateStr: string) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateStr === formatDate(yesterday);
}
