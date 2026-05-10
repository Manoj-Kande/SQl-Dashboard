"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { Sidebar } from "@/components/Sidebar";
import { COMPANY_QUESTIONS } from "@/data/company-questions";
import { useStore } from "@/store/useStore";
import { getDifficultyColor } from "@/lib/utils";
import { Search, Building2, CheckCircle2, Circle, ExternalLink, Filter, BarChart2, TrendingUp } from "lucide-react";

const TOPIC_COLORS: Record<string, string> = {
  "Window Functions": "#818cf8",
  "CTEs & Subqueries": "#34d399",
  "JOINs": "#60a5fa",
  "Aggregations & GROUP BY": "#f472b6",
  "Date & Time": "#fb923c",
  "String Functions": "#a78bfa",
  "Ranking & Top-N": "#facc15",
  "Running Totals & Gaps": "#38bdf8",
  "Self Joins & Hierarchies": "#4ade80",
  "Conditional Logic": "#f87171",
};

const TOPIC_ICONS: Record<string, string> = {
  "Window Functions": "▦",
  "CTEs & Subqueries": "⟲",
  "JOINs": "⋈",
  "Aggregations & GROUP BY": "∑",
  "Date & Time": "◷",
  "String Functions": "Aa",
  "Ranking & Top-N": "⬆",
  "Running Totals & Gaps": "∿",
  "Self Joins & Hierarchies": "⎇",
  "Conditional Logic": "?",
};

const ALL_TOPICS = ["All", ...Object.keys(TOPIC_COLORS)];
const ALL_DIFFS = ["All", "Easy", "Medium", "Hard"];

// Extract unique companies
const ALL_COMPANIES = ["All", ...Array.from(new Set(
  COMPANY_QUESTIONS.flatMap(q => q.company.split(" / ").map(c => c.trim()))
)).sort()];

