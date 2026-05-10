"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import { getDifficultyColor, getPlatformColor } from "@/lib/utils";
import type { Problem } from "@/types";
import { ExternalLink, Bookmark, CheckCircle2, Circle, Tag, StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/components/Toast";

interface ProblemCardProps {
  problem: Problem;
  index?: number;
}

export function ProblemCard({ problem, index }: ProblemCardProps) {
  const { completed, bookmarks, notes, toggleCompleted, toggleBookmark, setNote } = useStore();
  const [showNote, setShowNote] = useState(false);
  const [noteText, setNoteText] = useState(notes[problem.id] || "");

  const isDone = !!completed[problem.id];
  const isBookmarked = !!bookmarks[problem.id];
  const diffColor = getDifficultyColor(problem.difficulty);
  const platColor = getPlatformColor(problem.platform);

  const saveNote = () => {
    setNote(problem.id, noteText);
    setShowNote(false);
  };

  return (
    <div
      className={cn(
        "group relative rounded-xl transition-all duration-200",
        isDone ? "opacity-60" : ""
      )}
      style={{
        background: isDone ? "#080d1a" : "#0f172a",
        border: `1px solid ${isDone ? "#1a2035" : "#1e293b"}`,
        borderLeft: `3px solid ${isDone ? "#10b981" : diffColor.text}`,
      }}
      onMouseEnter={(e) => {
        if (!isDone) {
          (e.currentTarget as HTMLDivElement).style.borderColor = diffColor.border;
          (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 24px rgba(0,0,0,0.4)`;
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = isDone ? "#1a2035" : "#1e293b";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      <div className="p-3.5">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => toggleCompleted(problem.id)}
            className="mt-0.5 shrink-0 transition-transform hover:scale-110"
            title={isDone ? "Mark incomplete" : "Mark complete"}
          >
            {isDone ? (
              <CheckCircle2 size={18} style={{ color: "#10b981" }} />
            ) : (
              <Circle size={18} style={{ color: "#475569" }} />
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              {index !== undefined && (
                <span className="text-xs font-mono" style={{ color: "#475569" }}>#{index + 1}</span>
              )}
              <span
                className={cn("text-sm font-semibold leading-snug", isDone ? "line-through" : "")}
                style={{ color: isDone ? "#475569" : "#e2e8f0" }}
              >
                {problem.title}
              </span>
            </div>

            {/* Tags row */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {/* Difficulty */}
              <span
                className="tag"
                style={{ background: diffColor.bg, color: diffColor.text }}
              >
                {problem.difficulty}
              </span>

              {/* Platform */}
              <span
                className="tag"
                style={{ background: platColor.bg, color: platColor.text }}
              >
                {problem.platform}
              </span>

              {/* Topic tags */}
              {problem.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="tag"
                  style={{ background: "#1e293b", color: "#64748b" }}
                >
                  <Tag size={9} />
                  {tag}
                </span>
              ))}
            </div>

            {/* Note hint */}
            {problem.note && (
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "#64748b" }}>
                💡 {problem.note}
              </p>
            )}

            {/* User note */}
            {notes[problem.id] && (
              <p className="mt-1.5 text-xs leading-relaxed px-2 py-1 rounded" style={{ color: "#94a3b8", background: "rgba(59,130,246,0.08)", borderLeft: "2px solid #3b82f6" }}>
                📝 {notes[problem.id]}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Note */}
            <button
              onClick={() => setShowNote(!showNote)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: showNote ? "rgba(59,130,246,0.2)" : "#1e293b", color: showNote ? "#3b82f6" : "#475569" }}
              title="Add note"
            >
              <StickyNote size={13} />
            </button>

            {/* Bookmark */}
            <button
              onClick={() => toggleBookmark(problem.id)}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: isBookmarked ? "rgba(245,158,11,0.2)" : "#1e293b", color: isBookmarked ? "#f59e0b" : "#475569" }}
              title={isBookmarked ? "Remove bookmark" : "Bookmark"}
            >
              <Bookmark size={13} fill={isBookmarked ? "#f59e0b" : "none"} />
            </button>

            {/* External link */}
            <a
              href={problem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
              style={{ background: "#1e293b", color: "#64748b" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(16,185,129,0.15)";
                (e.currentTarget as HTMLAnchorElement).style.color = "#10b981";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1e293b";
                (e.currentTarget as HTMLAnchorElement).style.color = "#64748b";
              }}
              title="Solve on platform"
            >
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Note input */}
        {showNote && (
          <div className="mt-2.5 pt-2.5 border-t" style={{ borderColor: "#1e293b" }}>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Add your solution approach, key insight..."
              className="w-full text-xs px-3 py-2 rounded-lg resize-none outline-none font-mono"
              style={{
                background: "#080d1a",
                border: "1px solid #2d3f5f",
                color: "#e2e8f0",
                lineHeight: 1.6,
                minHeight: 72,
              }}
              rows={3}
            />
            <div className="flex justify-end gap-2 mt-1.5">
              <button
                onClick={() => setShowNote(false)}
                className="text-xs px-2.5 py-1 rounded-md"
                style={{ color: "#64748b" }}
              >
                Cancel
              </button>
              <button
                onClick={saveNote}
                className="text-xs px-3 py-1 rounded-md font-medium"
                style={{ background: "rgba(16,185,129,0.2)", color: "#10b981", border: "1px solid rgba(16,185,129,0.3)" }}
              >
                Save note
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
