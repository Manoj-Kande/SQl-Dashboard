"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import { Menu, X, Database, Sun, Moon, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { STAGES } from "@/data/stages";
import { CommandPalette } from "@/components/CommandPalette";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Roadmap" },
  { href: "/cheatsheets", label: "Cheatsheets" },
  { href: "/interview-notes", label: "Notes" },
  { href: "/company", label: "Companies" },
];

export function NavBar() {
  const pathname = usePathname();
  const { theme, toggleTheme, streak, completed, toggleSidebar } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalProblems = STAGES.reduce((s, st) => s + st.problems.length, 0);
  const totalCompleted = Object.values(completed).filter(Boolean).length;

  return (
    <>
      <nav
        className="sticky top-0 z-50 glass border-b border-border-primary"
        style={{ background: "rgba(10,15,30,0.95)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)" }}
            >
              <Database size={16} className="text-white" />
            </div>
            <span
              className="font-bold text-sm tracking-wider font-mono"
              style={{ color: "#10b981" }}
            >
              SQL MASTERY
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-medium tracking-wide transition-all duration-200",
                    active
                      ? "text-[#0a0f1e] bg-[#10b981]"
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Command palette */}
            <CommandPalette />
            {/* Streak */}
            {streak > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.3)" }}>
                <Flame size={13} style={{ color: "#f97316" }} />
                <span className="text-xs font-bold font-mono" style={{ color: "#f97316" }}>
                  {streak}d
                </span>
              </div>
            )}

            {/* Progress pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full"
              style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <span className="text-xs font-mono" style={{ color: "#10b981" }}>
                {totalCompleted}/{totalProblems}
              </span>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: "#1e293b", color: "#64748b" }}
              title="Toggle theme"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "#1e293b", color: "#64748b" }}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border-primary py-2 px-4 flex flex-col gap-1"
            style={{ background: "#0a0f1e" }}>
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-all",
                    active
                      ? "text-[#10b981] bg-[rgba(16,185,129,0.1)]"
                      : "text-text-secondary"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}
