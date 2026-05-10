export default function Loading() {
  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", padding: "5rem 1.5rem" }}>
      <div className="max-w-7xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 rounded-lg w-48" style={{ background: "#0f172a" }} />
          <div className="h-4 rounded w-72" style={{ background: "#0f172a" }} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="h-36 rounded-xl" style={{ background: "#0f172a" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
