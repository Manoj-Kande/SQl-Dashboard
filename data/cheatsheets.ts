export interface CheatsheetSection {
  name: string;
  desc: string;
  sql: string;
}

export const CHEATSHEET: Record<string, CheatsheetSection[]> = {
  joins: [
    {
      name: "INNER JOIN",
      desc: "Returns only matching rows from both tables",
      sql: `SELECT a.id, b.name
FROM orders a
  INNER JOIN customers b ON a.cust_id = b.id;`,
    },
    {
      name: "LEFT JOIN",
      desc: "All rows from left + matching from right (NULL for no match)",
      sql: `SELECT a.id, b.name
FROM orders a
  LEFT JOIN customers b ON a.cust_id = b.id;`,
    },
    {
      name: "Anti-Join (NOT IN pattern)",
      desc: "Find rows in left table with no match in right",
      sql: `-- Classic anti-join: customers who never ordered
SELECT c.id, c.name
FROM customers c
  LEFT JOIN orders o ON c.id = o.cust_id
WHERE o.id IS NULL;`,
    },
    {
      name: "SELF JOIN",
      desc: "Join a table to itself — hierarchies, comparisons",
      sql: `-- Employees and their managers
SELECT e.name AS employee, m.name AS manager
FROM employees e
  JOIN employees m ON e.manager_id = m.id;

-- Rising temperature: today warmer than yesterday
SELECT w1.id
FROM Weather w1
  JOIN Weather w2 ON DATEDIFF(w1.recordDate, w2.recordDate) = 1
WHERE w1.temperature > w2.temperature;`,
    },
    {
      name: "CROSS JOIN",
      desc: "Cartesian product — every row × every row",
      sql: `-- Generate all student-subject combinations
SELECT s.student_id, s.student_name, sub.subject_name
FROM Students s
  CROSS JOIN Subjects sub;`,
    },
    {
      name: "UNION / UNION ALL",
      desc: "Stack result sets. UNION deduplicates; UNION ALL keeps all rows.",
      sql: `-- UNION: distinct rows from both sets
SELECT id FROM TableA
UNION
SELECT id FROM TableB;

-- UNION ALL: all rows (faster, no dedup)
SELECT 'sent' AS type, id FROM messages WHERE type='sent'
UNION ALL
SELECT 'received', id FROM messages WHERE type='received';`,
    },
    {
      name: "CROSS JOIN",
      desc: "Every combination of rows (Cartesian product)",
      sql: `SELECT s.name, c.subject FROM students s CROSS JOIN courses c`,
    },
  ],
  window: [
    {
      name: "ROW_NUMBER()",
      desc: "Unique sequential number — no ties",
      sql: `-- Top-1 per group (dedup, latest record)
SELECT * FROM (
  SELECT *,
    ROW_NUMBER() OVER(PARTITION BY dept ORDER BY salary DESC) AS rn
  FROM employees
) t WHERE rn = 1;`,
    },
    {
      name: "RANK() vs DENSE_RANK()",
      desc: "RANK skips after ties; DENSE_RANK never skips",
      sql: `SELECT name, salary,
  RANK()       OVER(ORDER BY salary DESC) AS rank_with_gaps,
  DENSE_RANK() OVER(ORDER BY salary DESC) AS rank_no_gaps
FROM employees;
-- Scores: 100, 90, 90, 80
-- RANK:       1, 2, 2, 4   (gap at 3)
-- DENSE_RANK: 1, 2, 2, 3   (no gap)`,
    },
    {
      name: "LAG(col, n)",
      desc: "Access n rows behind current row",
      sql: `-- Month-over-month revenue change
SELECT month, revenue,
  LAG(revenue, 1, 0) OVER(ORDER BY month) AS prev_revenue,
  revenue - LAG(revenue, 1, 0) OVER(ORDER BY month) AS mom_delta
FROM monthly_sales;`,
    },
    {
      name: "LEAD(col, n)",
      desc: "Access n rows ahead of current row",
      sql: `-- Next visit date per user
SELECT user_id, visit_date,
  LEAD(visit_date, 1) OVER(PARTITION BY user_id ORDER BY visit_date) AS next_visit
FROM user_visits;`,
    },
    {
      name: "Running Total",
      desc: "Cumulative SUM up to current row",
      sql: `SELECT date, amount,
  SUM(amount) OVER(
    ORDER BY date
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total
FROM transactions;`,
    },
    {
      name: "Moving Average",
      desc: "Average over last N rows",
      sql: `-- 3-day moving average
SELECT date, revenue,
  AVG(revenue) OVER(
    ORDER BY date
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  ) AS moving_avg_3d
FROM daily_revenue;`,
    },
    {
      name: "NTILE(n)",
      desc: "Divide rows into N equal buckets",
      sql: `-- Quartile analysis
SELECT name, salary,
  NTILE(4) OVER(ORDER BY salary) AS quartile
FROM employees;`,
    },
  ],
  patterns: [
    {
      name: "Top-N Per Group",
      desc: "Best N rows within each partition",
      sql: `-- Top 3 salaries per department
WITH ranked AS (
  SELECT *,
    DENSE_RANK() OVER(PARTITION BY dept ORDER BY salary DESC) AS rn
  FROM employees
)
SELECT dept, name, salary FROM ranked WHERE rn <= 3;`,
    },
    {
      name: "Gaps & Islands",
      desc: "Group consecutive sequences",
      sql: `-- Group consecutive active days
WITH numbered AS (
  SELECT user_id, date,
    ROW_NUMBER() OVER(PARTITION BY user_id ORDER BY date) AS rn
  FROM activity
),
islands AS (
  SELECT user_id, date,
    DATE_SUB(date, INTERVAL rn DAY) AS grp
  FROM numbered
)
SELECT user_id, grp,
  MIN(date) AS streak_start,
  MAX(date) AS streak_end,
  COUNT(*) AS streak_length
FROM islands
GROUP BY user_id, grp;`,
    },
    {
      name: "Pivot Table",
      desc: "Rows to columns with CASE WHEN (portable to all DBs)",
      sql: `SELECT user_id,
  SUM(CASE WHEN platform='mobile'  THEN spend ELSE 0 END) AS mobile,
  SUM(CASE WHEN platform='desktop' THEN spend ELSE 0 END) AS desktop,
  SUM(CASE WHEN platform='tablet'  THEN spend ELSE 0 END) AS tablet
FROM purchases
GROUP BY user_id;`,
    },
    {
      name: "Percent of Total",
      desc: "Each row as % of overall — window function trick",
      sql: `SELECT category, revenue,
  ROUND(100.0 * revenue / SUM(revenue) OVER(), 2) AS pct_of_total,
  ROUND(100.0 * revenue / SUM(revenue) OVER(PARTITION BY region), 2) AS pct_of_region
FROM sales;`,
    },
    {
      name: "Date Comparison YoY",
      desc: "Year-over-year / period comparison",
      sql: `SELECT
  YEAR(date) AS yr,
  SUM(revenue) AS rev,
  LAG(SUM(revenue)) OVER(ORDER BY YEAR(date)) AS prev_yr_rev,
  ROUND(100.0 * (SUM(revenue) - LAG(SUM(revenue)) OVER(ORDER BY YEAR(date)))
    / LAG(SUM(revenue)) OVER(ORDER BY YEAR(date)), 2) AS yoy_growth_pct
FROM orders
GROUP BY YEAR(date);`,
    },
    {
      name: "Deduplication (keep latest)",
      desc: "Remove duplicate rows keeping most recent",
      sql: `-- Keep latest record per user
WITH ranked AS (
  SELECT *,
    ROW_NUMBER() OVER(PARTITION BY user_id ORDER BY updated_at DESC) AS rn
  FROM users
)
DELETE FROM users WHERE id IN (
  SELECT id FROM ranked WHERE rn > 1
);

-- Or with CTE SELECT:
SELECT * FROM ranked WHERE rn = 1;`,
    },
    {
      name: "Running Count of Distinct",
      desc: "Cumulative unique count — tricky pattern",
      sql: `-- Count distinct users seen up to each date
SELECT date,
  COUNT(DISTINCT user_id) OVER(ORDER BY date
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_users
FROM daily_logins;`,
    },
  ],
  nulls: [
    {
      name: "NULL Comparisons",
      desc: "NULL = NULL is FALSE — always use IS NULL",
      sql: `-- WRONG:
SELECT * FROM t WHERE col = NULL;   -- returns nothing!

-- CORRECT:
SELECT * FROM t WHERE col IS NULL;
SELECT * FROM t WHERE col IS NOT NULL;

-- COALESCE: use default when NULL
SELECT COALESCE(col, 0) AS safe_val FROM t;`,
    },
    {
      name: "NOT IN with NULLs — the trap",
      desc: "NOT IN returns empty if subquery has NULLs",
      sql: `-- DANGEROUS if manager_id can be NULL:
SELECT * FROM emp WHERE id NOT IN (SELECT manager_id FROM emp);

-- SAFE — use NOT EXISTS instead:
SELECT * FROM emp e1
WHERE NOT EXISTS (
  SELECT 1 FROM emp e2 WHERE e2.manager_id = e1.id
);`,
    },
    {
      name: "NULL in Aggregations",
      desc: "COUNT(*) counts all; COUNT(col) skips NULLs",
      sql: `SELECT
  COUNT(*)        AS total_rows,       -- includes NULLs
  COUNT(salary)   AS non_null_salary,  -- excludes NULLs
  SUM(salary)     AS total_sal,        -- NULL if ALL are NULL
  COALESCE(SUM(salary), 0) AS safe_sum -- 0 instead of NULL
FROM employees;`,
    },
  ],
};

