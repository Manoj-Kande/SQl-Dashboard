"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { Flame, Trophy, Calendar } from "lucide-react";

export function StreakTracker() {
  const { streak, lastActiveDate, updateStreak } = useStore();

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  if (streak === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
        style={{ background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.3)" }}
      >
        <Flame size={14} style={{ color: "#f97316" }} />
        <span className="text-xs font-bold font-mono" style={{ color: "#f97316" }}>
          {streak} day streak
        </span>
        {streak >= 7 && <Trophy size={12} style={{ color: "#f59e0b" }} />}
      </motion.div>
    </AnimatePresence>
  );
}

export function StreakBanner() {
  const { streak } = useStore();
  if (streak < 3) return null;

  const msg = streak >= 30 ? "🏆 Legendary! 30+ day streak!"
    : streak >= 14 ? "🔥 On fire! 2-week streak!"
    : streak >= 7 ? "⚡ One week strong!"
    : `🎯 ${streak} day streak — keep going!`;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 py-2.5 rounded-xl text-sm font-medium text-center"
      style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)", color: "#f97316" }}
    >
      {msg}
    </motion.div>
  );
}
