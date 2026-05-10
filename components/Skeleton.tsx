"use client";

export function SkeletonBlock({ w = "100%", h = 16, rounded = 8 }: { w?: string | number; h?: number; rounded?: number }) {
  return (
    <div
      className="animate-pulse"
      style={{ width: w, height: h, borderRadius: rounded, background: "linear-gradient(90deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s linear infinite" }}
    />
  );
}

export function ProblemCardSkeleton() {
  return (
    <div className="p-4 rounded-xl" style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
      <div className="flex items-start gap-3">
        <div className="w-5 h-5 rounded-full animate-pulse" style={{ background: "#1e293b" }} />
        <div className="flex-1 space-y-2">
          <SkeletonBlock h={14} w="70%" />
          <div className="flex gap-2">
            <SkeletonBlock h={18} w={60} rounded={20} />
            <SkeletonBlock h={18} w={70} rounded={20} />
            <SkeletonBlock h={18} w={80} rounded={20} />
          </div>
        </div>
        <div className="flex gap-1">
          <SkeletonBlock h={28} w={28} rounded={8} />
          <SkeletonBlock h={28} w={28} rounded={8} />
        </div>
      </div>
    </div>
  );
}

export function StageCardSkeleton() {
  return (
    <div className="p-4 rounded-xl" style={{ background: "#0f172a", border: "1px solid #1e293b" }}>
      <div className="flex gap-4 mb-3">
        <SkeletonBlock h={44} w={44} rounded={12} />
        <div className="flex-1 space-y-2">
          <SkeletonBlock h={12} w="40%" />
          <SkeletonBlock h={16} w="80%" />
        </div>
      </div>
      <SkeletonBlock h={4} />
    </div>
  );
}