export default function CompanyPage() {
  const { completed, toggleCompleted } = useStore();
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All");
  const [diff, setDiff] = useState("All");
  const [company, setCompany] = useState("All");
  const [view, setView] = useState<"list" | "stats">("list");

  const filtered = useMemo(() => COMPANY_QUESTIONS.filter(q => {
    if (topic !== "All" && q.topic !== topic) return false;
    if (diff !== "All" && q.difficulty !== diff) return false;
    if (company !== "All" && !q.company.includes(company)) return false;
    if (search) {
      const s = search.toLowerCase();
      return q.title.toLowerCase().includes(s) ||
        q.company.toLowerCase().includes(s) ||
        q.desc.toLowerCase().includes(s) ||
        q.topic.toLowerCase().includes(s);
    }
    return true;
  }), [topic, diff, company, search]);

  const totalSolved = COMPANY_QUESTIONS.filter(q => completed[q.id]).length;

  const topicStats = Object.keys(TOPIC_COLORS).map(t => ({
    topic: t,
    total: COMPANY_QUESTIONS.filter(q => q.topic === t).length,
    done: COMPANY_QUESTIONS.filter(q => q.topic === t && completed[q.id]).length,
    color: TOPIC_COLORS[t],
  }));

  const companyStats = ALL_COMPANIES.filter(c => c !== "All").slice(0, 12).map(c => ({
    name: c,
    count: COMPANY_QUESTIONS.filter(q => q.company.includes(c)).length,
  })).sort((a, b) => b.count - a.count);

  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <NavBar />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar />

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-black mb-1" style={{ color: "#e2e8f0" }}>Company Questions</h1>
                <p className="text-sm" style={{ color: "#64748b" }}>
                  {COMPANY_QUESTIONS.length} real SQL questions from FAANG &amp; top tech companies
                </p>
              </div>
              <div className="flex gap-1">
                {[{ id: "list", icon: Filter }, { id: "stats", icon: BarChart2 }].map(({ id, icon: Icon }) => (
                  <button key={id} onClick={() => setView(id as "list" | "stats")}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                    style={view === id
                      ? { background: "#10b981", color: "#0a0f1e" }
                      : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}>
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Progress summary */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Total Questions", value: COMPANY_QUESTIONS.length, color: "#3b82f6" },
              { label: "Solved", value: totalSolved, color: "#10b981" },
              { label: "Remaining", value: COMPANY_QUESTIONS.length - totalSolved, color: "#f97316" },
            ].map(({ label, value, color }) => (
              <div key={label} className="p-3 rounded-xl text-center"
                style={{ background: "#0f172a", border: `1px solid ${color}20` }}>
                <div className="text-xl font-black font-mono" style={{ color }}>{value}</div>
                <div className="text-xs mt-0.5" style={{ color: "#475569" }}>{label}</div>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {view === "stats" ? (
              <motion.div key="stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Topic breakdown */}
                <div className="mb-6">
                  <h2 className="text-sm font-bold mb-3" style={{ color: "#94a3b8" }}>Progress by Topic</h2>
                  <div className="space-y-3">
                    {topicStats.map((t, i) => {
                      const pct = t.total > 0 ? Math.round((t.done / t.total) * 100) : 0;
                      return (
                        <motion.div key={t.topic} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04 }}
                          className="p-3 rounded-xl"
                          style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-bold" style={{ color: t.color }}>
                              {TOPIC_ICONS[t.topic]} {t.topic}
                            </span>
                            <span className="ml-auto text-xs font-mono" style={{ color: t.color }}>{t.done}/{t.total}</span>
                          </div>
                          <div className="progress-bar">
                            <motion.div className="progress-bar-fill"
                              initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.8, delay: i * 0.04 }}
                              style={{ background: t.color }} />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Company list */}
                <div>
                  <h2 className="text-sm font-bold mb-3" style={{ color: "#94a3b8" }}>Top Companies</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {companyStats.map((c, i) => (
                      <motion.button key={c.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => { setCompany(c.name); setView("list"); }}
                        className="p-3 rounded-xl text-left transition-all"
                        style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = "#3b82f640"}
                        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = "#1e293b"}>
                        <div className="font-bold text-sm mb-0.5" style={{ color: "#e2e8f0" }}>{c.name}</div>
                        <div className="text-xs" style={{ color: "#64748b" }}>{c.count} questions</div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Filters */}
                <div className="space-y-3 mb-5">
                  {/* Search */}
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
                    style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
                    <Search size={14} style={{ color: "#475569" }} />
                    <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                      placeholder="Search by title, company, topic..."
                      className="flex-1 bg-transparent text-sm outline-none"
                      style={{ color: "#e2e8f0" }} />
                    {search && <button onClick={() => setSearch("")} className="text-xs" style={{ color: "#475569" }}>✕</button>}
                  </div>

                  {/* Topic filter */}
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_TOPICS.map(t => (
                      <button key={t} onClick={() => setTopic(t)}
                        className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                        style={topic === t
                          ? { background: TOPIC_COLORS[t] || "#10b981", color: "#0a0f1e" }
                          : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}>
                        {t !== "All" && TOPIC_ICONS[t]} {t}
                      </button>
                    ))}
                  </div>

                  {/* Diff + count */}
                  <div className="flex items-center gap-2">
                    {ALL_DIFFS.map(d => (
                      <button key={d} onClick={() => setDiff(d)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                        style={diff === d
                          ? { background: "#10b981", color: "#0a0f1e" }
                          : { background: "#0f172a", color: "#64748b", border: "1px solid #1e293b" }}>
                        {d}
                      </button>
                    ))}
                    <span className="ml-auto text-xs" style={{ color: "#475569" }}>
                      {filtered.length} questions · {filtered.filter(q => completed[q.id]).length} solved
                    </span>
                  </div>
                </div>

                {/* Table */}
                <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #1e293b" }}>
                  {/* Table header */}
                  <div className="grid gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider hidden sm:grid"
                    style={{ background: "#080d1a", color: "#475569", gridTemplateColumns: "40px 80px 1fr 150px 120px 80px 80px" }}>
                    <span></span>
                    <span>ID</span>
                    <span>Title</span>
                    <span>Topic</span>
                    <span>Company</span>
                    <span>Diff</span>
                    <span>Link</span>
                  </div>

                  <div className="divide-y" style={{ divideColor: "#0f172a" }}>
                    {filtered.map((q, i) => {
                      const dc = getDifficultyColor(q.difficulty);
                      const tc = TOPIC_COLORS[q.topic] || "#64748b";
                      const isDone = !!completed[q.id];
                      return (
                        <motion.div
                          key={q.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: Math.min(i * 0.02, 0.3) }}
                          className="px-4 py-3 flex flex-col sm:grid gap-2 sm:items-center transition-colors"
                          style={{
                            background: isDone ? "rgba(16,185,129,0.03)" : "#0f172a",
                            gridTemplateColumns: "40px 80px 1fr 150px 120px 80px 80px",
                          }}
                          onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "#1a2035"}
                          onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = isDone ? "rgba(16,185,129,0.03)" : "#0f172a"}
                        >
                          {/* Checkbox */}
                          <button onClick={() => toggleCompleted(q.id)} className="shrink-0">
                            {isDone
                              ? <CheckCircle2 size={16} style={{ color: "#10b981" }} />
                              : <Circle size={16} style={{ color: "#334155" }} />}
                          </button>

                          {/* ID */}
                          <span className="text-xs font-mono px-2 py-0.5 rounded"
                            style={{ background: "#1e293b", color: "#64748b", width: "fit-content" }}>
                            {q.id}
                          </span>

                          {/* Title + desc */}
                          <div>
                            <div className="font-bold text-sm mb-0.5"
                              style={{ color: isDone ? "#475569" : "#e2e8f0", textDecoration: isDone ? "line-through" : "none" }}>
                              {q.title}
                            </div>
                            <div className="text-xs leading-relaxed hidden sm:block" style={{ color: "#64748b" }}>{q.desc}</div>
                          </div>

                          {/* Topic */}
                          <span className="text-xs px-2 py-1 rounded-full font-medium w-fit"
                            style={{ background: `${tc}18`, color: tc }}>
                            {TOPIC_ICONS[q.topic]} {q.topic}
                          </span>

                          {/* Company */}
                          <span className="text-xs" style={{ color: "#94a3b8" }}>{q.company}</span>

                          {/* Difficulty */}
                          <span className="text-xs px-2 py-0.5 rounded-full w-fit"
                            style={{ background: dc.bg, color: dc.text }}>
                            {q.difficulty}
                          </span>

                          {/* Link */}
                          <a href={q.url} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs font-medium w-fit transition-colors"
                            style={{ color: "#10b981" }}
                            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#6ee7b7"}
                            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#10b981"}>
                            Solve <ExternalLink size={10} />
                          </a>
                        </motion.div>
                      );
                    })}
                  </div>

                  {filtered.length === 0 && (
                    <div className="py-16 text-center" style={{ color: "#475569" }}>
                      <Building2 size={36} className="mx-auto mb-3 opacity-30" />
                      <p>No questions match your filters</p>
                      <button onClick={() => { setSearch(""); setTopic("All"); setDiff("All"); setCompany("All"); }}
                        className="mt-3 text-xs px-4 py-1.5 rounded-lg"
                        style={{ background: "#1e293b", color: "#94a3b8" }}>
                        Clear Filters
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-3 text-xs text-right" style={{ color: "#334155" }}>
                  {COMPANY_QUESTIONS.length} questions by Ankit Bansal · Companies: Meta, Google, Amazon, Microsoft, Uber &amp; more
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
