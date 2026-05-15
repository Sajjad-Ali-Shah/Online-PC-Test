"use client";
import { useState, useEffect } from "react";

const COLORS = [
  { name: "Black", value: "#000000", text: "white" },
  { name: "White", value: "#FFFFFF", text: "#333" },
  { name: "Red", value: "#FF0000", text: "white" },
  { name: "Green", value: "#00FF00", text: "#333" },
  { name: "Blue", value: "#0000FF", text: "white" },
  { name: "Cyan", value: "#00FFFF", text: "#333" },
  { name: "Magenta", value: "#FF00FF", text: "white" },
  { name: "Yellow", value: "#FFFF00", text: "#333" },
];

export function DeadPixelTestTool() {
  const [fullscreen, setFullscreen] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);

  // Handle keyboard navigation in fullscreen
  useEffect(() => {
    if (!fullscreen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") setColorIndex(i => (i + 1) % COLORS.length);
      if (e.key === "ArrowLeft") setColorIndex(i => (i - 1 + COLORS.length) % COLORS.length);
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [fullscreen]);

  const current = COLORS[colorIndex];

  return (
    <div>
      {/* Fullscreen overlay */}
      {fullscreen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 9999, background: current.value, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={() => setColorIndex(i => (i + 1) % COLORS.length)}>
          <div style={{ textAlign: "center", opacity: 0.5 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: current.text, marginBottom: "0.5rem" }}>
              {current.name}
            </div>
            <div style={{ fontSize: "0.82rem", color: current.text }}>Click or press → to change color · ESC to exit</div>
            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "0.875rem" }}>
              {COLORS.map((c, i) => (
                <div key={c.name} onClick={e => { e.stopPropagation(); setColorIndex(i); }}
                  style={{ width: 14, height: 14, borderRadius: "50%", background: c.value, border: `2px solid ${i === colorIndex ? current.text : "transparent"}`, cursor: "pointer" }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div style={{ padding: "1.25rem", background: "rgba(29,140,237,0.08)", border: "1px solid rgba(29,140,237,0.2)", borderRadius: "0.875rem", marginBottom: "1.5rem" }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem", fontSize: "0.95rem" }}>
          How to Test for Dead Pixels
        </h3>
        <ol style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: 1.7, paddingLeft: "1.25rem" }}>
          <li>Click <strong style={{ color: "var(--text)" }}>Launch Full-Screen Test</strong> below</li>
          <li>Scan the entire screen for any dots that don't match the background color</li>
          <li>Click anywhere or press → to switch between colors</li>
          <li>Test all 8 colors — dead pixels appear as black dots; stuck pixels appear colored</li>
          <li>Press ESC or use the button to exit</li>
        </ol>
      </div>

      {/* Color preview grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.625rem", marginBottom: "1.5rem" }}>
        {COLORS.map((color, i) => (
          <button key={color.name} onClick={() => setColorIndex(i)}
            style={{ aspectRatio: "16/9", borderRadius: "0.5rem", background: color.value, border: `2px solid ${i === colorIndex ? "#1d8ced" : "var(--border)"}`, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", transform: i === colorIndex ? "scale(1.04)" : "scale(1)" }}>
            <span style={{ fontSize: "0.72rem", fontWeight: 700, color: color.text, opacity: 0.7 }}>{color.name}</span>
          </button>
        ))}
      </div>

      {/* CTA */}
      <div style={{ textAlign: "center" }}>
        <button onClick={() => setFullscreen(true)} className="btn-primary" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
          🔍 Launch Full-Screen Test
        </button>
        <p style={{ marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          Works best in a dark room. Cycle through all 8 colors.
        </p>
      </div>

      {/* What to look for */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.875rem", marginTop: "1.75rem" }}>
        {[
          { type: "Dead Pixel", color: "#000", desc: "Always black — the pixel never lights up. Usually permanent.", badge: "badge-orange" },
          { type: "Stuck Pixel", color: "#ff0000", desc: "Stuck on one color (red, green, or blue). Sometimes fixable.", badge: "badge-purple" },
          { type: "Hot Pixel", color: "#ffffff", desc: "Always white/bright. Most visible on dark backgrounds.", badge: "badge-blue" },
        ].map(item => (
          <div key={item.type} style={{ padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <div style={{ width: 14, height: 14, borderRadius: "3px", background: item.color, border: "1px solid var(--border)", flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.85rem", color: "var(--text)" }}>{item.type}</span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.6 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
