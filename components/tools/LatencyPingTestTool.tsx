"use client";
import { useState, useRef } from "react";

interface PingResult { label: string; url: string; ping: number | null; status: "idle" | "testing" | "done" | "error"; }

const ENDPOINTS = [
  { label: "Cloudflare", url: "https://www.cloudflare.com/cdn-cgi/trace" },
  { label: "Google DNS", url: "https://dns.google/" },
  { label: "Amazon AWS", url: "https://aws.amazon.com/favicon.ico" },
  { label: "Microsoft", url: "https://www.microsoft.com/favicon.ico" },
];

export function LatencyPingTestTool() {
  const [results, setResults] = useState<PingResult[]>(ENDPOINTS.map(e => ({ ...e, ping: null, status: "idle" })));
  const [running, setRunning] = useState(false);
  const [reactionPhase, setReactionPhase] = useState<"idle" | "waiting" | "ready" | "clicked" | "result">("idle");
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [reactionHistory, setReactionHistory] = useState<number[]>([]);
  const readyTimeRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runPingTest = async () => {
    setRunning(true);
    setResults(ENDPOINTS.map(e => ({ ...e, ping: null, status: "testing" })));

    for (let i = 0; i < ENDPOINTS.length; i++) {
      const ep = ENDPOINTS[i];
      const pings: number[] = [];
      let failed = false;

      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          const t0 = performance.now();
          await fetch(ep.url, { cache: "no-store", mode: "no-cors" });
          pings.push(performance.now() - t0);
          await new Promise(r => setTimeout(r, 100));
        } catch { failed = true; break; }
      }

      setResults(prev => prev.map((r, idx) => idx === i ? {
        ...r,
        ping: failed ? null : Math.round(Math.min(...pings)),
        status: failed ? "error" : "done"
      } : r));
    }
    setRunning(false);
  };

  // Reaction time test
  const startReaction = () => {
    setReactionPhase("waiting");
    setReactionTime(null);
    const delay = 1500 + Math.random() * 3000;
    timerRef.current = setTimeout(() => {
      setReactionPhase("ready");
      readyTimeRef.current = performance.now();
    }, delay);
  };

  const handleReactionClick = () => {
    if (reactionPhase === "waiting") {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
      setReactionPhase("idle");
      setReactionTime(null);
      return;
    }
    if (reactionPhase === "ready") {
      const ms = Math.round(performance.now() - readyTimeRef.current);
      setReactionTime(ms);
      setReactionHistory(prev => [...prev.slice(-9), ms]);
      setReactionPhase("result");
    }
  };

  const pingColor = (p: number | null) => !p ? "var(--text-muted)" : p < 20 ? "#10b981" : p < 60 ? "#1d8ced" : p < 120 ? "#f97316" : "#ef4444";
  const pingLabel = (p: number | null) => !p ? "—" : p < 20 ? "Excellent" : p < 60 ? "Good" : p < 120 ? "Fair" : "Poor";
  const rtColor = (ms: number) => ms < 200 ? "#10b981" : ms < 300 ? "#1d8ced" : ms < 400 ? "#f97316" : "#ef4444";

  return (
    <div>
      {/* Network Ping Tests */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)" }}>
            📡 Network Latency
          </h3>
          <button onClick={runPingTest} disabled={running} className="btn-primary" style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem", opacity: running ? 0.7 : 1 }}>
            {running ? "Testing…" : "Run Ping Tests"}
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {results.map(r => (
            <div key={r.label} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.875rem 1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0, background: r.status === "done" ? pingColor(r.ping) : r.status === "testing" ? "#f97316" : r.status === "error" ? "#ef4444" : "var(--border)", animation: r.status === "testing" ? "pulse-ring 1s infinite" : undefined }} />
              <div style={{ flex: 1, fontWeight: 600, fontSize: "0.875rem", color: "var(--text)" }}>{r.label}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{r.url.replace("https://", "").split("/")[0]}</div>
              {r.status === "done" && r.ping && (
                <>
                  <div style={{ width: "120px", height: "6px", background: "var(--border)", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.min(100, (r.ping / 200) * 100)}%`, background: pingColor(r.ping), borderRadius: "3px" }} />
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "0.9rem", color: pingColor(r.ping), minWidth: "60px", textAlign: "right" }}>
                    {r.ping} ms
                  </div>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", minWidth: "55px" }}>{pingLabel(r.ping)}</span>
                </>
              )}
              {r.status === "testing" && <span style={{ fontSize: "0.78rem", color: "#f97316" }}>Testing…</span>}
              {r.status === "error" && <span style={{ fontSize: "0.78rem", color: "#ef4444" }}>Failed</span>}
              {r.status === "idle" && <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Waiting</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Reaction Time Test */}
      <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: "0.5rem" }}>
          ⚡ Reaction Time Test
        </h3>
        <p style={{ fontSize: "0.83rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
          Click when the box turns green. Tests your visual reaction time.
        </p>

        <div
          onClick={reactionPhase === "idle" || reactionPhase === "result" ? startReaction : handleReactionClick}
          style={{
            height: "160px", borderRadius: "0.875rem", display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "background 0.1s",
            background: reactionPhase === "ready" ? "#10b981" : reactionPhase === "waiting" ? "#f97316" : "var(--bg-secondary)",
            border: `2px solid ${reactionPhase === "ready" ? "#10b981" : reactionPhase === "waiting" ? "#f97316" : "var(--border)"}`,
          }}>
          <div style={{ textAlign: "center", color: reactionPhase === "ready" || reactionPhase === "waiting" ? "white" : "var(--text-muted)" }}>
            {reactionPhase === "idle" && <><div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>👆</div><div style={{ fontWeight: 600 }}>Click to Start</div></>}
            {reactionPhase === "waiting" && <><div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>⏳</div><div style={{ fontWeight: 700 }}>Wait for green…</div><div style={{ fontSize: "0.8rem", marginTop: "0.25rem", opacity: 0.8 }}>Click too early = restart</div></>}
            {reactionPhase === "ready" && <><div style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>🟢</div><div style={{ fontWeight: 800, fontSize: "1.25rem" }}>CLICK NOW!</div></>}
            {reactionPhase === "result" && reactionTime && (
              <>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "3rem", fontWeight: 800, color: rtColor(reactionTime) }}>{reactionTime}<span style={{ fontSize: "1.25rem" }}>ms</span></div>
                <div style={{ fontSize: "0.82rem", marginTop: "0.25rem" }}>{reactionTime < 200 ? "⚡ Lightning Fast!" : reactionTime < 300 ? "✅ Great!" : reactionTime < 400 ? "👍 Average" : "🐌 Slow"}</div>
                <div style={{ fontSize: "0.75rem", marginTop: "0.5rem", opacity: 0.7 }}>Click to test again</div>
              </>
            )}
          </div>
        </div>

        {reactionHistory.length > 1 && (
          <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {reactionHistory.map((ms, i) => (
              <div key={i} style={{ padding: "0.25rem 0.625rem", background: rtColor(ms) + "20", border: `1px solid ${rtColor(ms)}40`, borderRadius: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: rtColor(ms) }}>
                {ms}ms
              </div>
            ))}
            <div style={{ padding: "0.25rem 0.625rem", background: "var(--bg-secondary)", borderRadius: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Avg: {Math.round(reactionHistory.reduce((a, b) => a + b, 0) / reactionHistory.length)}ms
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
