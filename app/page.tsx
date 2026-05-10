"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { NavBar } from "@/components/NavBar";
import { STAGES } from "@/data/stages";
import { useStore } from "@/store/useStore";
import { getStageProgress } from "@/lib/utils";
import {
  Database, ArrowRight, Zap, Trophy, Target, BookOpen,
  Building2, ChevronRight, Star, TrendingUp, Code2, Layers
} from "lucide-react";

const FEATURES = [
  { icon: Layers, title: "9-Stage Roadmap", desc: "Structured path from basics to FAANG-level patterns", color: "#10b981" },
  { icon: Building2, title: "79 Company Questions", desc: "Real questions from Google, Meta, Amazon, Uber & more", color: "#3b82f6" },
  { icon: BookOpen, title: "SQL Cheatsheets", desc: "JOINs, Window Functions, advanced patterns with code", color: "#8b5cf6" },
  { icon: TrendingUp, title: "Progress Tracking", desc: "Track completion, streaks, and bookmarks locally", color: "#f97316" },
  { icon: Code2, title: "Syntax References", desc: "Copy-ready SQL templates for every topic", color: "#ec4899" },
  { icon: Star, title: "Top 50 Must-Solve", desc: "Curated problems every SQL interview tests you on", color: "#f59e0b" },
];

const STATS = [
  { value: "150+", label: "Curated Problems" },
  { value: "9", label: "Learning Stages" },
  { value: "79", label: "Company Questions" },
  { value: "50+", label: "Code Templates" },
];

export default function HomePage() {
  const { completed } = useStore();
  const totalProblems = STAGES.reduce((s, st) => s + st.problems.length, 0);
  const totalCompleted = Object.values(completed).filter(Boolean).length;
  const overallPct = Math.round((totalCompleted / totalProblems) * 100);

  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0" }}>
      <NavBar />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ padding: "6rem 1.5rem 4rem" }}>
        {/* Grid bg */}
        <div className="absolute inset-0 hero-grid opacity-30" />
        {/* Glow blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #10b981, transparent)" }} />
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}>
              <Zap size={12} style={{ color: "#10b981" }} />
              <span className="text-xs font-mono font-semibold tracking-widest" style={{ color: "#10b981" }}>
                FAANG SQL INTERVIEW PREP
              </span>
            </div>

            {/* Title */}
            <h1 className="font-black leading-tight mb-4" style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", letterSpacing: "-0.03em" }}>
              <span className="gradient-text">Master SQL</span>
              <br />
              <span style={{ color: "#e2e8f0" }}>for Tech Interviews</span>
            </h1>

            <p className="max-w-2xl mx-auto mb-8 leading-relaxed" style={{ fontSize: "1.1rem", color: "#94a3b8" }}>
              A structured, premium SQL interview prep platform — 9-stage roadmap, 150+ curated problems,
              company-tagged questions, cheatsheets, and progress tracking.
            </p>

            {/* CTA */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm"
                  style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)", color: "#fff", boxShadow: "0 0 30px rgba(16,185,129,0.4)" }}
                >
                  Start Learning <ArrowRight size={16} />
                </motion.button>
              </Link>
              <Link href="/cheatsheets">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #1e293b", color: "#e2e8f0" }}
                >
                  <BookOpen size={16} /> View Cheatsheets
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Progress if started */}
          {totalCompleted > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 mx-auto max-w-sm p-4 rounded-xl"
              style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}
            >
              <div className="flex justify-between text-xs mb-2" style={{ color: "#94a3b8" }}>
                <span>Your Progress</span>
                <span className="font-mono font-bold" style={{ color: "#10b981" }}>{totalCompleted}/{totalProblems}</span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${overallPct}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  style={{ background: "linear-gradient(90deg, #10b981, #3b82f6)" }}
                />
              </div>
              <p className="text-xs mt-2" style={{ color: "#64748b" }}>{overallPct}% complete — keep going!</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 border-y" style={{ borderColor: "#1e293b" }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="text-center py-4"
              >
                <div className="text-3xl font-black font-mono gradient-text mb-1">{s.value}</div>
                <div className="text-xs" style={{ color: "#64748b" }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-black mb-2" style={{ color: "#e2e8f0" }}>Everything you need to ace SQL</h2>
            <p className="text-sm" style={{ color: "#64748b" }}>Built from real FAANG interview patterns</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-xl card-hover"
                style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${f.color}40`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${f.color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#1e293b";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}>
                  <f.icon size={18} style={{ color: f.color }} />
                </div>
                <h3 className="font-bold text-sm mb-1" style={{ color: "#e2e8f0" }}>{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748b" }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Preview */}
      <section className="py-16 px-6" style={{ background: "#080d1a" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: "#e2e8f0" }}>9-Stage Learning Roadmap</h2>
              <p className="text-sm" style={{ color: "#64748b" }}>From SELECT basics to FAANG-level patterns</p>
            </div>
            <Link href="/dashboard">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
                style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}>
                View All <ChevronRight size={14} />
              </button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {STAGES.map((stage, i) => {
              const { done, total, pct } = getStageProgress(stage.problems, completed);
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link href={`/stage/${stage.slug}`}>
                    <div
                      className="p-4 rounded-xl cursor-pointer card-hover"
                      style={{ background: "#0f172a", border: `1px solid ${stage.color}20` }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = `${stage.color}50`;
                        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${stage.color}10`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = `${stage.color}20`;
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
                          style={{ background: `${stage.color}15` }}>
                          {stage.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-mono mb-0.5" style={{ color: stage.color }}>
                            Stage {stage.id}
                          </div>
                          <div className="text-sm font-semibold truncate" style={{ color: "#e2e8f0" }}>
                            {stage.title}
                          </div>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full font-mono shrink-0"
                          style={{ background: "#1e293b", color: "#64748b" }}>
                          {stage.difficulty}
                        </span>
                      </div>
                      <div className="progress-bar mb-1.5">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${pct}%`, background: stage.color }}
                        />
                      </div>
                      <div className="flex justify-between text-xs" style={{ color: "#475569" }}>
                        <span>{done}/{total} solved</span>
                        <span style={{ color: pct === 100 ? "#10b981" : stage.color }}>{pct}%</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)", boxShadow: "0 0 40px rgba(16,185,129,0.4)" }}>
            <Database size={28} className="text-white" />
          </div>
          <h2 className="text-3xl font-black mb-3" style={{ color: "#e2e8f0" }}>Ready to crack SQL interviews?</h2>
          <p className="mb-8" style={{ color: "#64748b" }}>Start with the roadmap and work your way up to FAANG-level queries.</p>
          <Link href="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold"
              style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)", color: "#fff", fontSize: "1rem", boxShadow: "0 0 40px rgba(16,185,129,0.3)" }}
            >
              Begin the Roadmap <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t text-center" style={{ borderColor: "#1e293b" }}>
        <p className="text-xs" style={{ color: "#334155" }}>
          SQL Mastery · Built for engineers by engineers · Problems from LeetCode, DataLemur &amp; StrataScratch
        </p>
      </footer>
    </div>
  );
}
