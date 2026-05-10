"use client";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { ProblemCard } from "@/components/ProblemCard";
import { STAGES } from "@/data/stages";
import { useStore } from "@/store/useStore";
import { getStageProgress } from "@/lib/utils";
import {
  ChevronLeft, ChevronRight, Code2, Lightbulb,
  BookOpen, Filter, Search, CheckCircle2, Circle
} from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function StagePage({ params }: PageProps) {
  const { slug } = use(params);
  const stage = STAGES.find((s) => s.slug === slug);
  if (!stage) notFound();

  const { completed } = useStore();
  const { done, total, pct } = getStageProgress(stage.problems, completed);
  const stageIndex = STAGES.findIndex((s) => s.slug === slug);
  const prevStage = STAGES[stageIndex - 1];
  const nextStage = STAGES[stageIndex + 1];

  const [showSyntax, setShowSyntax] = useState(false);
  const [diffFilter, setDiffFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState("All");

  const filtered = stage.problems.filter(p => {
    if (diffFilter !== "All" && p.difficulty !== diffFilter) return false;
    if (platformFilter !== "All" && p.platform !== platformFilter) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) &&
      !p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  const platforms = ["All", ...Array.from(new Set(stage.problems.map(p => p.platform)))];

  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <NavBar />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs mb-4" style={{ color: "#475569" }}>
            <Link href="/dashboard" className="hover:text-text-primary transition-colors">Dashboard</Link>
            <ChevronRight size={12} />
            <span style={{ color: stage.color }}>Stage {stage.id}</span>
            <ChevronRight size={12} />
            <span style={{ color: "#94a3b8" }}>{stage.title}</span>
          </div>

          {/* Stage Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-2xl mb-6"
            style={{ background: `linear-gradient(135deg, ${stage.colorDim} 0%, #0f172a 100%)`, border: `1px solid ${stage.color}30` }}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                style={{ background: `${stage.color}20`, border: `2px solid ${stage.color}40`, boxShadow: `0 0 20px ${stage.color}25` }}>
                {stage.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full"
                    style={{ background: `${stage.color}20`, color: stage.color }}>
                    Stage {stage.id} · {stage.difficulty}
                  </span>
                  {pct === 100 && (
                    <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                      style={{ background: "rgba(16,185,129,0.2)", color: "#10b981" }}>
                      ✓ Completed
                    </span>
                  )}
                </div>
                <h1 className="text-xl font-black mb-1" style={{ color: "#e2e8f0" }}>{stage.title}</h1>
                <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>{stage.desc}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-black font-mono" style={{ color: stage.color }}>{pct}%</div>
                <div className="text-xs" style={{ color: "#475569" }}>{done}/{total}</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4 progress-bar">
              <motion.div
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                style={{ background: `linear-gradient(90deg, ${stage.color}, ${stage.color}99)` }}
              />
            </div>
          </motion.div>

          {/* Key Pattern */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex gap-3 p-4 rounded-xl mb-5"
            style={{ background: `${stage.color}08`, border: `1px solid ${stage.color}25`, borderLeft: `3px solid ${stage.color}` }}
          >
            <Lightbulb size={16} style={{ color: stage.color, shrink: 0, marginTop: 2 }} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: stage.color }}>Key Pattern</p>
              <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>{stage.pattern}</p>
            </div>
          </motion.div>

          {/* Concepts */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#475569" }}>
              <BookOpen size={11} className="inline mr-1.5" />Concepts Covered
            </p>
            <div className="flex flex-wrap gap-2">
              {stage.concepts.map((c, i) => (
                <motion.span
                  key={c}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium"
                  style={{ background: `${stage.color}12`, color: stage.color, border: `1px solid ${stage.color}25` }}
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Syntax Reference */}
          {stage.syntax && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-5">
              <button
                onClick={() => setShowSyntax(v => !v)}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2 transition-colors"
                style={{ color: showSyntax ? stage.color : "#475569" }}
              >
                <Code2 size={12} />
                Syntax Reference
                <span style={{ color: "#334155" }}>{showSyntax ? "▲" : "▼"}</span>
              </button>
              <AnimatePresence>
                {showSyntax && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    style={{ overflow: "hidden" }}
                  >
                    <pre className="code-block">{stage.syntax}</pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Problems section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#475569" }}>
                Problems · {filtered.length} shown
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-4">
              <div className="flex items-center gap-2 flex-1 min-w-44 px-3 py-2 rounded-lg"
                style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
                <Search size={13} style={{ color: "#475569" }} />
                <input
                  type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search problems or tags..."
                  className="flex-1 bg-transparent text-sm outline-none"
                  style={{ color: "#e2e8f0" }}
                />
              </div>
              <div className="flex gap-1 flex-wrap">
                {["All", "Easy", "Medium", "Hard"].map(d => (
                  <button key={d} onClick={() => setDiffFilter(d)}
                    className="px-3 py-2 rounded-lg text-xs font-medium transition-all"
                    style={diffFilter === d
                      ? { background: stage.color, color: "#0a0f1e" }
                      : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}>
                    {d}
                  </button>
                ))}
              </div>
              {platforms.length > 2 && (
                <div className="flex gap-1">
                  {platforms.map(pl => (
                    <button key={pl} onClick={() => setPlatformFilter(pl)}
                      className="px-3 py-2 rounded-lg text-xs font-medium transition-all"
                      style={platformFilter === pl
                        ? { background: "#3b82f6", color: "#fff" }
                        : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}>
                      {pl}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Problem list */}
            <div className="space-y-2">
              <AnimatePresence>
                {filtered.map((problem, i) => (
                  <motion.div
                    key={problem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <ProblemCard problem={problem} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <div className="text-center py-12" style={{ color: "#475569" }}>
                  <Filter size={32} className="mx-auto mb-3 opacity-30" />
                  <p>No problems match your filters</p>
                </div>
              )}
            </div>
          </div>

          {/* Stage navigation */}
          <div className="flex gap-3 mt-8">
            {prevStage ? (
              <Link href={`/stage/${prevStage.slug}`} className="flex-1">
                <div className="flex items-center gap-3 p-4 rounded-xl transition-all"
                  style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = prevStage.color + "50"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#1e293b"}>
                  <ChevronLeft size={18} style={{ color: "#475569" }} />
                  <div>
                    <div className="text-xs" style={{ color: "#475569" }}>Previous</div>
                    <div className="text-sm font-medium" style={{ color: "#e2e8f0" }}>{prevStage.title}</div>
                  </div>
                </div>
              </Link>
            ) : <div className="flex-1" />}
            {nextStage ? (
              <Link href={`/stage/${nextStage.slug}`} className="flex-1">
                <div className="flex items-center justify-end gap-3 p-4 rounded-xl transition-all"
                  style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = nextStage.color + "50"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#1e293b"}>
                  <div className="text-right">
                    <div className="text-xs" style={{ color: "#475569" }}>Next</div>
                    <div className="text-sm font-medium" style={{ color: "#e2e8f0" }}>{nextStage.title}</div>
                  </div>
                  <ChevronRight size={18} style={{ color: "#475569" }} />
                </div>
              </Link>
            ) : <div className="flex-1" />}
          </div>
        </main>
      </div>
    </div>
  );
}
