import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS, CATEGORIES, POPULAR_TOOLS, BLOG_POSTS, getToolsByCategory } from "@/lib/data";
import { ToolCard } from "@/components/ui/ToolCard";

export const metadata: Metadata = {
  title: "Online PC Test — Free Hardware & Browser Testing Tools",
  description: "Test your keyboard, mouse, microphone, webcam, internet speed, screen resolution, and more — free online tools, no downloads needed.",
};

const FAQ = [
  { q: "Are all tools completely free?", a: "Yes. Every tool on Online PC Test is 100% free to use with no signup, no downloads, and no time limits." },
  { q: "Do you store any data from my tests?", a: "No. All testing happens locally in your browser. We do not collect, store, or transmit any personal hardware data." },
  { q: "Why does the microphone/webcam tester ask for permissions?", a: "Browser security requires explicit permission for microphone and camera access. We only use these for real-time testing and never record or upload any data." },
  { q: "Do these tools work on mobile devices?", a: "Yes! All tools are mobile-responsive. Some hardware-specific tools like keyboard tester work best on desktop." },
  { q: "How accurate is the internet speed test?", a: "Our speed test provides an estimate based on browser capabilities. For the most accurate results, close other applications and browser tabs first." },
];

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────── */}
      <section className="hero-grid hero-glow" style={{ paddingTop: "5rem", paddingBottom: "5rem", position: "relative", overflow: "hidden" }}>
        <div className="container-site" style={{ textAlign: "center" }}>
          <div className="animate-fade-up" style={{ marginBottom: "1rem" }}>
            <span className="badge badge-blue">✦ 15 Free Online Tools</span>
          </div>
          <h1 className="animate-fade-up stagger-1" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5.5vw, 3.75rem)", fontWeight: 800, lineHeight: 1.1, color: "var(--text)", marginBottom: "1.25rem" }}>
            Test Your PC & Browser —{" "}
            <span style={{ background: "linear-gradient(135deg, #1d8ced, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Instantly Free
            </span>
          </h1>
          <p className="animate-fade-up stagger-2 section-subtitle" style={{ margin: "0 auto 2rem", maxWidth: "560px" }}>
            Keyboard tester, mouse checker, webcam test, speed test, screen resolution, and 10 more tools — all in your browser. No downloads. No signup.
          </p>
          <div className="animate-fade-up stagger-3" style={{ display: "flex", gap: "0.875rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/categories" className="btn-primary" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
              Browse All Tools →
            </Link>
            <Link href="#popular" className="btn-secondary" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
              Popular Tools
            </Link>
          </div>
          {/* Stats row */}
          <div className="animate-fade-up stagger-4" style={{ display: "flex", justifyContent: "center", gap: "2.5rem", marginTop: "3rem", flexWrap: "wrap" }}>
            {[["15+", "Free Tools"], ["0", "Downloads Needed"], ["100%", "Browser-Based"], ["5M+", "Tests Run"]].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.65rem", fontWeight: 800, color: "#1d8ced" }}>{num}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Ad Banner ────────────────────────── */}
      <div className="container-site" style={{ paddingTop: "1.5rem" }}>
        <div className="ad-placeholder" style={{ height: "90px" }}>Advertisement · 728×90</div>
      </div>

      {/* ─── Popular Tools ────────────────────── */}
      <section id="popular" style={{ padding: "4rem 0" }}>
        <div className="container-site">
          <div style={{ marginBottom: "2rem", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="badge badge-blue" style={{ marginBottom: "0.5rem" }}>Most Used</span>
              <h2 className="section-title">Popular Tools</h2>
            </div>
            <Link href="/categories" style={{ color: "#1d8ced", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem" }}>
              View all 15 tools →
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
            {POPULAR_TOOLS.map((tool, i) => (
              <div key={tool.id} style={{ position: "relative" }} className={`animate-fade-up stagger-${i + 1}`}>
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Categories ───────────────────────── */}
      <section style={{ padding: "4rem 0", background: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="badge badge-purple" style={{ marginBottom: "0.5rem" }}>Organized</span>
            <h2 className="section-title">Tool Categories</h2>
            <p className="section-subtitle" style={{ margin: "0.75rem auto 0" }}>Find exactly what you need</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
            {CATEGORIES.map((cat, i) => {
              const tools = getToolsByCategory(cat.id);
              return (
                <Link key={cat.id} href={`/categories#${cat.id}`} style={{ textDecoration: "none" }}>
                  <div className={`card animate-fade-up stagger-${i + 1}`} style={{ padding: "1.5rem" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{cat.icon}</div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: "0.375rem" }}>{cat.name}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.55, marginBottom: "0.75rem" }}>{cat.description}</p>
                    <span style={{ fontSize: "0.78rem", color: "#1d8ced", fontWeight: 600 }}>{tools.length} tools →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── All Tools Grid ───────────────────── */}
      <section style={{ padding: "4rem 0" }}>
        <div className="container-site">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="badge badge-green" style={{ marginBottom: "0.5rem" }}>Complete List</span>
            <h2 className="section-title">All 15 Testing Tools</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
            {TOOLS.map((tool, i) => (
              <div key={tool.id} style={{ position: "relative" }} className={`animate-fade-up stagger-${(i % 8) + 1}`}>
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us ────────────────────── */}
      <section style={{ padding: "4rem 0", background: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="badge badge-orange" style={{ marginBottom: "0.5rem" }}>Why Us</span>
            <h2 className="section-title">Why Choose Online PC Test?</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {[
              { icon: "🔒", title: "Privacy First", desc: "All tests run locally in your browser. Zero data collection. No servers involved." },
              { icon: "⚡", title: "Instant Results", desc: "No loading screens, no popups. Get results in seconds." },
              { icon: "📱", title: "Mobile Friendly", desc: "Fully responsive design works on phones, tablets, and desktops." },
              { icon: "🆓", title: "100% Free", desc: "Every tool is free forever. No premium tiers, no paywalls." },
              { icon: "🌐", title: "No Install", desc: "Everything runs in your browser. No apps, plugins, or extensions." },
              { icon: "♿", title: "Accessible", desc: "Built with accessibility in mind. Keyboard navigation and screen reader friendly." },
            ].map((item, i) => (
              <div key={item.title} className={`card animate-fade-up stagger-${i + 1}`} style={{ padding: "1.5rem" }}>
                <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{item.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────── */}
      <section style={{ padding: "4rem 0" }}>
        <div className="container-site" style={{ maxWidth: "800px" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="badge badge-blue" style={{ marginBottom: "0.5rem" }}>FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {FAQ.map((item, i) => (
              <details key={i} className="card animate-fade-up" style={{ padding: "1.25rem 1.5rem" }}>
                <summary style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", cursor: "pointer", fontSize: "0.975rem", userSelect: "none" }}>
                  {item.q}
                </summary>
                <p style={{ color: "var(--text-muted)", marginTop: "0.75rem", lineHeight: 1.65, fontSize: "0.9rem" }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Blog Preview ─────────────────────── */}
      <section style={{ padding: "4rem 0", background: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
            <div>
              <span className="badge badge-purple" style={{ marginBottom: "0.5rem" }}>Resources</span>
              <h2 className="section-title">From the Blog</h2>
            </div>
            <Link href="/blog" style={{ color: "#1d8ced", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem" }}>
              All posts →
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {BLOG_POSTS.map((post, i) => (
              <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
                <div className={`card animate-fade-up stagger-${i + 1}`} style={{ padding: "1.5rem", height: "100%" }}>
                  <span className="badge badge-blue" style={{ marginBottom: "0.75rem" }}>{post.category}</span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem", fontSize: "1rem", lineHeight: 1.4 }}>{post.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", lineHeight: 1.6, marginBottom: "1rem" }}>{post.excerpt}</p>
                  <div style={{ display: "flex", gap: "0.75rem", color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ───────────────────────── */}
      <section style={{ padding: "4rem 0" }}>
        <div className="container-site">
          <div style={{ background: "linear-gradient(135deg, #1d8ced15, #8b5cf615)", border: "1px solid #1d8ced30", borderRadius: "1.5rem", padding: "3rem 2rem", textAlign: "center" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem,4vw,2.25rem)", fontWeight: 800, color: "var(--text)", marginBottom: "0.875rem" }}>
              Ready to test your PC?
            </h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "1.75rem", fontSize: "1.05rem" }}>
              All 15 tools are free, instant, and run entirely in your browser.
            </p>
            <Link href="/categories" className="btn-primary" style={{ fontSize: "1.05rem", padding: "0.875rem 2.25rem" }}>
              Start Testing Now →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
