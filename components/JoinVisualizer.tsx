"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type JoinType = "inner" | "left" | "right" | "full" | "cross" | "self";

const JOINS: { id: JoinType; label: string; color: string; desc: string; sql: string; highlight: string }[] = [
  {
    id: "inner",
    label: "INNER JOIN",
    color: "#10b981",
    desc: "Only matching rows from BOTH tables. Most common join.",
    sql: `SELECT a.id, b.name\nFROM orders a\nINNER JOIN customers b ON a.cust_id = b.id;`,
    highlight: "intersection",
  },
  {
    id: "left",
    label: "LEFT JOIN",
    color: "#3b82f6",
    desc: "All rows from left table + matched rows from right. Unmatched = NULL.",
    sql: `SELECT a.id, b.name\nFROM orders a\nLEFT JOIN customers b ON a.cust_id = b.id;\n-- b.name is NULL when no match`,
    highlight: "left",
  },
  {
    id: "right",
    label: "RIGHT JOIN",
    color: "#8b5cf6",
    desc: "All rows from right table + matched from left. Rarely used — prefer LEFT.",
    sql: `SELECT a.id, b.name\nFROM orders a\nRIGHT JOIN customers b ON a.cust_id = b.id;`,
    highlight: "right",
  },
  {
    id: "full",
    label: "FULL OUTER JOIN",
    color: "#f59e0b",
    desc: "All rows from BOTH tables. NULL for unmatched sides.",
    sql: `SELECT a.id, b.name\nFROM orders a\nFULL OUTER JOIN customers b ON a.cust_id = b.id;`,
    highlight: "both",
  },
  {
    id: "cross",
    label: "CROSS JOIN",
    color: "#ef4444",
    desc: "Cartesian product — every row × every row. Use deliberately.",
    sql: `SELECT a.product, b.store\nFROM products a\nCROSS JOIN stores b;\n-- Returns N×M rows`,
    highlight: "none",
  },
  {
    id: "self",
    label: "SELF JOIN",
    color: "#ec4899",
    desc: "Join a table to itself. Classic for hierarchies & comparisons.",
    sql: `SELECT e.name AS emp, m.name AS mgr\nFROM employees e\nJOIN employees m ON e.manager_id = m.id;`,
    highlight: "self",
  },
];

function VennDiagram({ highlight, color }: { highlight: string; color: string }) {
  const leftFill = highlight === "left" || highlight === "both" || highlight === "intersection" ? color : "#1e293b";
  const rightFill = highlight === "right" || highlight === "both" || highlight === "intersection" ? color : "#1e293b";
  const intersectFill = highlight === "intersection" || highlight === "both" ? color : highlight === "left" || highlight === "right" ? "#1e293b" : "#1e293b";

  return (
    <svg viewBox="0 0 120 80" width="120" height="80">
      {/* Left circle */}
      <circle cx="42" cy="40" r="30" fill={leftFill} opacity={0.5} stroke={color} strokeWidth="1.5" />
      {/* Right circle */}
      <circle cx="78" cy="40" r="30" fill={rightFill} opacity={0.5} stroke={color} strokeWidth="1.5" />
      {/* Intersection overlay */}
      <clipPath id="leftClip">
        <circle cx="42" cy="40" r="30" />
      </clipPath>
      <circle cx="78" cy="40" r="30" fill={intersectFill} opacity={0.7} clipPath="url(#leftClip)" />
      {/* Labels */}
      <text x="30" y="44" textAnchor="middle" fontSize="9" fill="#94a3b8">A</text>
      <text x="90" y="44" textAnchor="middle" fontSize="9" fill="#94a3b8">B</text>
    </svg>
  );
}

export function JoinVisualizer() {
  const [active, setActive] = useState<JoinType>("inner");
  const join = JOINS.find(j => j.id === active)!;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
      {/* Tab bar */}
      <div className="flex flex-wrap border-b" style={{ borderColor: "#1e293b" }}>
        {JOINS.map(j => (
          <button
            key={j.id}
            onClick={() => setActive(j.id)}
            className="px-4 py-2.5 text-xs font-mono font-semibold transition-colors border-b-2"
            style={{
              borderColor: active === j.id ? j.color : "transparent",
              color: active === j.id ? j.color : "#64748b",
              background: active === j.id ? `${j.color}08` : "transparent",
            }}
          >
            {j.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* Visual + desc */}
          <div>
            <div className="flex items-center gap-4 mb-3">
              <VennDiagram highlight={join.highlight} color={join.color} />
              <div>
                <p className="font-bold text-sm mb-1" style={{ color: join.color }}>{join.label}</p>
                <p className="text-xs leading-relaxed" style={{ color: "#94a3b8" }}>{join.desc}</p>
              </div>
            </div>
            {/* Anti-join tip for left */}
            {join.id === "left" && (
              <div className="p-3 rounded-lg mt-2 text-xs" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", color: "#94a3b8" }}>
                <span className="font-bold" style={{ color: "#3b82f6" }}>Anti-join pattern:</span> Add <code className="font-mono text-xs" style={{ color: "#f1f5f9" }}> WHERE b.id IS NULL</code> to find rows in A with NO match in B.
              </div>
            )}
          </div>

          {/* SQL code */}
          <div>
            <p className="text-xs font-mono font-semibold mb-2 uppercase tracking-widest" style={{ color: "#475569" }}>SQL Template</p>
            <pre className="text-xs p-4 rounded-xl overflow-x-auto font-mono leading-relaxed"
              style={{ background: "#020617", border: `1px solid ${join.color}20`, color: "#e2e8f0" }}>
              {join.sql}
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
