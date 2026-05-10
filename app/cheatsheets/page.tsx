"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { CHEATSHEET } from "@/data/cheatsheets";
import { JoinVisualizer } from "@/components/JoinVisualizer";
import { WindowFunctionsGuide } from "@/components/WindowFunctionsGuide";
import { ChevronDown, ChevronUp, Copy, Check, Code2, BookOpen, Zap, AlertTriangle } from "lucide-react";

type Tab = "joins" | "window" | "patterns" | "nulls";

const TABS: { id: Tab; label: string; icon: React.ElementType; color: string }[] = [
  { id: "joins", label: "JOIN Types", icon: Code2, color: "#3b82f6" },
  { id: "window", label: "Window Functions", icon: Zap, color: "#8b5cf6" },
  { id: "patterns", label: "Advanced Patterns", icon: BookOpen, color: "#10b981" },
  { id: "nulls", label: "NULL Traps", icon: AlertTriangle, color: "#ef4444" },
];

const WINDOW_QUICK = [
  { fn: "ROW_NUMBER()", use: "Unique rows, dedup, top-1 per group", color: "#10b981" },
  { fn: "RANK()", use: "Leaderboards with tied positions + gaps", color: "#3b82f6" },
  { fn: "DENSE_RANK()", use: "Leaderboards, no position gaps", color: "#8b5cf6" },
  { fn: "LAG / LEAD", use: "Compare with adjacent rows, MoM delta", color: "#f97316" },
  { fn: "SUM() OVER", use: "Running totals, cumulative metrics", color: "#ec4899" },
  { fn: "AVG() OVER ROWS", use: "Moving/rolling averages", color: "#f59e0b" },
  { fn: "NTILE(n)", use: "Quartile/decile bucket analysis", color: "#06b6d4" },
  { fn: "PERCENT_RANK", use: "Relative position 0–1 within partition", color: "#a855f7" },
];

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      onClick={copy}
      className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md transition-all"
      style={{ background: copied ? "rgba(16,185,129,0.2)" : "#1e293b", color: copied ? "#10b981" : "#64748b" }}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function CheatCard({ item, color }: { item: { name: string; desc: string; sql: string }; color: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout
      className="rounded-xl overflow-hidden"
      style={{ background: "#0f172a", border: `1px solid ${open ? color + "40" : "#1e293b"}` }}
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between p-4 text-left transition-colors"
        style={{ background: open ? `${color}08` : "transparent" }}
      >
        <div className="min-w-0 pr-4">
          <div className="font-bold text-sm mb-0.5" style={{ color: open ? color : "#e2e8f0" }}>{item.name}</div>
          <div className="text-xs leading-relaxed" style={{ color: "#64748b" }}>{item.desc}</div>
        </div>
        <div className="shrink-0">
          {open
            ? <ChevronUp size={16} style={{ color }} />
            : <ChevronDown size={16} style={{ color: "#334155" }} />}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-4 pb-4">
              <div className="flex justify-end mb-2">
                <CopyButton code={item.sql} />
              </div>
              <pre className="code-block" style={{ fontSize: 11, lineHeight: 1.75 }}>{item.sql}</pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CheatsheetsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("joins");
  const tab = TABS.find(t => t.id === activeTab)!;
  const items = CHEATSHEET[activeTab] || [];

  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <NavBar />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-black mb-1" style={{ color: "#e2e8f0" }}>SQL Cheatsheets</h1>
            <p className="text-sm" style={{ color: "#64748b" }}>
              Copy-ready SQL patterns, join types, window functions, and advanced techniques
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={activeTab === t.id
                  ? { background: `${t.color}20`, color: t.color, border: `1px solid ${t.color}40` }
                  : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}
              >
                <t.icon size={14} />
                {t.label}
              </button>
            ))}
          </div>

          {/* Window Functions quick reference */}
          {activeTab === "window" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl"
              style={{ background: "#080d1a", border: "1px solid #8b5cf620" }}
            >
              <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#8b5cf6" }}>
                ⚡ When To Use Which Function
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {WINDOW_QUICK.map(item => (
                  <div key={item.fn} className="p-3 rounded-xl"
                    style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
                    <div className="text-xs font-bold font-mono mb-1" style={{ color: item.color }}>{item.fn}</div>
                    <div className="text-xs leading-relaxed" style={{ color: "#64748b" }}>{item.use}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* NULL trap banner */}
          {activeTab === "nulls" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 p-4 rounded-2xl"
              style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.25)" }}
            >
              <div className="flex items-center gap-2 text-sm font-bold mb-3" style={{ color: "#ef4444" }}>
                <AlertTriangle size={15} /> NULL Behavior — The #1 Source of SQL Bugs
              </div>
              <div className="grid gap-2">
                {[
                  ["NULL = NULL → FALSE", "Use IS NULL / IS NOT NULL instead"],
                  ["NOT IN + NULLs → empty set", "If subquery has NULLs, NOT IN returns nothing. Use NOT EXISTS"],
                  ["COUNT(*) vs COUNT(col)", "COUNT(*) counts all rows; COUNT(col) skips NULLs"],
                  ["SUM(NULL) → NULL", "Wrap with COALESCE(SUM(col), 0)"],
                  ["NULL in ORDER BY", "NULLs sort LAST in ASC, FIRST in DESC (MySQL). Use NULLS LAST in Postgres"],
                ].map(([trap, fix]) => (
                  <div key={trap} className="flex gap-3 py-2 text-xs border-b last:border-0"
                    style={{ borderColor: "rgba(239,68,68,0.1)" }}>
                    <span className="font-mono font-bold min-w-fit" style={{ color: "#ef4444" }}>{trap}</span>
                    <span style={{ color: "#64748b" }}>{fix}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Cheat cards */}
          <div className="space-y-3">
            {items.map((item, i) => (
              <motion.div
                key={item.name + i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CheatCard item={item} color={tab.color} />
              </motion.div>
            ))}
          </div>

          {/* JOIN Visualizer — only on joins tab */}
          {activeTab === "joins" && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#64748b" }}>
                Interactive JOIN Visualizer
              </p>
              <JoinVisualizer />
            </motion.div>
          )}

          {/* Window Functions Guide — only on window tab */}
          {activeTab === "window" && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#64748b" }}>
                Window Functions Visual Guide
              </p>
              <WindowFunctionsGuide />
            </motion.div>
          )}

          {/* SQL Execution Order reference */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 p-5 rounded-2xl"
            style={{ background: "#0f172a", border: "1px solid rgba(16,185,129,0.2)" }}
          >
            <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#10b981" }}>
              📋 SQL Execution Order (Memorize This!)
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {["FROM", "JOIN", "WHERE", "GROUP BY", "HAVING", "SELECT", "DISTINCT", "ORDER BY", "LIMIT"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold"
                    style={{ background: "#080d1a", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>
                    {step}
                  </div>
                  {i < 8 && <span style={{ color: "#334155" }}>→</span>}
                </div>
              ))}
            </div>
            <p className="text-xs mt-3" style={{ color: "#64748b" }}>
              WHERE runs before GROUP BY (filters rows). HAVING runs after GROUP BY (filters groups). SELECT aliases are NOT available in WHERE.
            </p>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
