import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/data";
export const metadata: Metadata = { title: "Blog — PC Testing Tips, Guides & Tutorials", description: "Read our guides on testing your PC hardware, understanding browser capabilities, improving internet speed, and more." };

const ALL_POSTS = [
  ...BLOG_POSTS,
  { id: "dead-pixel-fix", title: "How to Fix Stuck Pixels on Your Monitor", excerpt: "Stuck pixels can often be fixed using specific software techniques. Here's everything you need to know.", date: "2024-12-28", readTime: "5 min read", category: "Guides", slug: "dead-pixel-fix" },
  { id: "webcam-not-working", title: "Webcam Not Working? Here's How to Fix It", excerpt: "A complete troubleshooting guide for webcam issues on Windows, macOS, and Chrome — with step-by-step solutions.", date: "2024-12-20", readTime: "7 min read", category: "Troubleshooting", slug: "webcam-not-working" },
  { id: "keyboard-cleaning-guide", title: "How to Clean Your Keyboard Properly", excerpt: "A dirty keyboard can cause stuck keys. Learn the safe way to clean mechanical and membrane keyboards.", date: "2024-12-15", readTime: "4 min read", category: "Guides", slug: "keyboard-cleaning-guide" },
  { id: "fps-vs-hz", title: "FPS vs Refresh Rate: What's the Difference?", excerpt: "Understanding the relationship between your GPU's frame rate and your monitor's refresh rate is key to smooth gaming.", date: "2024-12-08", readTime: "6 min read", category: "Education", slug: "fps-vs-hz" },
];

export default function BlogPage() {
  const categories = Array.from(new Set(ALL_POSTS.map(p => p.category)));
  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="container-site">
        <div style={{ marginBottom: "2.5rem" }}>
          <span className="badge badge-purple" style={{ marginBottom: "0.75rem" }}>Blog</span>
          <h1 className="section-title" style={{ marginBottom: "0.75rem" }}>PC Testing Guides & Tips</h1>
          <p className="section-subtitle">Learn how to diagnose hardware issues, understand tech specs, and get the most from our free tools.</p>
        </div>
        {/* Category filter (static) */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          <span style={{ padding: "0.375rem 0.875rem", background: "#1d8ced", color: "white", borderRadius: "9999px", fontSize: "0.82rem", fontWeight: 600 }}>All</span>
          {categories.map(cat => (
            <span key={cat} style={{ padding: "0.375rem 0.875rem", background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", borderRadius: "9999px", fontSize: "0.82rem", fontWeight: 500, cursor: "pointer" }}>{cat}</span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {ALL_POSTS.map((post, i) => (
            <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <div className={`card animate-fade-up stagger-${(i % 6) + 1}`} style={{ padding: "1.5rem", height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.875rem" }}>
                  <span className="badge badge-purple">{post.category}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{post.readTime}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", lineHeight: 1.4, marginBottom: "0.625rem" }}>{post.title}</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", lineHeight: 1.6, marginBottom: "1rem" }}>{post.excerpt}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{post.date}</span>
                  <span style={{ fontSize: "0.82rem", color: "#1d8ced", fontWeight: 600 }}>Read more →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
