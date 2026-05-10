"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Search, X, Database, Building2, Layers, ArrowRight } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import { useSearch, type SearchResult } from "@/hooks/useSearch";

const DIFF_COLORS: Record<string, string> = {
  Easy: "#10b981", Medium: "#f59e0b", Hard: "#ef4444"
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const debouncedQuery = useDebounce(query, 200);
  const results = useSearch(debouncedQuery);

  // Ctrl+K / Cmd+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelected(0);
    }
  }, [open]);

  useEffect(() => { setSelected(0); }, [results]);

  const handleSelect = (r: SearchResult) => {
    router.push(r.href);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSelected(s => Math.min(s + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
    if (e.key === "Enter" && results[selected]) handleSelect(results[selected]);
  };

  const TypeIcon = ({ type }: { type: SearchResult["type"] }) => {
    if (type === "stage") return <Layers size={13} />;
    if (type === "company") return <Building2 size={13} />;
    return <Database size={13} />;
  };

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
        style={{ background: "#0f172a", border: "1px solid #1e293b", color: "#64748b" }}
      >
        <Search size={12} />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden sm:inline px-1.5 py-0.5 rounded text-xs font-mono"
          style={{ background: "#1e293b", color: "#475569" }}>⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ type: "spring", damping: 25, stiffness: 400 }}
              className="w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "#0f172a", border: "1px solid #1e293b", boxShadow: "0 0 60px rgba(16,185,129,0.1)" }}
              onClick={e => e.stopPropagation()}
            >
              {/* Input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b" style={{ borderColor: "#1e293b" }}>
                <Search size={16} style={{ color: "#64748b", flexShrink: 0 }} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search problems, topics, companies..."
                  className="flex-1 bg-transparent outline-none text-sm"
                  style={{ color: "#e2e8f0", caretColor: "#10b981" }}
                />
                {query && (
                  <button onClick={() => setQuery("")} style={{ color: "#475569" }}>
                    <X size={14} />
                  </button>
                )}
                <kbd className="hidden sm:flex px-1.5 py-0.5 rounded text-xs font-mono shrink-0"
                  style={{ background: "#1e293b", color: "#475569" }}>ESC</kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-1">
                {!query && (
                  <p className="text-center text-xs py-8" style={{ color: "#475569" }}>
                    Start typing to search problems, stages, companies...
                  </p>
                )}
                {query && results.length === 0 && (
                  <p className="text-center text-xs py-8" style={{ color: "#475569" }}>
                    No results for &quot;{query}&quot;
                  </p>
                )}
                {results.map((r, i) => (
                  <button
                    key={r.id}
                    onClick={() => handleSelect(r)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors"
                    style={{
                      background: i === selected ? "rgba(16,185,129,0.08)" : "transparent",
                      borderLeft: i === selected ? "2px solid #10b981" : "2px solid transparent",
                    }}
                    onMouseEnter={() => setSelected(i)}
                  >
                    <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
                      style={{ background: r.color ? `${r.color}15` : "#1e293b", color: r.color || "#64748b" }}>
                      <TypeIcon type={r.type} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: "#e2e8f0" }}>{r.title}</p>
                      <p className="text-xs truncate" style={{ color: "#64748b" }}>{r.subtitle}</p>
                    </div>
                    {r.difficulty && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium shrink-0"
                        style={{ background: `${DIFF_COLORS[r.difficulty]}20`, color: DIFF_COLORS[r.difficulty] }}>
                        {r.difficulty}
                      </span>
                    )}
                    {i === selected && <ArrowRight size={12} style={{ color: "#10b981", flexShrink: 0 }} />}
                  </button>
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 py-2 border-t flex gap-4" style={{ borderColor: "#1e293b" }}>
                {[["↑↓", "navigate"], ["↵", "select"], ["esc", "close"]].map(([k, l]) => (
                  <div key={k} className="flex items-center gap-1.5 text-xs" style={{ color: "#475569" }}>
                    <kbd className="px-1.5 py-0.5 rounded font-mono" style={{ background: "#1e293b", color: "#64748b" }}>{k}</kbd>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
