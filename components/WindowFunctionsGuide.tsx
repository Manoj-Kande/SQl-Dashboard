"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WINDOW_FNS = [
  {
    name: "ROW_NUMBER()",
    color: "#10b981",
    use: "Unique row number per partition. Use for: top-1 per group, pagination, deduplication.",
    sql: `SELECT name, dept, salary,\n  ROW_NUMBER() OVER (\n    PARTITION BY dept\n    ORDER BY salary DESC\n  ) AS rn\nFROM employees;\n-- rn=1 is highest paid per dept`,
    table: [
      { name: "Alice", dept: "Eng", salary: 120, rn: 1 },
      { name: "Bob", dept: "Eng", salary: 100, rn: 2 },
      { name: "Carol", dept: "Sales", salary: 90, rn: 1 },
      { name: "Dave", dept: "Sales", salary: 80, rn: 2 },
    ],
  },
  {
    name: "RANK()",
    color: "#3b82f6",
    use: "Rank with gaps for ties. Use for: leaderboards where ties share a rank but skip next.",
    sql: `SELECT name, score,\n  RANK() OVER (\n    ORDER BY score DESC\n  ) AS rnk\nFROM leaderboard;\n-- Ties get same rank, next rank skips`,
    table: [
      { name: "Alice", score: 95, rn: 1 },
      { name: "Bob", score: 95, rn: 1 },
      { name: "Carol", score: 80, rn: 3 },
      { name: "Dave", score: 75, rn: 4 },
    ],
  },
  {
    name: "DENSE_RANK()",
    color: "#8b5cf6",
    use: "Rank without gaps for ties. Use for: 'top N salaries' where gaps make no sense.",
    sql: `SELECT name, salary,\n  DENSE_RANK() OVER (\n    ORDER BY salary DESC\n  ) AS drnk\nFROM employees;\n-- No gaps: 1, 1, 2, 3`,
    table: [
      { name: "Alice", score: 95, rn: 1 },
      { name: "Bob", score: 95, rn: 1 },
      { name: "Carol", score: 80, rn: 2 },
      { name: "Dave", score: 75, rn: 3 },
    ],
  },
  {
    name: "LAG() / LEAD()",
    color: "#f59e0b",
    use: "Access adjacent rows without a self-join. Use for: MoM change, streak detection, response time.",
    sql: `SELECT date, revenue,\n  LAG(revenue, 1) OVER (\n    ORDER BY date\n  ) AS prev_revenue,\n  revenue - LAG(revenue,1) OVER (\n    ORDER BY date\n  ) AS delta\nFROM monthly_sales;`,
    table: [
      { name: "Jan", score: 100, rn: null },
      { name: "Feb", score: 120, rn: 100 },
      { name: "Mar", score: 110, rn: 120 },
      { name: "Apr", score: 130, rn: 110 },
    ],
  },
  {
    name: "SUM() OVER",
    color: "#ef4444",
    use: "Running totals and cumulative aggregates. Use for: cumulative revenue, balance, percent of total.",
    sql: `SELECT date, amount,\n  SUM(amount) OVER (\n    ORDER BY date\n    ROWS UNBOUNDED PRECEDING\n  ) AS running_total\nFROM transactions;`,
    table: [
      { name: "Day 1", score: 50, rn: 50 },
      { name: "Day 2", score: 30, rn: 80 },
      { name: "Day 3", score: 70, rn: 150 },
      { name: "Day 4", score: 20, rn: 170 },
    ],
  },
];

export function WindowFunctionsGuide() {
  const [active, setActive] = useState(0);
  const fn = WINDOW_FNS[active];

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
      {/* Tabs */}
      <div className="flex flex-wrap border-b" style={{ borderColor: "#1e293b", background: "#080d1a" }}>
        {WINDOW_FNS.map((f, i) => (
          <button
            key={f.name}
            onClick={() => setActive(i)}
            className="px-3 py-2.5 text-xs font-mono font-semibold transition-all border-b-2"
            style={{
              borderColor: active === i ? f.color : "transparent",
              color: active === i ? f.color : "#64748b",
              background: active === i ? `${f.color}08` : "transparent",
            }}
          >
            {f.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="p-5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ background: `${fn.color}15`, color: fn.color, border: `1px solid ${fn.color}30` }}>
                {fn.name}
              </div>
              <p className="text-sm mb-4 leading-relaxed" style={{ color: "#94a3b8" }}>{fn.use}</p>

              {/* Result table */}
              <div className="rounded-lg overflow-hidden" style={{ border: "1px solid #1e293b" }}>
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ background: "#020617" }}>
                      <th className="px-3 py-2 text-left font-mono" style={{ color: "#475569" }}>Row</th>
                      <th className="px-3 py-2 text-left font-mono" style={{ color: "#475569" }}>Value</th>
                      <th className="px-3 py-2 text-left font-mono" style={{ color: fn.color }}>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fn.table.map((row, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        style={{ borderTop: "1px solid #1e293b" }}
                      >
                        <td className="px-3 py-2 font-mono" style={{ color: "#e2e8f0" }}>{row.name}</td>
                        <td className="px-3 py-2 font-mono" style={{ color: "#94a3b8" }}>{row.score}</td>
                        <td className="px-3 py-2 font-mono font-bold" style={{ color: fn.color }}>
                          {row.rn !== null ? row.rn : <span style={{ color: "#475569" }}>NULL</span>}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <p className="text-xs font-mono font-semibold mb-2 uppercase tracking-widest" style={{ color: "#475569" }}>SQL</p>
              <pre className="text-xs p-4 rounded-xl font-mono leading-relaxed overflow-x-auto h-full"
                style={{ background: "#020617", border: `1px solid ${fn.color}20`, color: "#e2e8f0" }}>
                {fn.sql}
              </pre>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
