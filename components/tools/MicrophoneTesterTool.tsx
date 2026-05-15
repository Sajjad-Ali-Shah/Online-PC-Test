"use client";
import { useState, useRef, useEffect } from "react";

export function MicrophoneTesterTool() {
  const [status, setStatus] = useState<"idle" | "requesting" | "active" | "error">("idle");
  const [volume, setVolume] = useState(0);
  const [bars, setBars] = useState<number[]>(Array(64).fill(0));
  const [errorMsg, setErrorMsg] = useState("");
  const streamRef = useRef<MediaStream | null>(null);
  const animRef = useRef<number>(0);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const startTest = async () => {
    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      src.connect(analyser);
      analyserRef.current = analyser;
      setStatus("active");

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        setVolume(Math.round((avg / 255) * 100));
        setBars(Array.from(data).map(v => (v / 255) * 100));
        animRef.current = requestAnimationFrame(tick);
      };
      animRef.current = requestAnimationFrame(tick);
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Microphone access denied");
    }
  };

  const stopTest = () => {
    cancelAnimationFrame(animRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    setStatus("idle");
    setVolume(0);
    setBars(Array(64).fill(0));
  };

  useEffect(() => () => { cancelAnimationFrame(animRef.current); streamRef.current?.getTracks().forEach(t => t.stop()); }, []);

  const volColor = volume > 70 ? "#ef4444" : volume > 40 ? "#f97316" : "#10b981";

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        {/* Volume meter */}
        <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem" }}>
          <svg width="160" height="160" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="80" cy="80" r="64" fill="none" stroke="var(--border)" strokeWidth="10" />
            <circle cx="80" cy="80" r="64" fill="none" stroke={volColor} strokeWidth="10"
              strokeDasharray={`${(volume / 100) * 402} 402`}
              style={{ transition: "stroke-dasharray 0.1s ease, stroke 0.3s ease" }} />
          </svg>
          <div style={{ position: "absolute", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "2rem", fontWeight: 800, color: volColor, transition: "color 0.3s" }}>{volume}%</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Volume</div>
          </div>
        </div>

        {/* Controls */}
        {status === "idle" && (
          <button onClick={startTest} className="btn-primary" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
            🎙️ Start Microphone Test
          </button>
        )}
        {status === "requesting" && (
          <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Requesting microphone permission…</div>
        )}
        {status === "active" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "1rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "inline-block", animation: "pulse-ring 1.5s ease-out infinite" }} />
              <span style={{ color: "#10b981", fontWeight: 600, fontSize: "0.9rem" }}>Microphone Active</span>
            </div>
            <button onClick={stopTest} className="btn-secondary" style={{ fontSize: "0.9rem" }}>Stop Test</button>
          </div>
        )}
        {status === "error" && (
          <div>
            <div style={{ color: "#ef4444", marginBottom: "0.75rem", fontSize: "0.9rem" }}>⚠️ {errorMsg}</div>
            <button onClick={() => setStatus("idle")} className="btn-secondary">Try Again</button>
          </div>
        )}
      </div>

      {/* Frequency bars */}
      <div style={{ height: "120px", display: "flex", alignItems: "flex-end", gap: "2px", padding: "0 0.5rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
        {bars.map((h, i) => (
          <div key={i} style={{ flex: 1, height: `${Math.max(4, h)}%`, background: `hsl(${210 - i * 1.5}, 80%, ${50 + h * 0.2}%)`, borderRadius: "2px 2px 0 0", transition: "height 0.08s ease" }} />
        ))}
      </div>
      <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>Frequency Spectrum</p>
    </div>
  );
}