export const INTERVIEW_NOTES = [
  {
    category: "Before the Interview",
    icon: "📋",
    color: "#10b981",
    tips: [
      "Know the execution order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT",
      "Understand NULL semantics: NULL ≠ NULL, use IS NULL, NOT IN + NULLs = empty set",
      "Master the 3 ranking functions: ROW_NUMBER (unique), RANK (gaps), DENSE_RANK (no gaps)",
      "Practice explaining your approach before writing SQL — interviewers love thought process",
      "Mention performance considerations: indexes, avoiding functions on WHERE columns",
    ],
  },
  {
    category: "Most Common Patterns",
    icon: "🎯",
    color: "#3b82f6",
    tips: [
      "Anti-join: LEFT JOIN ... WHERE right.id IS NULL — find non-matching rows",
      "Top-N per group: DENSE_RANK() OVER(PARTITION BY x ORDER BY y) WHERE rn <= N",
      "Running total: SUM(col) OVER(ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
      "Month-over-month: col - LAG(col) OVER(ORDER BY date)",
      "Duplicate removal: ROW_NUMBER() OVER(PARTITION BY key ORDER BY ...) keep rn=1",
    ],
  },
  {
    category: "FAANG-Level Topics",
    icon: "🏆",
    color: "#f97316",
    tips: [
      "Gaps & Islands: ROW_NUMBER() - date trick to group consecutive events",
      "Cohort analysis: users grouped by signup date, tracked over time",
      "Funnel analysis: COUNT at each step, compute drop-off rates",
      "Percentile / Median: PERCENTILE_CONT(0.5) or ROW_NUMBER trick for MySQL",
      "Recursive CTE: hierarchical data (org charts, category trees, comment threads)",
    ],
  },
  {
    category: "Optimization Tips",
    icon: "⚡",
    color: "#8b5cf6",
    tips: [
      "Sargable predicates: avoid WHERE YEAR(col) = 2024, use WHERE col BETWEEN '2024-01-01' AND '2024-12-31'",
      "EXISTS vs IN: EXISTS short-circuits, IN materializes full set — prefer EXISTS for large subqueries",
      "Avoid SELECT *: specify columns to reduce I/O and prevent schema-change surprises",
      "Filter early: push WHERE conditions close to the table scan in CTEs",
      "UNION vs UNION ALL: only use UNION when dedup is needed — UNION ALL is faster",
    ],
  },
  {
    category: "Common Mistakes",
    icon: "⚠️",
    color: "#ef4444",
    tips: [
      "Using = NULL instead of IS NULL — returns no rows, no error",
      "NOT IN when subquery might contain NULLs — use NOT EXISTS",
      "Forgetting GROUP BY non-aggregate columns — SQL will error or give wrong results",
      "HAVING instead of WHERE for row-level filters (slow, not indexed)",
      "LAST_VALUE wrong frame: default frame misses unbounded following, add ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING",
    ],
  },
];
