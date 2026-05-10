"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, getStageProgress } from "@/lib/utils";
import { useStore } from "@/store/useStore";
import { STAGES } from "@/data/stages";
import {
  LayoutDashboard, BookOpen, Building2, FileText,
  ChevronRight, Trophy, Target, Zap, BarChart2,
} from "lucide-react";

const QUICK_LINKS = [
  { href: "/dashboard", label: "Roadmap", icon: LayoutDashboard },
  { href: "/cheatsheets", label: "Cheatsheets", icon: BookOpen },
  { href: "/interview-notes", label: "Interview Notes", icon: FileText },
  { href: "/company", label: "Company Questions", icon: Building2 },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
];

export function Sidebar() {
  const pathname = usePathname();
  const { completed } = useStore();

  const totalProblems = STAGES.reduce((s, st) => s + st.problems.length, 0);
  const totalCompleted = Object.values(completed).filter(Boolean).length;
  const overallPct = Math.round((totalCompleted / totalProblems) * 100);

  return (
    <aside
      className="hidden lg:flex flex-col w-64 shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto"
      style={{ background: "#080d1a", borderRight: "1px solid #1e293b" }}
    >
      <div className="p-4 flex flex-col gap-5">
        {/* Overall progress */}
        <div className="p-3 rounded-xl" style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>Overall Progress</span>
            <span className="text-xs font-bold font-mono" style={{ color: "#10b981" }}>{overallPct}%</span>
          </div>
          <div className="progress-bar mb-2">
            <div
              className="progress-bar-fill"
              style={{ width: `${overallPct}%`, background: "linear-gradient(90deg, #10b981, #3b82f6)" }}
            />
          </div>
          <div className="flex justify-between text-xs" style={{ color: "#475569" }}>
            <span>{totalCompleted} solved</span>
            <span>{totalProblems} total</span>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#475569" }}>
            Navigation
          </p>
          <div className="flex flex-col gap-0.5">
            {QUICK_LINKS.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150",
                    active
                      ? "text-[#10b981] font-medium"
                      : "text-text-secondary hover:text-text-primary"
                  )}
                  style={active ? { background: "rgba(16,185,129,0.1)", borderLeft: "2px solid #10b981" } : {}}
                >
                  <Icon size={14} />
                  <span>{label}</span>
                  {active && <ChevronRight size={12} className="ml-auto" style={{ color: "#10b981" }} />}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Stages */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#475569" }}>
            Stages
          </p>
          <div className="flex flex-col gap-0.5">
            {STAGES.map((stage) => {
              const { done, total, pct } = getStageProgress(stage.problems, completed);
              const isActive = pathname === `/stage/${stage.slug}`;
              return (
                <Link
                  key={stage.id}
                  href={`/stage/${stage.slug}`}
                  className={cn(
                    "group flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-150",
                    isActive ? "font-medium" : "hover:bg-bg-hover"
                  )}
                  style={isActive ? { background: `${stage.color}15`, color: stage.color } : { color: "#94a3b8" }}
                >
                  <span className="text-sm shrink-0">{stage.icon}</span>
                  <span className="text-xs flex-1 truncate">{stage.title}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: pct === 100 ? "#10b981" : pct > 0 ? stage.color : "#1e293b" }}
                    />
                    <span className="text-xs font-mono" style={{ color: "#475569", fontSize: 10 }}>
                      {done}/{total}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: Trophy, label: "Done", value: totalCompleted, color: "#10b981" },
            { icon: Target, label: "Left", value: totalProblems - totalCompleted, color: "#3b82f6" },
            { icon: Zap, label: "Stages", value: STAGES.filter(s => getStageProgress(s.problems, completed).pct === 100).length, color: "#f97316" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="p-2 rounded-lg text-center" style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
              <Icon size={12} style={{ color, margin: "0 auto 4px" }} />
              <div className="text-xs font-bold font-mono" style={{ color }}>{value}</div>
              <div className="text-xs" style={{ color: "#475569", fontSize: 10 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
