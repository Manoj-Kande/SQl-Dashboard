import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ background: "#0a0f1e", minHeight: "100vh", color: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="text-center px-6">
        <div className="text-8xl font-black font-mono mb-4" style={{
          background: "linear-gradient(135deg, #10b981, #3b82f6)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>404</div>
        <h1 className="text-2xl font-bold mb-2" style={{ color: "#e2e8f0" }}>Page not found</h1>
        <p className="mb-8 text-sm" style={{ color: "#64748b" }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <button className="px-6 py-3 rounded-xl font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)", color: "#fff" }}>
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
