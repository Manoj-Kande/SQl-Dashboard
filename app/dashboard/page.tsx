"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { STAGES } from "@/data/stages";
import { TOP50 } from "@/data/top50";
import { useStore } from "@/store/useStore";
import { getStageProgress, getDifficultyColor } from "@/lib/utils";
import {
  Trophy, Target, Flame, BarChart2, ChevronRight, CheckCircle2,
  Bookmark, Star, Filter, Search
} from "lucide-react";

type TabType = "roadmap" | "top50" | "bookmarks";

export default function DashboardPage() {
  const { completed, bookmarks, streak } = useStore();
  const [activeTab, setActiveTab] = useState<TabType>("roadmap");
  const [diffFilter, setDiffFilter] = useState("All");
  const [search, setSearch] = useState("");

  const totalProblems = STAGES.reduce((s, st) => s + st.problems.length, 0);
  const totalCompleted = Object.values(completed).filter(Boolean).length;
  const overallPct = Math.round((totalCompleted / totalProblems) * 100);
  const totalBookmarks = Object.values(bookmarks).filter(Boolean).length;
  const stagesCompleted = STAGES.filter(s => getStageProgress(s.problems, completed).pct === 100).length;

  const TABS: { id: TabType; label: string; icon: React.ElementType }[] = [
    { id: "roadmap", label: "Roadmap", icon: BarChart2 },
    { id: "top50", label: "Top 50", icon: Trophy },
    { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
  ];

  const filteredTop50 = TOP50.filter(p => {
    if (diffFilter !== "All" && p.difficulty !== diffFilter) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  // Bookmarked problems
  const bookmarkedProblems = STAGES.flatMap(s => s.problems).filter(p => bookmarks[p.id]);

  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <NavBar />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-black mb-1" style={{ color: "#e2e8f0" }}>SQL Mastery Dashboard</h1>
            <p className="text-sm" style={{ color: "#64748b" }}>Track your progress across all 9 stages</p>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              { icon: CheckCircle2, label: "Solved", value: totalCompleted, total: totalProblems, color: "#10b981" },
              { icon: BarChart2, label: "Progress", value: `${overallPct}%`, color: "#3b82f6" },
              { icon: Trophy, label: "Stages Done", value: stagesCompleted, total: STAGES.length, color: "#f97316" },
              { icon: Flame, label: "Day Streak", value: streak || 0, color: "#ef4444" },
            ].map(({ icon: Icon, label, value, total, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="p-4 rounded-xl"
                style={{ background: "#0f172a", border: `1px solid ${color}20` }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={14} style={{ color }} />
                  <span className="text-xs" style={{ color: "#64748b" }}>{label}</span>
                </div>
                <div className="text-2xl font-black font-mono" style={{ color }}>
                  {value}
                  {total && <span className="text-sm font-normal" style={{ color: "#475569" }}>/{total}</span>}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Overall progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6 p-4 rounded-xl"
            style={{ background: "#0f172a", border: "1px solid #1e293b" }}
          >
            <div className="flex justify-between text-xs mb-2" style={{ color: "#64748b" }}>
              <span className="font-medium">Overall Completion</span>
              <span className="font-mono font-bold" style={{ color: "#10b981" }}>{overallPct}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${overallPct}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                style={{ background: "linear-gradient(90deg, #10b981, #3b82f6, #8b5cf6)" }}
              />
            </div>
            <div className="flex justify-between text-xs mt-2" style={{ color: "#475569" }}>
              {STAGES.map(s => {
                const { pct } = getStageProgress(s.problems, completed);
                return (
                  <div key={s.id} className="w-4 h-4 rounded-sm flex items-center justify-center" title={s.title}
                    style={{ background: pct === 100 ? s.color : pct > 0 ? `${s.color}40` : "#1e293b" }}>
                    <span style={{ fontSize: 7 }}>{pct === 100 ? "✓" : ""}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 p-1 rounded-xl" style={{ background: "#080d1a", border: "1px solid #1e293b" }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all"
                style={activeTab === tab.id
                  ? { background: "#10b981", color: "#0a0f1e" }
                  : { color: "#64748b" }}
              >
                <tab.icon size={14} />
                {tab.label}
                {tab.id === "bookmarks" && totalBookmarks > 0 && (
                  <span className="text-xs px-1.5 rounded-full" style={{ background: "rgba(245,158,11,0.2)", color: "#f59e0b" }}>
                    {totalBookmarks}
                  </span>
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "roadmap" && (
              <motion.div key="roadmap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="space-y-3">
                  {STAGES.map((stage, i) => {
                    const { done, total, pct } = getStageProgress(stage.problems, completed);
                    return (
                      <motion.div
                        key={stage.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Link href={`/stage/${stage.slug}`}>
                          <div
                            className="p-4 rounded-xl cursor-pointer transition-all duration-200"
                            style={{ background: "#0f172a", border: `1px solid ${stage.color}25` }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLDivElement).style.borderColor = `${stage.color}60`;
                              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 24px ${stage.color}10`;
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLDivElement).style.borderColor = `${stage.color}25`;
                              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                            }}
                          >
                            <div className="flex items-center gap-4">
                              {/* Stage icon */}
                              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                                style={{ background: `${stage.color}15`, border: `1px solid ${stage.color}30` }}>
                                {stage.icon}
                              </div>

                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="text-xs font-mono" style={{ color: stage.color }}>Stage {stage.id}</span>
                                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#1e293b", color: "#64748b" }}>
                                    {stage.difficulty}
                                  </span>
                                  {pct === 100 && (
                                    <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                                      style={{ background: "rgba(16,185,129,0.2)", color: "#10b981" }}>
                                      ✓ Complete
                                    </span>
                                  )}
                                </div>
                                <div className="font-bold text-sm mb-2" style={{ color: "#e2e8f0" }}>{stage.title}</div>
                                <div className="progress-bar">
                                  <motion.div
                                    className="progress-bar-fill"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.8, delay: i * 0.05 }}
                                    style={{ background: stage.color }}
                                  />
                                </div>
                              </div>

                              {/* Right side */}
                              <div className="text-right shrink-0">
                                <div className="font-mono font-bold text-sm" style={{ color: stage.color }}>{done}/{total}</div>
                                <div className="text-xs" style={{ color: "#475569" }}>solved</div>
                                <ChevronRight size={16} className="mt-1 ml-auto" style={{ color: "#334155" }} />
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "top50" && (
              <motion.div key="top50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-2 flex-1 min-w-48 px-3 py-2 rounded-lg"
                    style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
                    <Search size={13} style={{ color: "#475569" }} />
                    <input
                      type="text" value={search} onChange={e => setSearch(e.target.value)}
                      placeholder="Search problems..."
                      className="flex-1 bg-transparent text-sm outline-none"
                      style={{ color: "#e2e8f0" }}
                    />
                  </div>
                  <div className="flex gap-1">
                    {["All", "Easy", "Medium", "Hard"].map(d => (
                      <button key={d} onClick={() => setDiffFilter(d)}
                        className="px-3 py-2 rounded-lg text-xs font-medium transition-all"
                        style={diffFilter === d
                          ? { background: "#10b981", color: "#0a0f1e" }
                          : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-xs mb-3" style={{ color: "#475569" }}>
                  {filteredTop50.length} problems · {filteredTop50.filter(p => completed[p.id]).length} solved
                </div>
                <div className="space-y-2">
                  {filteredTop50.map((p, i) => {
                    const dc = getDifficultyColor(p.difficulty);
                    const isDone = !!completed[p.id];
                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.02 }}
                        className="flex items-center gap-3 p-3 rounded-xl transition-all"
                        style={{
                          background: isDone ? "#080d1a" : "#0f172a",
                          border: `1px solid ${isDone ? "#0f2020" : "#1e293b"}`,
                          opacity: isDone ? 0.65 : 1
                        }}
                      >
                        <span className="text-xs font-mono w-6 text-right shrink-0" style={{ color: "#334155" }}>#{i + 1}</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded shrink-0"
                          style={{ background: "#1e293b", color: "#475569" }}>
                          {p.id}
                        </span>
                        <a href={p.url} target="_blank" rel="noopener noreferrer"
                          className="flex-1 text-sm font-medium hover:underline truncate"
                          style={{ color: isDone ? "#475569" : "#e2e8f0", textDecoration: isDone ? "line-through" : "none" }}>
                          {p.title}
                        </a>
                        <span className="text-xs px-2 py-0.5 rounded-full font-mono shrink-0"
                          style={{ background: "#1e293b", color: "#64748b" }}>
                          {p.tag}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full shrink-0"
                          style={{ background: dc.bg, color: dc.text }}>
                          {p.difficulty}
                        </span>
                        {isDone && <CheckCircle2 size={14} style={{ color: "#10b981", shrink: 0 }} />}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "bookmarks" && (
              <motion.div key="bookmarks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {bookmarkedProblems.length === 0 ? (
                  <div className="text-center py-16">
                    <Bookmark size={40} className="mx-auto mb-4" style={{ color: "#1e293b" }} />
                    <p className="font-medium mb-2" style={{ color: "#64748b" }}>No bookmarks yet</p>
                    <p className="text-sm" style={{ color: "#334155" }}>Bookmark problems from any stage to review them here</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs mb-3" style={{ color: "#475569" }}>{bookmarkedProblems.length} bookmarked problems</p>
                    {bookmarkedProblems.map((p, i) => {
                      const dc = getDifficultyColor(p.difficulty);
                      return (
                        <motion.div
                          key={p.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.03 }}
                          className="flex items-center gap-3 p-3 rounded-xl"
                          style={{ background: "#0f172a", border: "1px solid rgba(245,158,11,0.2)" }}
                        >
                          <Star size={13} style={{ color: "#f59e0b" }} />
                          <a href={p.url} target="_blank" rel="noopener noreferrer"
                            className="flex-1 text-sm font-medium hover:underline"
                            style={{ color: "#e2e8f0" }}>
                            {p.title}
                          </a>
                          <span className="text-xs" style={{ color: "#64748b" }}>{p.platform}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full"
                            style={{ background: dc.bg, color: dc.text }}>
                            {p.difficulty}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
