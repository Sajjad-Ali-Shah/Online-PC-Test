"use client";
import { useRef, useState, useCallback, useEffect } from "react";

interface TouchPoint { id: number; x: number; y: number; color: string; }

const COLORS = ["#1d8ced", "#8b5cf6", "#10b981", "#f97316", "#ec4899", "#6366f1", "#14b8a6", "#f59e0b"];

export function TouchScreenTestTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [touchCount, setTouchCount] = useState(0);
  const [maxSimultaneous, setMaxSimultaneous] = useState(0);
  const [totalTouches, setTotalTouches] = useState(0);
  const [supported, setSupported] = useState(true);
  const [activeTouches, setActiveTouches] = useState<TouchPoint[]>([]);
  const activeRef = useRef<Map<number, { x: number; y: number; color: string }>>(new Map());

  useEffect(() => {
    setSupported(typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0));
  }, []);

  const drawTrail = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = color + "80";
    ctx.fill();
  }, []);

  const drawRipple = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fillStyle = color + "40";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    const rect = canvas.getBoundingClientRect();

    for (const touch of Array.from(e.changedTouches)) {
      const color = COLORS[touch.identifier % COLORS.length];
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      activeRef.current.set(touch.identifier, { x, y, color });
      drawRipple(ctx, x, y, color);
    }

    setTouchCount(e.touches.length);
    setMaxSimultaneous(m => Math.max(m, e.touches.length));
    setTotalTouches(t => t + e.changedTouches.length);
    setActiveTouches(Array.from(activeRef.current.entries()).map(([id, d]) => ({ id, ...d })));
  }, [drawRipple]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;
    const rect = canvas.getBoundingClientRect();

    for (const touch of Array.from(e.changedTouches)) {
      const prev = activeRef.current.get(touch.identifier);
      if (prev) {
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        // Draw line from previous position
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(x, y);
        ctx.strokeStyle = prev.color;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.stroke();
        drawTrail(ctx, x, y, prev.color);
        activeRef.current.set(touch.identifier, { ...prev, x, y });
      }
    }
    setActiveTouches(Array.from(activeRef.current.entries()).map(([id, d]) => ({ id, ...d })));
  }, [drawTrail]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    for (const touch of Array.from(e.changedTouches)) {
      activeRef.current.delete(touch.identifier);
    }
    setTouchCount(e.touches.length);
    setActiveTouches(Array.from(activeRef.current.entries()).map(([id, d]) => ({ id, ...d })));
  }, []);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
    setTotalTouches(0); setMaxSimultaneous(0);
  };

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem", marginBottom: "1.25rem" }}>
        {[
          { label: "Active Touches", value: touchCount, color: "#1d8ced" },
          { label: "Max Simultaneous", value: maxSimultaneous, color: "#8b5cf6" },
          { label: "Total Touches", value: totalTouches, color: "#10b981" },
        ].map(s => (
          <div key={s.label} style={{ padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.75rem", fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {!supported && (
        <div style={{ padding: "1rem", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "0.75rem", marginBottom: "1rem", color: "#f97316", fontSize: "0.85rem" }}>
          ⚠️ Your device may not have a touchscreen. This tool requires touch input.
        </div>
      )}

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={800}
        height={350}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{
          width: "100%", height: "280px", display: "block",
          background: "var(--bg-secondary)", borderRadius: "0.875rem",
          border: "1px solid var(--border)", touchAction: "none",
          cursor: "crosshair"
        }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
          {supported ? "👆 Touch the canvas above to test — multi-touch supported" : "Use a touchscreen device for best results"}
        </p>
        <button onClick={clearCanvas} className="btn-secondary" style={{ fontSize: "0.82rem", padding: "0.4rem 0.875rem" }}>
          Clear Canvas
        </button>
      </div>

      {/* Touch points display */}
      {activeTouches.length > 0 && (
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.875rem" }}>
          {activeTouches.map(t => (
            <div key={t.id} style={{ padding: "0.35rem 0.75rem", borderRadius: "9999px", background: t.color + "20", border: `1px solid ${t.color}`, fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: t.color }}>
              Touch {t.id} ({Math.round(t.x)}, {Math.round(t.y)})
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      <div style={{ marginTop: "1.5rem", padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Max Touch Points</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "#1d8ced" }}>{typeof navigator !== "undefined" ? (navigator.maxTouchPoints ?? 0) : 0}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Touch API</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "#10b981" }}>{typeof window !== "undefined" && "ontouchstart" in window ? "Supported" : "Not Detected"}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Pointer API</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "#8b5cf6" }}>{typeof window !== "undefined" && "PointerEvent" in window ? "Supported" : "Not Available"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
