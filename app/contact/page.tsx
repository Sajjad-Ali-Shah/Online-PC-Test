import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Online PC Test",
  description: "Get in touch with the Online PC Test team. Report bugs, suggest new tools, or ask questions.",
};

export default function ContactPage() {
  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="container-site" style={{ maxWidth: "640px" }}>
        <span className="badge badge-blue" style={{ marginBottom: "0.75rem" }}>Contact</span>
        <h1 className="section-title" style={{ marginBottom: "0.75rem" }}>Get in Touch</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem", lineHeight: 1.7 }}>
          Have a question, bug report, or tool suggestion? We read every message and typically respond within 48 hours.
        </p>

        <div className="card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
          <ContactForm />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.875rem" }}>
          {[
            { icon: "🐛", title: "Bug Reports", desc: "Found something broken? Tell us what happened." },
            { icon: "💡", title: "Suggestions", desc: "Have a tool idea? We're always looking to expand." },
            { icon: "📧", title: "Business", desc: "Partnership or advertising inquiries welcome." },
          ].map(item => (
            <div key={item.title} style={{ padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
              <div style={{ fontSize: "1.25rem", marginBottom: "0.375rem" }}>{item.icon}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.85rem", color: "var(--text)", marginBottom: "0.25rem" }}>{item.title}</div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
