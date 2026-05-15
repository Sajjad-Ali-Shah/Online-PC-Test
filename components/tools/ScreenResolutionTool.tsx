"use client";
import { useEffect, useState } from "react";

export function ScreenResolutionTool() {
  const [info, setInfo] = useState<{
    screenW: number; screenH: number; innerW: number; innerH: number;
    dpr: number; colorDepth: number; orientation: string;
    availW: number; availH: number;
  } | null>(null);

  const update = () => {
    setInfo({
      screenW: screen.width, screenH: screen.height,
      innerW: window.innerWidth, innerH: window.innerHeight,
      dpr: window.devicePixelRatio,
      colorDepth: screen.colorDepth,
      orientation: screen.orientation?.type ?? "unknown",
      availW: screen.availWidth, availH: screen.availHeight,
    });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const copyInfo = () => {
    if (!info) return;
    const text = `Screen: ${info.screenW}×${info.screenH} | Viewport: ${info.innerW}×${info.innerH} | DPR: ${info.dpr} | Color Depth: ${info.colorDepth}bit`;
    navigator.clipboard.writeText(text);
  };

  if (!info) return <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Loading…</div>;

  const items = [
    { label: "Screen Resolution", value: `${info.screenW} × ${info.screenH}`, sub: "Physical screen pixels", highlight: true },
    { label: "Browser Viewport", value: `${info.innerW} × ${info.innerH}`, sub: "Available window area", highlight: true },
    { label: "Device Pixel Ratio", value: `${info.dpr}x`, sub: info.dpr >= 2 ? "Retina / HiDPI display" : "Standard display" },
    { label: "Physical Pixels", value: `${info.screenW * info.dpr} × ${info.screenH * info.dpr}`, sub: "Actual hardware pixels" },
    { label: "Color Depth", value: `${info.colorDepth}-bit`, sub: `${Math.pow(2, info.colorDepth).toLocaleString()} colors` },
    { label: "Available Screen", value: `${info.availW} × ${info.availH}`, sub: "Excluding taskbar" },
    { label: "Orientation", value: info.orientation.replace(/-/g, " "), sub: "Current screen orientation" },
  ];

  return (
    <div>
      {/* Hero display */}
      <div style={{ textAlign: "center", padding: "2rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", marginBottom: "1.25rem" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 800, color: "#1d8ced", lineHeight: 1.1 }}>
          {info.innerW} <span style={{ color: "var(--text-muted)" }}>×</span> {info.innerH}
        </div>
        <div style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "0.375rem" }}>Current Viewport Size</div>
        <div style={{ marginTop: "0.875rem" }}>
          <span className="badge badge-blue">{info.dpr >= 2 ? "Retina Display" : "Standard Display"}</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.75rem", marginBottom: "1rem" }}>
        {items.map(item => (
          <div key={item.label} style={{ padding: "1rem", background: item.highlight ? "rgba(29,140,237,0.06)" : "var(--bg-secondary)", borderRadius: "0.75rem", border: `1px solid ${item.highlight ? "rgba(29,140,237,0.2)" : "var(--border)"}` }}>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "1rem", color: item.highlight ? "#1d8ced" : "var(--text)", marginBottom: "0.25rem" }}>{item.value}</div>
            <div style={{ fontWeight: 700, fontSize: "0.78rem", color: "var(--text)", marginBottom: "0.2rem" }}>{item.label}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{item.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <button onClick={copyInfo} className="btn-primary" style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem" }}>
          📋 Copy Results
        </button>
        <button onClick={update} className="btn-secondary" style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem" }}>
          🔄 Refresh
        </button>
      </div>
    </div>
  );
}
