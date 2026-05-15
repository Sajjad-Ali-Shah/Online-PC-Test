import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, getToolsByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "All PC Testing Tools — Browse by Category",
  description: "Browse all 15 free online PC testing tools organized by category: input devices, audio & video, display, network, and system.",
};

export default function CategoriesPage() {
  return (
    <div style={{ paddingTop: "2.5rem", paddingBottom: "5rem" }}>
      <style>{`
        .cat-jump-link:hover { border-color: #1d8ced !important; color: #1d8ced !important; }
        .tool-link-card:hover { background: var(--card-hover) !important; box-shadow: var(--shadow-md) !important; transform: translateY(-2px); }
      `}</style>
      <div className="container-site">
        <div style={{ marginBottom: "2.5rem" }}>
          <span className="badge badge-blue" style={{ marginBottom: "0.75rem" }}>All Tools</span>
          <h1 className="section-title" style={{ marginBottom: "0.75rem" }}>Browse All 15 Tools</h1>
          <p className="section-subtitle">Free, browser-based tools to test every aspect of your PC and device — no downloads needed.</p>
        </div>

        <div className="ad-placeholder" style={{ height: "90px", marginBottom: "2rem" }}>Advertisement · 728×90</div>

        {CATEGORIES.map(cat => {
          const tools = getToolsByCategory(cat.id);
          return (
            <section key={cat.id} id={cat.id} style={{ marginBottom: "3rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "1.25rem" }}>
                <span style={{ fontSize: "1.75rem" }}>{cat.icon}</span>
                <div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.35rem", color: "var(--text)" }}>{cat.name}</h2>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{cat.description}</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
                {tools.map((tool, i) => (
                  <Link key={tool.id} href={`/tools/${tool.slug}`} style={{ textDecoration: "none", position: "relative" }}>
                    <div className={`card tool-link-card animate-fade-up stagger-${i + 1}`} style={{ padding: "1.25rem", height: "100%", transition: "all 0.2s" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.625rem" }}>
                        <span style={{ fontSize: "1.5rem" }}>{tool.icon}</span>
                        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem", color: "var(--text)" }}>{tool.name}</h3>
                      </div>
                      <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.55, marginBottom: "0.75rem" }}>{tool.shortDesc}</p>
                      <span style={{ fontSize: "0.8rem", color: "#1d8ced", fontWeight: 600 }}>Launch →</span>
                      {tool.popular && (
                        <span className="badge badge-blue" style={{ position: "absolute", top: "0.75rem", right: "0.75rem", fontSize: "0.62rem" }}>Popular</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <div style={{ padding: "1.5rem", background: "var(--bg-secondary)", borderRadius: "1rem", border: "1px solid var(--border)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.875rem", fontSize: "0.95rem" }}>Jump to Category</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {CATEGORIES.map(cat => (
              <a key={cat.id} href={`#${cat.id}`} className="cat-jump-link" style={{ padding: "0.4rem 0.875rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "0.5rem", textDecoration: "none", color: "var(--text)", fontSize: "0.83rem", fontWeight: 500, transition: "all 0.2s" }}>
                {cat.icon} {cat.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
