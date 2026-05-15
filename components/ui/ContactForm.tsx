"use client";
import { useState } from "react";

const inputStyle = {
  width: "100%",
  padding: "0.625rem 0.875rem",
  background: "var(--bg-secondary)",
  border: "1px solid var(--border)",
  borderRadius: "0.625rem",
  color: "var(--text)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "var(--font-body)",
  boxSizing: "border-box" as const,
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fieldStyle = (name: string) => ({
    ...inputStyle,
    borderColor: focused === name ? "#1d8ced" : "var(--border)",
  });

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "0.875rem" }}>✅</div>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>
          Message Sent!
        </h3>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Thanks for reaching out. We&apos;ll get back to you within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
        {[
          { name: "first", label: "First Name", placeholder: "John" },
          { name: "last", label: "Last Name", placeholder: "Doe" },
        ].map(f => (
          <div key={f.name}>
            <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "var(--text)", marginBottom: "0.4rem" }}>
              {f.label}
            </label>
            <input
              type="text"
              placeholder={f.placeholder}
              required
              style={fieldStyle(f.name)}
              onFocus={() => setFocused(f.name)}
              onBlur={() => setFocused(null)}
            />
          </div>
        ))}
      </div>

      {[
        { name: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
        { name: "subject", label: "Subject", type: "text", placeholder: "Bug report / Tool suggestion / Other" },
      ].map(f => (
        <div key={f.name} style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "var(--text)", marginBottom: "0.4rem" }}>
            {f.label}
          </label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            required
            style={fieldStyle(f.name)}
            onFocus={() => setFocused(f.name)}
            onBlur={() => setFocused(null)}
          />
        </div>
      ))}

      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ display: "block", fontWeight: 600, fontSize: "0.85rem", color: "var(--text)", marginBottom: "0.4rem" }}>
          Message
        </label>
        <textarea
          rows={5}
          placeholder="Describe your issue or suggestion in detail…"
          required
          style={{ ...fieldStyle("message"), resize: "vertical" }}
          onFocus={() => setFocused("message")}
          onBlur={() => setFocused(null)}
        />
      </div>

      <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.75rem" }}>
        Send Message →
      </button>
    </form>
  );
}
