"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { ProgressRing } from "@/components/ProgressRing";
import { StreakTracker } from "@/components/StreakTracker";
import { STAGES } from "@/data/stages";
import { useStore } from "@/store/useStore";
import { getStageProgress } from "@/lib/utils";
import {
  Trophy,
  Target,
  Flame,
  BarChart2,
  Bookmark,
  CheckCircle2,
  TrendingUp,
  Award,
  Zap,
  Clock,
} from "lucide-react";

const DIFF_COLORS: Record<string, string> = {
  Easy: "#10b981",
  Medium: "#f59e0b",
  Hard: "#ef4444",
};

export default function AnalyticsPage() {
  const { completed, bookmarks, streak } = useStore();

  const stats = useMemo(() => {
    const allProblems = STAGES.flatMap((s) => s.problems);
    const totalProblems = allProblems.length;
    const totalCompleted = Object.values(completed).filter(Boolean).length;
    const totalBookmarks = Object.values(bookmarks).filter(Boolean).length;
    const stagesCompleted = STAGES.filter(
      (s) => getStageProgress(s.problems, completed).pct === 100,
    ).length;

    const byDiff = {
      Easy: { total: 0, done: 0 },
      Medium: { total: 0, done: 0 },
      Hard: { total: 0, done: 0 },
    };
    allProblems.forEach((p) => {
      const d = p.difficulty as "Easy" | "Medium" | "Hard";
      if (byDiff[d]) {
        byDiff[d].total++;
        if (completed[p.id]) byDiff[d].done++;
      }
    });

    const byStage = STAGES.map((s) => ({
      ...getStageProgress(s.problems, completed),
      title: s.title,
      color: s.color,
      icon: s.icon,
      id: s.id,
    }));

    return {
      totalProblems,
      totalCompleted,
      totalBookmarks,
      stagesCompleted,
      byDiff,
      byStage,
    };
  }, [completed, bookmarks]);

  const overallPct = Math.round(
    (stats.totalCompleted / stats.totalProblems) * 100,
  );

  const STAT_CARDS = [
    {
      icon: CheckCircle2,
      label: "Problems Solved",
      value: stats.totalCompleted,
      max: stats.totalProblems,
      color: "#10b981",
    },
    {
      icon: Trophy,
      label: "Stages Completed",
      value: stats.stagesCompleted,
      max: STAGES.length,
      color: "#f59e0b",
    },
    {
      icon: Flame,
      label: "Current Streak",
      value: streak,
      max: null,
      color: "#f97316",
      suffix: "days",
    },
    {
      icon: Bookmark,
      label: "Bookmarked",
      value: stats.totalBookmarks,
      max: null,
      color: "#8b5cf6",
    },
  ];

  return (
    <div
      style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}
    >
      <NavBar />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />
        <main className="flex-1 p-6 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-1">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(16,185,129,0.2)",
                }}
              >
                <BarChart2 size={16} style={{ color: "#10b981" }} />
              </div>
              <h1 className="text-2xl font-black" style={{ color: "#e2e8f0" }}>
                Analytics
              </h1>
            </div>
            <p className="text-sm ml-11" style={{ color: "#64748b" }}>
              Your SQL mastery progress at a glance
            </p>
          </motion.div>

          {/* Overall ring + stat cards */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            {/* Ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 flex flex-col items-center justify-center p-8 rounded-2xl"
              style={{ background: "#0f172a", border: "1px solid #1e293b" }}
            >
              <ProgressRing pct={overallPct} size={160} color="#10b981" />
              <p
                className="mt-4 font-bold text-lg"
                style={{ color: "#e2e8f0" }}
              >
                Overall Progress
              </p>
              <p className="text-sm" style={{ color: "#64748b" }}>
                {stats.totalCompleted} / {stats.totalProblems} problems solved
              </p>
            </motion.div>

            {/* Stat cards grid */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-3">
              {STAT_CARDS.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="p-5 rounded-xl"
                  style={{
                    background: "#0f172a",
                    border: `1px solid ${card.color}20`,
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ background: `${card.color}15` }}
                    >
                      <card.icon size={16} style={{ color: card.color }} />
                    </div>
                  </div>
                  <div
                    className="text-3xl font-black font-mono mb-0.5"
                    style={{ color: card.color }}
                  >
                    {card.value}
                    {card.suffix ? (
                      <span
                        className="text-base font-normal ml-1"
                        style={{ color: "#64748b" }}
                      >
                        {card.suffix}
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                  {card.max && (
                    <p className="text-xs mb-2" style={{ color: "#475569" }}>
                      of {card.max}
                    </p>
                  )}
                  <p
                    className="text-xs font-medium"
                    style={{ color: "#94a3b8" }}
                  >
                    {card.label}
                  </p>
                  {card.max && (
                    <div
                      className="mt-2 h-1 rounded-full"
                      style={{ background: "#1e293b" }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${Math.round((card.value / card.max) * 100)}%`,
                        }}
                        transition={{ duration: 1, delay: 0.5 }}
                        style={{ background: card.color }}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Difficulty breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl mb-6"
            style={{ background: "#0f172a", border: "1px solid #1e293b" }}
          >
            <h2
              className="font-bold text-sm mb-5 flex items-center gap-2"
              style={{
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              <Target size={14} /> Difficulty Breakdown
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {(["Easy", "Medium", "Hard"] as const).map((diff) => {
                const d = stats.byDiff[diff];
                const pct =
                  d.total > 0 ? Math.round((d.done / d.total) * 100) : 0;
                return (
                  <div key={diff} className="text-center">
                    <div className="relative inline-flex mb-3">
                      <ProgressRing
                        pct={pct}
                        size={80}
                        color={DIFF_COLORS[diff]}
                        strokeWidth={6}
                      />
                    </div>
                    <p
                      className="font-bold text-sm"
                      style={{ color: DIFF_COLORS[diff] }}
                    >
                      {diff}
                    </p>
                    <p
                      className="text-xs font-mono mt-0.5"
                      style={{ color: "#64748b" }}
                    >
                      {d.done}/{d.total}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Stage progress */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl mb-6"
            style={{ background: "#0f172a", border: "1px solid #1e293b" }}
          >
            <h2
              className="font-bold text-sm mb-5 flex items-center gap-2"
              style={{
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              <TrendingUp size={14} /> Stage Progress
            </h2>
            <div className="space-y-3">
              {stats.byStage.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.04 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-base w-6 shrink-0">
                    {STAGES[i].icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-xs mb-1">
                      <span
                        className="truncate font-medium"
                        style={{ color: "#cbd5e1" }}
                      >
                        {s.title}
                      </span>
                      <span
                        className="font-mono ml-2 shrink-0"
                        style={{ color: s.color }}
                      >
                        {s.done}/{s.total}
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full"
                      style={{ background: "#1e293b" }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${s.pct}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + i * 0.04 }}
                        style={{
                          background: s.pct === 100 ? "#10b981" : s.color,
                        }}
                      />
                    </div>
                  </div>
                  {s.pct === 100 && (
                    <Award
                      size={14}
                      style={{ color: "#10b981", flexShrink: 0 }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <StreakTracker />
        </main>
      </div>
    </div>
  );
}
