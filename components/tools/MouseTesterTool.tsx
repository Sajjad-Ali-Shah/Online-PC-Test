"use client";
import { useState, useRef, useCallback } from "react";

const BUTTONS = ["Left", "Middle", "Right", "X1", "X2"];

export function MouseTesterTool() {
  const [clicks, setClicks] = useState<Record<string, number>>({});
  const [lastEvent, setLastEvent] = useState<string>("");
  const [scroll, setScroll] = useState(0);
  const [trails, setTrails] = useState<{ x: number; y: number; id: number }[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);
  const trailId = useRef(0);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const btn = BUTTONS[e.button] ?? "Unknown";
    setClicks(prev => ({ ...prev, [btn]: (prev[btn] ?? 0) + 1 }));
    setLastEvent(`${btn} click`);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = ++trailId.current;
    setTrails(prev => [...prev.slice(-60), { x, y, id }]);
    setLastEvent(`Move (${Math.round(x)}, ${Math.round(y)})`);
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setScroll(prev => prev + (e.deltaY > 0 ? 1 : -1));
    setLastEvent(`Scroll ${e.deltaY > 0 ? "↓" : "↑"}`);
  }, []);

  const reset = () => { setClicks({}); setScroll(0); setTrails([]); setLastEvent(""); };

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
        {BUTTONS.map(btn => (
          <div key={btn} style={{ flex: 1, minWidth: "80px", padding: "0.875rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.4rem", fontWeight: 700, color: clicks[btn] ? "#1d8ced" : "var(--text-muted)" }}>{clicks[btn] ?? 0}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{btn}</div>
          </div>
        ))}
        <div style={{ flex: 1, minWidth: "80px", padding: "0.875rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.4rem", fontWeight: 700, color: "#8b5cf6" }}>{scroll}</div>
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Scroll</div>
        </div>
      </div>

      <p style={{ fontSize: "0.83rem", color: "var(--text-muted)", textAlign: "center", marginBottom: "0.75rem" }}>
        Move your mouse inside the area below. Click and scroll to test all buttons.
      </p>

      {/* Canvas */}
      <div ref={canvasRef} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onWheel={handleWheel}
        onContextMenu={e => e.preventDefault()}
        style={{ height: "320px", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", position: "relative", overflow: "hidden", cursor: "crosshair", userSelect: "none" }}>
        {/* Grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)", backgroundSize: "24px 24px", opacity: 0.6 }} />
        {/* Trails */}
        {trails.map((t, i) => (
          <div key={t.id} style={{ position: "absolute", left: t.x - 4, top: t.y - 4, width: 8, height: 8, borderRadius: "50%", background: "#1d8ced", opacity: i / trails.length, pointerEvents: "none", transition: "opacity 0.5s" }} />
        ))}
        {/* Center label */}
        {trails.length === 0 && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
            🖱️ Move your mouse here
          </div>
        )}
      </div>

      {/* Last event */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.875rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.83rem", color: "var(--text-muted)" }}>
          Last: <span style={{ color: "#1d8ced" }}>{lastEvent || "—"}</span>
        </div>
        <button onClick={reset} className="btn-secondary" style={{ fontSize: "0.83rem", padding: "0.4rem 0.875rem" }}>Reset</button>
      </div>
    </div>
  );
}
