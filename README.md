# 🗄️ SQL Mastery — Premium SQL Interview Prep Platform

A production-grade, full-featured SQL interview preparation platform built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**.

---

## ✨ Features

- **9-Stage Learning Roadmap** — Structured path from SELECT basics to FAANG-level SQL
- **150+ Curated Problems** — LeetCode, StrataScratch, DataLemur with tags, notes, difficulty
- **79 Company Questions** — Real questions from Meta, Google, Amazon, Uber, Netflix & more
- **SQL Cheatsheets** — JOINs, Window Functions, CTEs, Advanced Patterns with copy-ready SQL
- **Interactive JOIN Visualizer** — Visual Venn diagrams for all JOIN types
- **Window Functions Guide** — Animated SQL result previews for ROW_NUMBER, RANK, LAG, SUM OVER
- **Progress Tracking** — Completion, bookmarks, streaks — all persisted in localStorage
- **Analytics Dashboard** — Overall progress ring, difficulty breakdown, stage-level bars
- **Command Palette** — Global `Ctrl/Cmd+K` search across problems, stages, companies
- **Dark Premium UI** — Black backgrounds, glassmorphism, neon glows, gradient cards
- **Fully Responsive** — Mobile-first layout with sidebar drawer

---

## 🚀 Quick Start

```bash
# Clone or download
cd sql-mastery

# Install dependencies
npm install

# Start dev server
npm run dev
# Open http://localhost:3000

# Build for production
npm run build
npm start
```

---

## 📁 Project Structure

```
/app
  page.tsx              — Landing page
  /dashboard            — Roadmap with stage cards
  /stage/[slug]         — Individual stage detail page
  /cheatsheets          — SQL cheatsheets + visualizations
  /interview-notes      — Interview patterns and tips
  /company              — 79 Ankit Bansal company questions
  /analytics            — Progress analytics dashboard
  layout.tsx            — Root layout with dark theme

/components
  NavBar.tsx            — Sticky navigation with command palette
  Sidebar.tsx           — Stage navigation sidebar
  ProblemCard.tsx       — Problem card with bookmark, complete, notes
  ProgressRing.tsx      — Animated SVG progress ring
  StreakTracker.tsx      — Daily streak component
  Skeleton.tsx          — Loading skeleton shimmer
  Toast.tsx             — Toast notification system
  CommandPalette.tsx    — Global Ctrl+K search palette
  JoinVisualizer.tsx    — Interactive JOIN Venn diagrams
  WindowFunctionsGuide.tsx — Window functions visual guide

/data
  stages.ts             — 9 stages with problems, concepts, syntax
  top50.ts              — Top 50 must-solve problems
  company-questions.ts  — 79 Ankit Bansal questions
  cheatsheets.ts        — Cheatsheet content (JOINs, Window, Patterns)

/store
  useStore.ts           — Zustand store (completed, bookmarks, streak)

/hooks
  useLocalStorage.ts    — LocalStorage hook with SSR safety
  useDebounce.ts        — Debounce hook
  useSearch.ts          — Global search hook

/lib
  utils.ts              — Utility functions (cn, getStageProgress, etc.)

/types
  index.ts              — TypeScript interfaces
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#0a0f1e` |
| Card | `#0f172a` |
| Accent Green | `#10b981` |
| Accent Blue | `#3b82f6` |
| Accent Purple | `#8b5cf6` |
| Text Primary | `#e2e8f0` |
| Text Muted | `#64748b` |

---

## 🌐 Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) — zero configuration needed.

---

## 📊 Data Sources

- Problems from [LeetCode SQL](https://leetcode.com/problemset/?topicSlugs=database)
- Company questions from [Ankit Bansal's 79 SQL challenge](https://www.linkedin.com/in/ankitbansal6/)
- Cheatsheets synthesized from real FAANG interview patterns

---

Built for engineers preparing for data/analytics/backend engineering roles. 🚀
