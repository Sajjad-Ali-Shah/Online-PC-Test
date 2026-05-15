"use client";
import { useEffect, useRef, useState } from "react";

export function FpsTestTool() {
  const [fps, setFps] = useState(0);
  const [minFps, setMinFps] = useState(999);
  const [maxFps, setMaxFps] = useState(0);
  const [avgFps, setAvgFps] = useState(0);
  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const frameCountRef = useRef<number>(0);
  const samplesRef = useRef<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const start = () => {
    setRunning(true);
    setHistory([]); setMinFps(999); setMaxFps(0); setAvgFps(0);
    samplesRef.current = [];
    lastTimeRef.current = performance.now();
    frameCountRef.current = 0;
  };

  const stop = () => {
    setRunning(false);
    cancelAnimationFrame(rafRef.current);
  };

  useEffect(() => {
    if (!running) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    let ballX = 100, ballY = 100, ballVX = 3, ballVY = 2;

    const frame = (time: number) => {
      const delta = time - lastTimeRef.current;
      frameCountRef.current++;

      if (delta >= 200) {
        const currentFps = Math.round((frameCountRef.current * 1000) / delta);
        frameCountRef.current = 0;
        lastTimeRef.current = time;
        samplesRef.current.push(currentFps);
        setFps(currentFps);
        setMinFps(prev => Math.min(prev, currentFps));
        setMaxFps(prev => Math.max(prev, currentFps));
        const avg = Math.round(samplesRef.current.reduce((a, b) => a + b, 0) / samplesRef.current.length);
        setAvgFps(avg);
        setHistory(samplesRef.current.slice(-60));
      }

      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ballX += ballVX; ballY += ballVY;
        if (ballX < 20 || ballX > canvas.width - 20) ballVX *= -1;
        if (ballY < 20 || ballY > canvas.height - 20) ballVY *= -1;
        // Gradient background
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, "rgba(29,140,237,0.05)");
        grad.addColorStop(1, "rgba(139,92,246,0.05)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Moving ball
        const ballGrad = ctx.createRadialGradient(ballX, ballY, 0, ballX, ballY, 20);
        ballGrad.addColorStop(0, "#1d8ced");
        ballGrad.addColorStop(1, "#8b5cf6");
        ctx.fillStyle = ballGrad;
        ctx.beginPath(); ctx.arc(ballX, ballY, 20, 0, Math.PI * 2); ctx.fill();
      }

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running]);

  const fpsColor = fps >= 60 ? "#10b981" : fps >= 30 ? "#f97316" : "#ef4444";
  const maxHistory = 80;

  return (
    <div>
      <canvas ref={canvasRef} width={600} height={180}
        style={{ width: "100%", height: "180px", borderRadius: "0.75rem", border: "1px solid var(--border)", background: "var(--bg-secondary)", marginBottom: "1.25rem", display: "block" }} />

      {/* FPS display */}
      <div style={{ textAlign: "center", marginBottom: "1.25rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(3rem,10vw,5rem)", fontWeight: 800, color: running ? fpsColor : "var(--text-muted)", lineHeight: 1, transition: "color 0.3s" }}>
          {running ? fps : "—"}
        </div>
        <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Frames per Second</div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.875rem", marginBottom: "1.25rem" }}>
        {[
          { label: "Min FPS", value: minFps < 999 ? minFps : "—", color: "#ef4444" },
          { label: "Avg FPS", value: avgFps || "—", color: "#1d8ced" },
          { label: "Max FPS", value: maxFps || "—", color: "#10b981" },
        ].map(s => (
          <div key={s.label} style={{ padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: "1.5rem", color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* History chart */}
      {history.length > 0 && (
        <div style={{ height: "60px", display: "flex", alignItems: "flex-end", gap: "2px", marginBottom: "1rem", padding: "0.5rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
          {history.map((f, i) => (
            <div key={i} style={{ flex: 1, height: `${Math.min(100, (f / maxHistory) * 100)}%`, background: f >= 60 ? "#10b981" : f >= 30 ? "#f97316" : "#ef4444", borderRadius: "1px", opacity: 0.8 }} />
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
        <button onClick={running ? stop : start} className={running ? "btn-secondary" : "btn-primary"} style={{ fontSize: "1rem", padding: "0.625rem 2rem" }}>
          {running ? "⏹️ Stop" : "▶️ Start FPS Test"}
        </button>
      </div>
    </div>
  );
}
