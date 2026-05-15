"use client";
import { useEffect, useRef, useState } from "react";

export function MonitorRefreshRateTool() {
  const [hz, setHz] = useState<number | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [samples, setSamples] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);
  const timesRef = useRef<number[]>([]);
  const startTimeRef = useRef<number>(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posRef = useRef(0);

  const MEASURE_DURATION = 2000; // 2 seconds

  const startMeasure = () => {
    setMeasuring(true);
    setHz(null);
    setSamples([]);
    setProgress(0);
    timesRef.current = [];
    startTimeRef.current = performance.now();

    const frame = (time: number) => {
      const elapsed = time - startTimeRef.current;
      setProgress(Math.min(100, (elapsed / MEASURE_DURATION) * 100));

      if (timesRef.current.length > 0) {
        const delta = time - timesRef.current[timesRef.current.length - 1];
        if (delta > 0) setSamples(prev => [...prev.slice(-80), Math.round(1000 / delta)]);
      }
      timesRef.current.push(time);

      // Animate bouncing ball on canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d")!;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        posRef.current = (posRef.current + 3) % canvas.width;
        // Trail
        for (let i = 0; i < 20; i++) {
          const x = (posRef.current - i * 3 + canvas.width) % canvas.width;
          ctx.beginPath();
          ctx.arc(x, canvas.height / 2, 12 - i * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(29,140,237,${1 - i / 20})`;
          ctx.fill();
        }
        // Labels
        ctx.fillStyle = "rgba(100,116,139,0.6)";
        ctx.font = "12px var(--font-mono, monospace)";
        ctx.textAlign = "center";
        ctx.fillText("If motion is blurry, refresh rate may be low", canvas.width / 2, canvas.height - 10);
      }

      if (elapsed < MEASURE_DURATION) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        // Calculate result
        const times = timesRef.current;
        const deltas = times.slice(1).map((t, i) => t - times[i]);
        const avgDelta = deltas.reduce((a, b) => a + b, 0) / deltas.length;
        const detectedHz = Math.round(1000 / avgDelta);
        // Round to nearest common refresh rate
        const common = [24, 30, 48, 60, 75, 90, 100, 120, 144, 165, 180, 240, 360];
        const nearest = common.reduce((a, b) => Math.abs(b - detectedHz) < Math.abs(a - detectedHz) ? b : a);
        setHz(Math.abs(nearest - detectedHz) <= 10 ? nearest : detectedHz);
        setMeasuring(false);
        setProgress(100);
      }
    };

    rafRef.current = requestAnimationFrame(frame);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const hzColor = !hz ? "var(--text-muted)" : hz >= 120 ? "#10b981" : hz >= 75 ? "#1d8ced" : hz >= 60 ? "#f97316" : "#ef4444";
  const hzLabel = !hz ? "—" : hz >= 240 ? "Ultra High Refresh" : hz >= 144 ? "High Refresh Rate" : hz >= 75 ? "Above Standard" : hz >= 60 ? "Standard (60Hz)" : "Below Standard";

  return (
    <div>
      {/* Animation canvas */}
      <canvas ref={canvasRef} width={800} height={80}
        style={{ width: "100%", height: "80px", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", marginBottom: "1.25rem", display: "block" }} />

      {/* Progress */}
      {measuring && (
        <div style={{ height: "6px", background: "var(--border)", borderRadius: "3px", overflow: "hidden", marginBottom: "1.25rem" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #1d8ced, #8b5cf6)", borderRadius: "3px", transition: "width 0.1s linear" }} />
        </div>
      )}

      {/* Hz display */}
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(4rem,12vw,7rem)", fontWeight: 800, color: hzColor, lineHeight: 1, transition: "color 0.5s" }}>
          {measuring ? "…" : hz ?? "?"}
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.25rem", color: "var(--text-muted)" }}>Hz</div>
        {hz && <div style={{ marginTop: "0.5rem" }}><span className="badge badge-blue">{hzLabel}</span></div>}
      </div>

      {/* Start button */}
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <button onClick={startMeasure} disabled={measuring} className="btn-primary" style={{ fontSize: "1rem", padding: "0.75rem 2.25rem", opacity: measuring ? 0.7 : 1 }}>
          {measuring ? `⏳ Measuring… ${Math.round(progress)}%` : hz ? "🔄 Measure Again" : "📺 Measure Refresh Rate"}
        </button>
      </div>

      {/* Sample sparkline */}
      {samples.length > 5 && (
        <div style={{ height: "50px", display: "flex", alignItems: "flex-end", gap: "1px", marginBottom: "1.25rem", padding: "0.5rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
          {samples.map((s, i) => {
            const normalized = Math.min(1, s / 300);
            return <div key={i} style={{ flex: 1, height: `${Math.max(10, normalized * 100)}%`, background: s > 100 ? "#10b981" : s > 55 ? "#1d8ced" : "#f97316", borderRadius: "1px", opacity: 0.7 }} />;
          })}
        </div>
      )}

      {/* Common refresh rates */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "0.625rem" }}>
        {[
          { hz: 60, label: "Standard", desc: "Office / budget" },
          { hz: 75, label: "Slightly Better", desc: "Older gaming" },
          { hz: 120, label: "Smooth", desc: "Mobile / mid-range" },
          { hz: 144, label: "Gamer", desc: "Esports standard" },
          { hz: 165, label: "High-End", desc: "Mid-range gaming" },
          { hz: 240, label: "Pro", desc: "Pro esports" },
        ].map(rate => (
          <div key={rate.hz} style={{ padding: "0.875rem 0.75rem", background: hz === rate.hz ? "rgba(29,140,237,0.12)" : "var(--bg-secondary)", borderRadius: "0.75rem", border: `1px solid ${hz === rate.hz ? "rgba(29,140,237,0.4)" : "var(--border)"}`, textAlign: "center", transition: "all 0.3s" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: "1.1rem", color: hz === rate.hz ? "#1d8ced" : "var(--text)" }}>{rate.hz}Hz</div>
            <div style={{ fontSize: "0.68rem", fontWeight: 600, color: "var(--text-muted)", marginTop: "0.15rem" }}>{rate.label}</div>
            <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>{rate.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
