"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { INTERVIEW_NOTES } from "@/data/cheatsheets";
import { CheckCircle2, Circle, ChevronDown, ChevronUp, Target } from "lucide-react";
import { useStore } from "@/store/useStore";

const SQL_EXEC_ORDER = [
  { step: "FROM / JOIN", detail: "Tables are loaded and joined", color: "#10b981" },
  { step: "WHERE", detail: "Row-level filters applied (no aggregates here)", color: "#3b82f6" },
  { step: "GROUP BY", detail: "Rows are grouped by specified columns", color: "#8b5cf6" },
  { step: "HAVING", detail: "Group-level filters (can use aggregates)", color: "#f97316" },
  { step: "SELECT", detail: "Columns computed, aliases assigned", color: "#ec4899" },
  { step: "DISTINCT", detail: "Duplicate rows removed", color: "#f59e0b" },
  { step: "ORDER BY", detail: "Results sorted (can use SELECT aliases)", color: "#06b6d4" },
  { step: "LIMIT / OFFSET", detail: "Row count capped, pagination applied", color: "#a855f7" },
];

const COMPLEXITY = [
  { name: "Beginner", topics: ["SELECT", "WHERE", "ORDER BY", "LIMIT", "DISTINCT", "LIKE", "BETWEEN", "IS NULL"], color: "#10b981" },
  { name: "Intermediate", topics: ["GROUP BY", "HAVING", "JOIN types", "Subqueries", "CASE WHEN", "CTEs", "UNION"], color: "#3b82f6" },
  { name: "Advanced", topics: ["Window Functions", "Ranking (ROW_NUMBER, RANK, DENSE_RANK)", "Running totals", "LAG / LEAD", "Recursive CTEs", "Gaps & Islands", "PIVOT"], color: "#8b5cf6" },
  { name: "FAANG Level", topics: ["Median calculation", "Cohort analysis", "Funnel analysis", "Performance tuning", "Sargable predicates", "Index-aware querying"], color: "#f97316" },
];

export default function InterviewNotesPage() {
  const [expanded, setExpanded] = useState<string | null>("Most Common Patterns");
  const [checkedTips, setCheckedTips] = useState<Set<string>>(new Set());

  const toggleTip = (key: string) => {
    setCheckedTips(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };

  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <NavBar />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-black mb-1" style={{ color: "#e2e8f0" }}>Interview Notes</h1>
            <p className="text-sm" style={{ color: "#64748b" }}>
              FAANG-grade SQL interview tips, patterns, and common mistakes
            </p>
          </motion.div>

          {/* SQL Execution Order */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 p-5 rounded-2xl"
            style={{ background: "#0f172a", border: "1px solid rgba(16,185,129,0.2)" }}
          >
            <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#10b981" }}>
              📋 SQL Execution Order — Memorize This
            </div>
            <div className="space-y-2">
              {SQL_EXEC_ORDER.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ background: `${s.color}20`, color: s.color, border: `1px solid ${s.color}30` }}>
                    {i + 1}
                  </div>
                  <div className="font-mono font-bold text-sm shrink-0" style={{ color: s.color, minWidth: 120 }}>{s.step}</div>
                  <div className="text-xs" style={{ color: "#64748b" }}>{s.detail}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Complexity Ladder */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 p-5 rounded-2xl"
            style={{ background: "#0f172a", border: "1px solid #1e293b" }}
          >
            <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#94a3b8" }}>
              🪜 SQL Skill Ladder
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPLEXITY.map((level, i) => (
                <motion.div
                  key={level.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="p-4 rounded-xl"
                  style={{ background: "#080d1a", border: `1px solid ${level.color}25` }}
                >
                  <div className="font-bold text-sm mb-2" style={{ color: level.color }}>{level.name}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {level.topics.map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: `${level.color}15`, color: level.color }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interview tip sections */}
          <div className="space-y-3">
            {INTERVIEW_NOTES.map((section, si) => {
              const isOpen = expanded === section.category;
              const sectionDone = section.tips.filter((_, ti) => checkedTips.has(`${section.category}-${ti}`)).length;
              return (
                <motion.div
                  key={section.category}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: si * 0.07 }}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: "#0f172a", border: `1px solid ${isOpen ? section.color + "40" : "#1e293b"}` }}
                >
                  <button
                    onClick={() => setExpanded(isOpen ? null : section.category)}
                    className="w-full flex items-center gap-3 p-4 text-left"
                    style={{ background: isOpen ? `${section.color}08` : "transparent" }}
                  >
                    <span className="text-xl">{section.icon}</span>
                    <div className="flex-1">
                      <div className="font-bold text-sm" style={{ color: isOpen ? section.color : "#e2e8f0" }}>
                        {section.category}
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: "#64748b" }}>
                        {sectionDone}/{section.tips.length} reviewed
                      </div>
                    </div>
                    {/* Mini progress */}
                    <div className="hidden sm:flex gap-1">
                      {section.tips.map((_, ti) => (
                        <div key={ti} className="w-1.5 h-1.5 rounded-full"
                          style={{ background: checkedTips.has(`${section.category}-${ti}`) ? section.color : "#1e293b" }} />
                      ))}
                    </div>
                    {isOpen ? <ChevronUp size={16} style={{ color: section.color }} /> : <ChevronDown size={16} style={{ color: "#334155" }} />}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-4 pb-4 space-y-2">
                          {section.tips.map((tip, ti) => {
                            const key = `${section.category}-${ti}`;
                            const done = checkedTips.has(key);
                            return (
                              <motion.div
                                key={ti}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: ti * 0.04 }}
                                onClick={() => toggleTip(key)}
                                className="flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all"
                                style={{
                                  background: done ? `${section.color}08` : "#080d1a",
                                  border: `1px solid ${done ? section.color + "30" : "#1a2035"}`
                                }}
                              >
                                {done
                                  ? <CheckCircle2 size={15} style={{ color: section.color, marginTop: 1, shrink: 0 }} />
                                  : <Circle size={15} style={{ color: "#334155", marginTop: 1, shrink: 0 }} />}
                                <span className="text-sm leading-relaxed"
                                  style={{ color: done ? "#64748b" : "#94a3b8", textDecoration: done ? "line-through" : "none" }}>
                                  {tip}
                                </span>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 p-5 rounded-2xl"
            style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)" }}
          >
            <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#8b5cf6" }}>
              <Target size={12} className="inline mr-1.5" />
              Interview Day Checklist
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {[
                "✅ Clarify schema before writing",
                "✅ Think out loud — explain your approach",
                "✅ Check for NULLs in join keys",
                "✅ State complexity tradeoffs",
                "✅ Mention indexes where relevant",
                "✅ Test with edge cases (empty table, all NULLs)",
                "✅ Know RANK vs DENSE_RANK difference",
                "✅ Anti-join = LEFT JOIN ... WHERE IS NULL",
              ].map(item => (
                <div key={item} className="text-xs py-1.5 px-3 rounded-lg"
                  style={{ background: "#0f172a", color: "#94a3b8" }}>
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
