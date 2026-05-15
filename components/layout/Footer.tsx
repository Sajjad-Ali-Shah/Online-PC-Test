import Link from "next/link";
import { TOOLS, CATEGORIES } from "@/lib/data";

const LinkItem = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link href={href} style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "0.85rem", display: "block", padding: "0.1rem 0" }}>
      {children}
    </Link>
  </li>
);

export function Footer() {
  return (
    <footer style={{ background: "var(--card)", borderTop: "1px solid var(--border)", marginTop: "5rem" }}>
      <style>{`
        footer a:hover { color: #1d8ced !important; }
      `}</style>
      <div className="container-site" style={{ paddingTop: "3rem", paddingBottom: "1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem", marginBottom: "2.5rem" }}>
          <div>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, fontFamily: "var(--font-display)", background: "linear-gradient(135deg, #1d8ced, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "0.75rem" }}>
              Online PC Test
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "1rem" }}>
              Free online tools to test your PC hardware and browser features. No downloads, no signups.
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <span className="badge badge-blue">Free</span>
              <span className="badge badge-green">No Install</span>
            </div>
          </div>

          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem", fontSize: "0.9rem" }}>Popular Tools</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {TOOLS.filter(t => t.popular).map(tool => (
                <LinkItem key={tool.id} href={`/tools/${tool.slug}`}>{tool.name}</LinkItem>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem", fontSize: "0.9rem" }}>Categories</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {CATEGORIES.map(cat => (
                <LinkItem key={cat.id} href={`/categories#${cat.id}`}>{cat.icon} {cat.name}</LinkItem>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem", fontSize: "0.9rem" }}>Company</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                { href: "/about", label: "About Us" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-conditions", label: "Terms & Conditions" },
              ].map(l => <LinkItem key={l.href} href={l.href}>{l.label}</LinkItem>)}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>© {new Date().getFullYear()} Online PC Test. All rights reserved.</p>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Made with ❤️ for testing enthusiasts worldwide</p>
        </div>
      </div>
    </footer>
  );
}
