import type { Stage } from "@/types";

export const STAGES: Stage[] = [
  {
    id: 1,
    slug: "basic-select",
    title: "Basic SELECT Queries",
    icon: "🔍",
    color: "#10b981",
    colorDim: "#064e3b",
    desc: "Master the foundation — reading, projecting, and filtering table data",
    pattern:
      "Every SQL query starts here. Learn SELECT, WHERE, DISTINCT, CASE WHEN, and NULL handling.",
    difficulty: "Beginner",
    concepts: [
      "SELECT * vs SELECT cols",
      "WHERE with AND/OR/NOT",
      "IS NULL / IS NOT NULL",
      "CASE WHEN THEN ELSE",
      "DISTINCT",
      "LIKE & IN operator",
      "BETWEEN",
    ],
    syntax: `-- Basic template
SELECT col1, col2,
       CASE WHEN condition THEN 'A' ELSE 'B' END AS label
FROM   table_name
WHERE  col3 IS NOT NULL
  AND  col4 BETWEEN 10 AND 100
  AND  col5 IN ('x','y')
ORDER BY col1 DESC
LIMIT 10 OFFSET 20;`,
    problems: [
      {
        id: "p1",
        title: "Recyclable and Low Fat Products",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/recyclable-and-low-fat-products/",
        tags: ["SELECT", "WHERE"],
        note: "Classic multi-condition WHERE filter",
      },
      {
        id: "p2",
        title: "Find Customer Referee",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/find-customer-referee/",
        tags: ["NULL", "WHERE"],
        note: "Tricky NULL comparison — use IS NULL not ≠",
      },
      {
        id: "p3",
        title: "Big Countries",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/big-countries/",
        tags: ["WHERE", "OR"],
        note: "OR vs AND — know the difference",
      },
      {
        id: "p4",
        title: "Article Views I",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/article-views-i/",
        tags: ["SELECT", "DISTINCT"],
        note: "Self-join pattern on same table",
      },
      {
        id: "p5",
        title: "Invalid Tweets",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/invalid-tweets/",
        tags: ["LENGTH", "WHERE"],
        note: "String length function — LENGTH()",
      },
      {
        id: "p6",
        title: "Calculate Special Bonus",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/calculate-special-bonus/",
        tags: ["CASE WHEN", "MOD"],
        note: "Conditional computation with CASE",
      },
      {
        id: "p7",
        title: "Fix Names in a Table",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/fix-names-in-a-table/",
        tags: ["UPPER", "LOWER", "SUBSTR"],
        note: "String manipulation basics",
      },
      {
        id: "p8",
        title: "Patients With a Condition",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/patients-with-a-condition/",
        tags: ["LIKE", "WHERE"],
        note: "LIKE with % wildcard — boundary awareness",
      },
    ],
  },
  {
    id: 2,
    slug: "filtering-sorting",
    title: "Filtering, Sorting & Limits",
    icon: "⚡",
    color: "#3b82f6",
    colorDim: "#1e3a5f",
    desc: "Control result sets with ORDER BY, LIMIT, HAVING, and advanced filters",
    pattern:
      "Know when to use WHERE (before aggregation) vs HAVING (after). LIMIT is your friend for top-N queries.",
    difficulty: "Beginner",
    concepts: [
      "ORDER BY ASC/DESC",
      "LIMIT & OFFSET",
      "WHERE vs HAVING",
      "Multiple column sorting",
      "NULL ordering",
      "DISTINCT COUNT",
    ],
    syntax: `-- Top-N with null safety
SELECT DISTINCT salary
FROM Employee
ORDER BY salary DESC
LIMIT 1 OFFSET 1;  -- second highest

-- HAVING filters after GROUP BY
SELECT class
FROM Courses
GROUP BY class
HAVING COUNT(student) >= 5;`,
    problems: [
      {
        id: "p9",
        title: "Not Boring Movies",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/not-boring-movies/",
        tags: ["WHERE", "ORDER BY", "MOD"],
        note: "Compound filter + sort pattern",
      },
      {
        id: "p10",
        title: "Second Highest Salary",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/second-highest-salary/",
        tags: ["LIMIT", "OFFSET", "NULL"],
        note: "Classic — return NULL if not found",
      },
      {
        id: "p11",
        title: "Nth Highest Salary",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/nth-highest-salary/",
        tags: ["LIMIT", "OFFSET", "Function"],
        note: "Generalize second-highest using variable",
      },
      {
        id: "p12",
        title: "Rank Scores",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/rank-scores/",
        tags: ["ORDER BY", "DENSE_RANK"],
        note: "First taste of ranking — no gaps allowed",
      },
      {
        id: "p13",
        title: "Classes More Than 5 Students",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/classes-more-than-5-students/",
        tags: ["GROUP BY", "HAVING", "COUNT"],
        note: "HAVING COUNT > N — memorize this pattern",
      },
      {
        id: "p14",
        title: "Delete Duplicate Emails",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/delete-duplicate-emails/",
        tags: ["DELETE", "MIN", "GROUP BY"],
        note: "DELETE with self-join or subquery",
      },
      {
        id: "p15",
        title: "Biggest Single Number",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/biggest-single-number/",
        tags: ["GROUP BY", "HAVING", "MAX"],
        note: "Nested aggregation — MAX of filtered GROUP BY",
      },
    ],
  },
  {
    id: 3,
    slug: "aggregations-groupby",
    title: "Aggregations & GROUP BY",
    icon: "📊",
    color: "#8b5cf6",
    colorDim: "#3b1f6e",
    desc: "COUNT, SUM, AVG, MIN, MAX — the backbone of analytical SQL",
    pattern:
      "The GROUP BY → HAVING pipeline. Master COUNT(*) vs COUNT(col), and when AVG(CASE WHEN) beats a JOIN.",
    difficulty: "Beginner-Medium",
    concepts: [
      "COUNT(*) vs COUNT(col)",
      "GROUP BY multiple cols",
      "HAVING clause",
      "Conditional aggregation — SUM(CASE WHEN)",
      "ROUND() precision",
      "NULL in aggregations",
    ],
    syntax: `-- Standard aggregation
SELECT dept, COUNT(*) AS headcount,
       AVG(salary) AS avg_sal,
       SUM(CASE WHEN bonus > 0 THEN 1 ELSE 0 END) AS with_bonus
FROM   employees
WHERE  status = 'active'     -- filter rows first
GROUP BY dept
HAVING COUNT(*) >= 5         -- filter groups after
ORDER BY avg_sal DESC;`,
    problems: [
      {
        id: "p16",
        title: "Average Selling Price",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/average-selling-price/",
        tags: ["AVG", "JOIN", "GROUP BY"],
        note: "Weighted average — SUM(price*units)/SUM(units)",
      },
      {
        id: "p17",
        title: "Project Employees I",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/project-employees-i/",
        tags: ["AVG", "JOIN", "ROUND"],
        note: "Simple JOIN + AVG + ROUND pattern",
      },
      {
        id: "p18",
        title: "Percentage of Users Attended a Contest",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/percentage-of-users-attended-a-contest/",
        tags: ["COUNT", "SUBQUERY", "ROUND"],
        note: "Percentage = 100 * count / total",
      },
      {
        id: "p19",
        title: "Queries Quality and Percentage",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/queries-quality-and-percentage/",
        tags: ["AVG", "CASE WHEN", "ROUND"],
        note: "Conditional AVG using CASE WHEN",
      },
      {
        id: "p20",
        title: "Monthly Transactions I",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/monthly-transactions-i/",
        tags: ["DATE_FORMAT", "CASE WHEN", "GROUP BY"],
        note: "Pivot-like conditional aggregation",
      },
      {
        id: "p21",
        title: "Immediate Food Delivery I",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/immediate-food-delivery-i/",
        tags: ["ROUND", "AVG", "CASE WHEN"],
        note: "Ratio calculation with conditional count",
      },
      {
        id: "p22",
        title: "Count Salary Categories",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/count-salary-categories/",
        tags: ["UNION ALL", "CASE WHEN"],
        note: "UNION ALL for static row generation",
      },
      {
        id: "p23",
        title: "User Activity for the Past 30 Days",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/user-activity-for-the-past-30-days-i/",
        tags: ["DATE", "COUNT DISTINCT"],
        note: "DATE range filtering + DISTINCT count",
      },
    ],
  },
  {
    id: 4,
    slug: "joins",
    title: "JOINs — The Core Skill",
    icon: "🔗",
    color: "#f59e0b",
    colorDim: "#5c3a00",
    desc: "INNER, LEFT, RIGHT, FULL, SELF, CROSS — master every JOIN type with real patterns",
    pattern:
      "LEFT JOIN + IS NULL = anti-join (find rows with no match). Self-join detects duplicates or comparisons within same table.",
    difficulty: "Medium",
    concepts: [
      "INNER vs LEFT JOIN",
      "Anti-join: LEFT JOIN ... IS NULL",
      "Self-join pattern",
      "Multi-table joins",
      "JOIN on multiple conditions",
      "USING vs ON clause",
    ],
    syntax: `-- INNER / LEFT / ANTI-JOIN
SELECT a.id, b.name
FROM   orders a
  LEFT JOIN customers b ON a.cust_id = b.id
WHERE  b.id IS NULL;  -- Anti-join

-- Self-join: employees and their managers
SELECT e.name AS emp, m.name AS mgr
FROM   employees e
  JOIN employees m ON e.manager_id = m.id;

-- UNION ALL
SELECT 'active' AS status, id FROM users WHERE active = 1
UNION ALL
SELECT 'inactive', id FROM users WHERE active = 0;`,
    problems: [
      {
        id: "p24",
        title: "Replace Employee ID",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/",
        tags: ["LEFT JOIN"],
        note: "Basic LEFT JOIN — show NULL when no match",
      },
      {
        id: "p25",
        title: "Product Sales Analysis I",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/product-sales-analysis-i/",
        tags: ["JOIN", "INNER JOIN"],
        note: "Simple INNER JOIN across tables",
      },
      {
        id: "p26",
        title: "Customer Who Visited but Did Not Make Transactions",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/",
        tags: ["LEFT JOIN", "IS NULL", "COUNT"],
        note: "Anti-join — the most tested pattern",
      },
      {
        id: "p27",
        title: "Rising Temperature",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/rising-temperature/",
        tags: ["SELF JOIN", "DATEDIFF"],
        note: "Self-join with date arithmetic",
      },
      {
        id: "p28",
        title: "Students and Examinations",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/students-and-examinations/",
        tags: ["CROSS JOIN", "LEFT JOIN", "COUNT"],
        note: "CROSS JOIN to generate all combinations",
      },
      {
        id: "p29",
        title: "Managers With at Least 5 Reports",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/managers-with-at-least-5-direct-reports/",
        tags: ["SELF JOIN", "GROUP BY", "HAVING"],
        note: "Self-referencing table pattern",
      },
      {
        id: "p30",
        title: "Employees Whose Manager Left",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/employees-whose-manager-left-the-company/",
        tags: ["LEFT JOIN", "IS NULL", "WHERE"],
        note: "Find orphaned rows with anti-join",
      },
      {
        id: "p31",
        title: "Game Play Analysis IV",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/game-play-analysis-iv/",
        tags: ["JOIN", "DATE", "MIN"],
        note: "Join on MIN date — first event pattern",
      },
      {
        id: "p32",
        title: "Restaurant Growth",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/restaurant-growth/",
        tags: ["JOIN", "SUM", "DATE"],
        note: "Rolling sum using self-join on date range",
      },
    ],
  },
  {
    id: 5,
    slug: "subqueries",
    title: "Subqueries",
    icon: "🎯",
    color: "#ef4444",
    colorDim: "#5c1010",
    desc: "Correlated subqueries, EXISTS, IN — and when to replace them with JOINs or CTEs",
    pattern:
      "Correlated subquery runs once per row — often slow. Convert to JOIN + GROUP BY or CTE. EXISTS is faster than IN for large sets.",
    difficulty: "Medium",
    concepts: [
      "Scalar subquery",
      "IN vs EXISTS performance",
      "Correlated subquery",
      "NOT IN trap with NULLs",
      "Subquery in FROM (derived table)",
      "ANY / ALL operators",
    ],
    syntax: `-- IN vs EXISTS
SELECT * FROM orders o
WHERE EXISTS (
  SELECT 1 FROM customers c
  WHERE c.id = o.cust_id AND c.country = 'IN'
);

-- Correlated → Window rewrite
SELECT *, (
  SELECT AVG(salary) FROM emp e2
  WHERE e2.dept = e1.dept
) AS dept_avg
FROM emp e1;
-- Better as: AVG(salary) OVER(PARTITION BY dept)`,
    problems: [
      {
        id: "p33",
        title: "Sales Analysis III",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/sales-analysis-iii/",
        tags: ["Subquery", "NOT IN", "GROUP BY"],
        note: "NOT IN — remember NULLs break it",
      },
      {
        id: "p34",
        title: "Immediate Food Delivery II",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/immediate-food-delivery-ii/",
        tags: ["Subquery", "MIN", "GROUP BY"],
        note: "Subquery in WHERE using MIN per group",
      },
      {
        id: "p35",
        title: "Movie Rating",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/movie-rating/",
        tags: ["Subquery", "UNION", "AVG"],
        note: "UNION of two separate scalar subquery results",
      },
      {
        id: "p36",
        title: "Employee Bonus",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/employee-bonus/",
        tags: ["LEFT JOIN", "IS NULL", "Subquery"],
        note: "NULL-safe comparison — don't use NOT IN",
      },
      {
        id: "p37",
        title: "Top Travellers",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/top-travellers/",
        tags: ["LEFT JOIN", "SUM", "IFNULL"],
        note: "IFNULL for 0 instead of NULL in SUM",
      },
      {
        id: "p38",
        title: "Human Traffic of Stadium",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/human-traffic-of-stadium/",
        tags: ["Subquery", "Self JOIN", "Consecutive"],
        note: "3-consecutive-rows — subquery + UNION",
      },
      {
        id: "p39",
        title: "Investments in 2016",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/investments-in-2016/",
        tags: ["Subquery", "IN", "COUNT"],
        note: "Subquery to filter groups meeting criteria",
      },
    ],
  },
  {
    id: 6,
    slug: "ctes-recursive",
    title: "CTEs & Recursive Queries",
    icon: "🌀",
    color: "#06b6d4",
    colorDim: "#0c4a6e",
    desc: "WITH clause to break complex queries into readable, reusable steps",
    pattern:
      "CTE = named subquery you can reference multiple times. Recursive CTE = hierarchies and sequences. Always prefer CTE over nested subqueries for readability.",
    difficulty: "Medium",
    concepts: [
      "WITH clause syntax",
      "Multiple CTEs chained",
      "CTE vs Subquery tradeoffs",
      "Recursive CTE structure",
      "Anchor + recursive member",
      "Termination condition",
    ],
    syntax: `-- CTE (preferred over nested subqueries)
WITH ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) dr
  FROM employees
),
dept_avg AS (
  SELECT dept, AVG(salary) avg_sal FROM employees GROUP BY dept
)
SELECT r.name, r.salary, d.avg_sal
FROM   ranked r JOIN dept_avg d USING (dept)
WHERE  r.dr <= 3;

-- Recursive CTE: org hierarchy
WITH RECURSIVE org AS (
  SELECT id, name, manager_id, 1 AS lvl FROM emp WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, e.manager_id, o.lvl+1
  FROM emp e JOIN org o ON e.manager_id = o.id
)
SELECT * FROM org;`,
    problems: [
      {
        id: "p40",
        title: "Product Price at a Given Date",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/product-price-at-a-given-date/",
        tags: ["CTE", "MAX DATE", "CASE WHEN"],
        note: "CTE to find last price before a date",
      },
      {
        id: "p41",
        title: "Last Person to Fit in the Bus",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/last-person-to-fit-in-the-bus/",
        tags: ["CTE", "Cumulative SUM", "Window"],
        note: "Running sum CTE to find cutoff row",
      },
      {
        id: "p42",
        title: "Friend Requests II",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/",
        tags: ["CTE", "UNION ALL", "GROUP BY"],
        note: "Bidirectional friendship — UNION then COUNT",
      },
      {
        id: "p43",
        title: "Monthly Transactions II",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/monthly-transactions-ii/",
        tags: ["CTE", "DATE", "CASE WHEN"],
        note: "Multi-step CTE: filter, classify, aggregate",
      },
      {
        id: "p44",
        title: "Consecutive Available Seats",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/consecutive-available-seats/",
        tags: ["CTE", "SELF JOIN"],
        note: "Consecutive detection with self-join",
      },
      {
        id: "p45",
        title: "Tree Node",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/tree-node/",
        tags: ["Recursive CTE", "Hierarchy"],
        note: "Recursive hierarchy traversal pattern",
      },
      {
        id: "p46",
        title: "Report Contiguous Dates",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/report-contiguous-dates/",
        tags: ["CTE", "UNION ALL", "Gaps"],
        note: "Gaps & Islands — the hardest CTE pattern",
      },
    ],
  },
  {
    id: 7,
    slug: "window-ranking",
    title: "Window Functions — Ranking",
    icon: "🏆",
    color: "#f97316",
    colorDim: "#5c2800",
    desc: "ROW_NUMBER, RANK, DENSE_RANK, NTILE — partition and order without collapsing rows",
    pattern:
      "ROW_NUMBER = always unique. RANK = skips after ties. DENSE_RANK = no gaps. Use ROW_NUMBER for top-N-per-group, DENSE_RANK for leaderboards.",
    difficulty: "Medium-Hard",
    concepts: [
      "OVER(PARTITION BY ... ORDER BY ...)",
      "ROW_NUMBER vs RANK vs DENSE_RANK",
      "NTILE(N) buckets",
      "PERCENT_RANK / CUME_DIST",
      "Top-N per group pattern",
      "Ties handling",
    ],
    syntax: `-- Ranking functions
SELECT name, salary, dept,
  ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn,
  RANK()       OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk,
  DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS drnk
FROM employees;

-- Top-N per group
WITH ranked AS (
  SELECT *, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dr
  FROM employees
)
SELECT * FROM ranked WHERE dr <= 3;`,
    problems: [
      {
        id: "p47",
        title: "Rank Scores",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/rank-scores/",
        tags: ["DENSE_RANK", "ORDER BY"],
        note: "DENSE_RANK — no gap between tied ranks",
      },
      {
        id: "p48",
        title: "Department Highest Salary",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/department-highest-salary/",
        tags: ["RANK", "PARTITION BY", "JOIN"],
        note: "RANK per department — inner query filter",
      },
      {
        id: "p49",
        title: "Department Top Three Salaries",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/department-top-three-salaries/",
        tags: ["DENSE_RANK", "PARTITION BY", "CTE"],
        note: "Top-N per group — the FAANG classic",
      },
      {
        id: "p50",
        title: "The Number of Employees Who Report to Each Employee",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/the-number-of-employees-which-report-to-each-employee/",
        tags: ["SELF JOIN", "ROUND", "AVG"],
        note: "Self-join aggregation — reports per manager",
      },
      {
        id: "p51",
        title: "Biggest Window Between Visits",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/biggest-window-between-visits/",
        tags: ["LAG", "DATEDIFF", "PARTITION BY"],
        note: "LAG to get previous row's date per user",
      },
      {
        id: "p52",
        title: "Page Recommendations",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/page-recommendations/",
        tags: ["JOIN", "NOT IN", "Subquery"],
        note: "Friend-of-friend recommendation query",
      },
      {
        id: "p53",
        title: "Median Employee Salary",
        difficulty: "Hard",
        platform: "DataLemur",
        url: "https://datalemur.com/questions/median-employee-salary",
        tags: ["ROW_NUMBER", "CTE", "Median"],
        note: "Median via ROW_NUMBER — classic hard pattern",
      },
    ],
  },
  {
    id: 8,
    slug: "window-analytics",
    title: "Window Functions — Analytics",
    icon: "📈",
    color: "#a855f7",
    colorDim: "#3b0764",
    desc: "LAG, LEAD, running totals, moving averages — the analytics engineer's toolkit",
    pattern:
      "LAG(col, 1) = previous row. LEAD(col, 1) = next row. SUM() OVER(ORDER BY) = running total. Frame clause controls window size for moving averages.",
    difficulty: "Hard",
    concepts: [
      "LAG(col, n, default)",
      "LEAD(col, n, default)",
      "Running total: SUM() OVER(ORDER BY)",
      "Moving average: AVG() OVER(ROWS BETWEEN)",
      "FIRST_VALUE / LAST_VALUE",
      "ROWS vs RANGE frame",
    ],
    syntax: `-- Running sum + LAG for MoM change
SELECT month, revenue,
  SUM(revenue) OVER (ORDER BY month
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
  revenue - LAG(revenue) OVER (ORDER BY month) AS mom_delta
FROM monthly_sales;

-- Moving average (3-period)
SELECT date, revenue,
  AVG(revenue) OVER (
    ORDER BY date
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  ) AS moving_avg_3d
FROM daily_sales;`,
    problems: [
      {
        id: "p54",
        title: "Consecutive Numbers",
        difficulty: "Medium",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/consecutive-numbers/",
        tags: ["LAG", "LEAD", "Window"],
        note: "LAG + LEAD to detect 3-in-a-row",
      },
      {
        id: "p55",
        title: "Game Play Analysis II",
        difficulty: "Easy",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/game-play-analysis-ii/",
        tags: ["FIRST_VALUE", "MIN", "Window"],
        note: "First login device per player",
      },
      {
        id: "p56",
        title: "Trips and Users",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/trips-and-users/",
        tags: ["JOIN", "CASE WHEN", "DATE"],
        note: "Multi-join with cancellation rate — filter before join",
      },
      {
        id: "p57",
        title: "Moving Average (DataLemur)",
        difficulty: "Medium",
        platform: "DataLemur",
        url: "https://datalemur.com/questions/rolling-average-weekly",
        tags: ["Window", "AVG", "ROWS BETWEEN"],
        note: "3-row rolling average — ROWS BETWEEN 2 PRECEDING",
      },
      {
        id: "p58",
        title: "Histogram of Users (DataLemur)",
        difficulty: "Medium",
        platform: "DataLemur",
        url: "https://datalemur.com/questions/histogram-users-purchases",
        tags: ["RANK", "LAG", "Window"],
        note: "Most recent purchase per user + histogram",
      },
      {
        id: "p59",
        title: "International Call Percentage (DataLemur)",
        difficulty: "Medium",
        platform: "DataLemur",
        url: "https://datalemur.com/questions/international-call-percentage",
        tags: ["JOIN", "COUNT", "ROUND"],
        note: "Self-join to compare caller/receiver countries",
      },
      {
        id: "p60",
        title: "User Purchase Platform (DataLemur)",
        difficulty: "Hard",
        platform: "DataLemur",
        url: "https://datalemur.com/questions/user-purchase-platform",
        tags: ["Window", "CTE", "CASE WHEN"],
        note: "Classify users per day: both/mobile/desktop",
      },
    ],
  },
  {
    id: 9,
    slug: "advanced-patterns",
    title: "Advanced Patterns",
    icon: "🧩",
    color: "#ec4899",
    colorDim: "#5c0a2e",
    desc: "Gaps & Islands, PIVOT, Median, Running totals — Senior/FAANG-level techniques",
    pattern:
      "Gaps & Islands: ROW_NUMBER - ROW_NUMBER trick groups consecutive sequences. PIVOT: conditional aggregation via CASE WHEN + GROUP BY (no PIVOT keyword in MySQL).",
    difficulty: "Hard",
    concepts: [
      "Gaps & Islands technique",
      "PIVOT with CASE WHEN",
      "Median without PERCENTILE_CONT",
      "Cumulative distribution",
      "Partitioned running sums",
      "Dynamic SQL patterns",
    ],
    syntax: `-- PIVOT using CASE WHEN (portable)
SELECT user_id,
  SUM(CASE WHEN action='like'    THEN 1 ELSE 0 END) AS likes,
  SUM(CASE WHEN action='comment' THEN 1 ELSE 0 END) AS comments,
  SUM(CASE WHEN action='share'   THEN 1 ELSE 0 END) AS shares
FROM events GROUP BY user_id;

-- Gaps & Islands
WITH numbered AS (
  SELECT date, ROW_NUMBER() OVER (ORDER BY date) AS rn
  FROM activity
),
islands AS (
  SELECT date, date - rn * INTERVAL '1 day' AS grp
  FROM numbered
)
SELECT MIN(date) AS start, MAX(date) AS end, COUNT(*) AS len
FROM islands GROUP BY grp;`,
    problems: [
      {
        id: "p61",
        title: "Human Traffic of Stadium",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/human-traffic-of-stadium/",
        tags: ["Gaps & Islands", "Self JOIN", "CTE"],
        note: "3-consecutive days > 100 — gaps & islands",
      },
      {
        id: "p62",
        title: "Find Median Given Frequency",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/find-median-given-frequency-of-numbers/",
        tags: ["Cumulative SUM", "BETWEEN", "Median"],
        note: "Median from frequency table — running sum trick",
      },
      {
        id: "p63",
        title: "Students Report By Geography",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/students-report-by-geography/",
        tags: ["PIVOT", "ROW_NUMBER", "CASE WHEN"],
        note: "PIVOT by continent using row-number partitioning",
      },
      {
        id: "p64",
        title: "Find Cumulative Salary of an Employee",
        difficulty: "Hard",
        platform: "LeetCode",
        url: "https://leetcode.com/problems/find-cumulative-salary-of-an-employee/",
        tags: ["Running Total", "SELF JOIN", "DATE"],
        note: "3-month rolling salary sum with exclusions",
      },
      {
        id: "p65",
        title: "Cumulative Salary (DataLemur)",
        difficulty: "Hard",
        platform: "DataLemur",
        url: "https://datalemur.com/questions/cumulative-purchases",
        tags: ["Running Total", "Window", "CTE"],
        note: "Cumulative purchases per user — running SUM",
      },
    ],
  },
];

export const ALL_PROBLEMS = STAGES.flatMap((s) =>
  s.problems.map((p) => ({ ...p, stageId: s.id, stageName: s.title }))
);
