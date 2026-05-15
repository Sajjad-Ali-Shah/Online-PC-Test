import Link from "next/link";
import type { Tool } from "@/lib/data";
import { ToolCard } from "@/components/ui/ToolCard";

interface ToolPageLayoutProps {
  tool: Tool;
  relatedTools: Tool[];
  children: React.ReactNode;
}

export function ToolPageLayout({ tool, relatedTools, children }: ToolPageLayoutProps) {
  return (
    <div style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <div className="container-site">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.83rem", color: "var(--text-muted)" }}>
          <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <Link href="/categories" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Tools</Link>
          <span>›</span>
          <span style={{ color: "var(--text)" }}>{tool.name}</span>
        </nav>

        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "2rem" }}>{tool.icon}</span>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem,4vw,2.25rem)", fontWeight: 800, color: "var(--text)" }}>
              {tool.name}
            </h1>
            <span className="badge badge-green">Free</span>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.7, maxWidth: "680px" }}>
            {tool.description}
          </p>
        </div>

        {/* Ad — top banner */}
        <div className="ad-placeholder" style={{ height: "90px", marginBottom: "1.5rem" }}>
          Advertisement · 728×90
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
          {/* Tool area */}
          <div className="tool-canvas" style={{ padding: "1.5rem" }}>
            {children}
          </div>

          {/* Side ad */}
          <div className="ad-placeholder" style={{ height: "250px", display: "flex" }}>
            Advertisement · 300×250
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "2rem" }}>
          {tool.tags.map(tag => (
            <span key={tag} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "0.5rem", padding: "0.25rem 0.625rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
              #{tag}
            </span>
          ))}
        </div>

        {/* Related tools */}
        {relatedTools.length > 0 && (
          <section style={{ marginTop: "3rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.25rem" }}>
              Related Tools
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
              {relatedTools.map((rt, i) => (
                <div key={rt.id} style={{ position: "relative" }} className={`animate-fade-up stagger-${i + 1}`}>
                  <ToolCard tool={rt} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
