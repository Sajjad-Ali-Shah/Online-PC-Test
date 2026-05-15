import Link from "next/link";
import { POPULAR_TOOLS } from "@/lib/data";
import { ToolCard } from "@/components/ui/ToolCard";

export default function NotFound() {
  return (
    <div style={{ paddingTop: "5rem", paddingBottom: "5rem", textAlign: "center" }}>
      <div className="container-site">
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔍</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 800, color: "var(--text)", marginBottom: "0.75rem" }}>
          404 — Page Not Found
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "2rem", fontSize: "1.05rem" }}>
          The page you&apos;re looking for doesn&apos;t exist. Try one of our popular tools below.
        </p>
        <div style={{ display: "flex", gap: "0.875rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
          <Link href="/" className="btn-primary">← Go Home</Link>
          <Link href="/categories" className="btn-secondary">Browse All Tools</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem", textAlign: "left", maxWidth: "900px", margin: "0 auto" }}>
          {POPULAR_TOOLS.slice(0, 4).map(t => <div key={t.id} style={{ position: "relative" }}><ToolCard tool={t} /></div>)}
        </div>
      </div>
    </div>
  );
}
