import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms & Conditions — Online PC Test", description: "Read the terms and conditions for using Online PC Test." };
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: "2rem" }}>
    <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", color: "var(--text)", marginBottom: "0.75rem" }}>{title}</h2>
    <div style={{ color: "var(--text-muted)", lineHeight: 1.75, fontSize: "0.95rem" }}>{children}</div>
  </div>
);
export default function TermsPage() {
  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="container-site" style={{ maxWidth: "760px" }}>
        <span className="badge badge-blue" style={{ marginBottom: "0.75rem" }}>Legal</span>
        <h1 className="section-title" style={{ marginBottom: "0.5rem" }}>Terms & Conditions</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem", fontSize: "0.88rem" }}>Last updated: January 1, 2025</p>
        <Section title="1. Acceptance of Terms">
          <p>By accessing or using Online PC Test ("Service"), you agree to be bound by these Terms and Conditions. If you disagree with any part of the terms, you may not access the Service.</p>
        </Section>
        <Section title="2. Use of Service">
          <p>Online PC Test provides free browser-based hardware testing tools for personal use. You agree to use the Service only for lawful purposes and in accordance with these Terms. You must not use the Service in any way that breaches applicable laws or regulations.</p>
        </Section>
        <Section title="3. Disclaimer of Warranties">
          <p>The Service is provided "as is" without any warranty of any kind, express or implied. We do not warrant that the Service will be error-free, uninterrupted, or produce accurate results in all configurations. Test results are indicative only and should not be relied upon for critical decision-making without additional verification.</p>
        </Section>
        <Section title="4. Limitation of Liability">
          <p>In no event shall Online PC Test, its operators, or affiliates be liable for any indirect, incidental, special, or consequential damages arising from your use of — or inability to use — the Service or any content provided therein.</p>
        </Section>
        <Section title="5. Intellectual Property">
          <p>All content, code, design, and branding on this website is the property of Online PC Test and may not be reproduced without permission. The testing tools themselves use publicly documented browser APIs.</p>
        </Section>
        <Section title="6. Changes to Terms">
          <p>We reserve the right to modify these terms at any time. Changes take effect upon posting to the website. Continued use of the Service constitutes acceptance of revised terms.</p>
        </Section>
        <Section title="7. Contact">
          <p>Questions about these terms? Contact us via our <a href="/contact" style={{ color: "#1d8ced" }}>contact page</a>.</p>
        </Section>
      </div>
    </div>
  );
}
