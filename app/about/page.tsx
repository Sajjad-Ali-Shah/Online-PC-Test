import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "About Online PC Test — Free Browser Testing Tools", description: "Learn about Online PC Test — a free platform offering 15 browser-based tools to test your keyboard, mouse, audio, display, and network." };

export default function AboutPage() {
  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="container-site" style={{ maxWidth: "860px" }}>
        <span className="badge badge-blue" style={{ marginBottom: "0.75rem" }}>About Us</span>
        <h1 className="section-title" style={{ marginBottom: "1rem" }}>About Online PC Test</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: "2.5rem" }}>
          Online PC Test is a free, open, browser-based platform providing tools to test your computer hardware and browser capabilities without any downloads, signups, or fees.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem", marginBottom: "2.5rem" }}>
          {[
            { icon: "🎯", title: "Our Mission", body: "Make hardware and browser testing accessible to everyone — instantly, for free, directly in the browser. We believe useful tools shouldn't require downloads or signups." },
            { icon: "🔒", title: "Privacy First", body: "We don't collect, store, or transmit any test results or personal data. All testing runs entirely inside your browser using standard web APIs." },
            { icon: "⚡", title: "Always Free", body: "All 15 tools are completely free to use with no time limits, no premium tiers, and no paywalls. Supported by non-intrusive advertising." },
          ].map(item => (
            <div key={item.title} className="card" style={{ padding: "1.5rem" }}>
              <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{item.icon}</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: "0.5rem" }}>{item.title}</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.65 }}>{item.body}</p>
            </div>
          ))}
        </div>

        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.35rem", color: "var(--text)", marginBottom: "1rem" }}>What We Offer</h2>
        <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "1rem" }}>
          We offer 15 specialized testing tools covering input devices (keyboard, mouse, touchscreen), audio and video (microphone, webcam, speakers), display (resolution, dead pixels, refresh rate, FPS), network (speed test, latency), and system information (browser details, battery, OS info).
        </p>
        <p style={{ color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "2.5rem" }}>
          Each tool is built using standard browser APIs — the Web Audio API for microphone and speaker tests, the MediaDevices API for webcam, the Battery Status API for battery info, and more. No external libraries, no telemetry.
        </p>

        <div style={{ padding: "1.75rem", background: "linear-gradient(135deg, rgba(29,140,237,0.08), rgba(139,92,246,0.08))", border: "1px solid rgba(29,140,237,0.2)", borderRadius: "1rem", marginBottom: "2rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>Contact Us</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "1rem" }}>Have a suggestion, found a bug, or want to see a new tool added? We'd love to hear from you.</p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: "0.9rem" }}>Get in Touch →</Link>
        </div>
      </div>
    </div>
  );
}
