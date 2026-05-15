import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy — Online PC Test", description: "Read our privacy policy to understand how Online PC Test handles your data." };
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: "2rem" }}>
    <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", color: "var(--text)", marginBottom: "0.75rem" }}>{title}</h2>
    <div style={{ color: "var(--text-muted)", lineHeight: 1.75, fontSize: "0.95rem" }}>{children}</div>
  </div>
);
export default function PrivacyPage() {
  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="container-site" style={{ maxWidth: "760px" }}>
        <span className="badge badge-blue" style={{ marginBottom: "0.75rem" }}>Legal</span>
        <h1 className="section-title" style={{ marginBottom: "0.5rem" }}>Privacy Policy</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem", fontSize: "0.88rem" }}>Last updated: January 1, 2025</p>
        <Section title="1. Overview">
          <p>Online PC Test ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you use our website at onlinepctest.com.</p>
        </Section>
        <Section title="2. Information We Collect">
          <p style={{ marginBottom: "0.75rem" }}><strong style={{ color: "var(--text)" }}>No personal data from tools:</strong> All hardware testing tools (keyboard, mouse, microphone, webcam, etc.) run entirely in your browser. No test data, audio, video, or input data is transmitted to our servers.</p>
          <p><strong style={{ color: "var(--text)" }}>Analytics:</strong> We may use privacy-respecting analytics to understand aggregate usage patterns (page views, tool usage frequency). This data is anonymized and not linked to individuals.</p>
        </Section>
        <Section title="3. Cookies">
          <p>We use minimal cookies — only a single cookie to store your dark/light mode preference locally. We do not use tracking cookies or third-party advertising cookies without disclosure.</p>
        </Section>
        <Section title="4. Third-Party Advertising">
          <p>We display advertisements through Google AdSense. Google may use cookies and web beacons to serve ads based on your browsing history. You can opt out via Google's Ad Settings. For EU users, we display a consent banner in compliance with GDPR.</p>
        </Section>
        <Section title="5. Browser Permissions">
          <p>Some tools (microphone tester, webcam tester) request browser permissions. These permissions are granted by you voluntarily and only used for the duration of the test. We do not record, store, or transmit any audio or video data.</p>
        </Section>
        <Section title="6. Data Retention">
          <p>Since we don't collect personal data from our tools, there is no personal data to retain or delete. Analytics data is retained in aggregate, anonymized form.</p>
        </Section>
        <Section title="7. Contact">
          <p>Questions about this policy? Contact us via our <a href="/contact" style={{ color: "#1d8ced" }}>contact page</a>.</p>
        </Section>
      </div>
    </div>
  );
}
