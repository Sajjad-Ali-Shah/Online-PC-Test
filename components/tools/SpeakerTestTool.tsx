"use client";
import { useState, useRef } from "react";

const TESTS = [
  { id: "left", label: "Left Channel", freq: 440, pan: -1, color: "#1d8ced" },
  { id: "right", label: "Right Channel", freq: 440, pan: 1, color: "#8b5cf6" },
  { id: "both", label: "Both Channels", freq: 440, pan: 0, color: "#10b981" },
  { id: "bass", label: "Bass Test (80Hz)", freq: 80, pan: 0, color: "#f97316" },
  { id: "high", label: "High Freq (8kHz)", freq: 8000, pan: 0, color: "#ec4899" },
  { id: "sweep", label: "Frequency Sweep", freq: 0, pan: 0, color: "#6366f1" },
];

export function SpeakerTestTool() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.5);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stopSound = () => {
    try {
      oscillatorRef.current?.stop();
      oscillatorRef.current?.disconnect();
    } catch {}
    oscillatorRef.current = null;
    setPlaying(null);
  };

  const playTest = (test: typeof TESTS[0]) => {
    if (playing) stopSound();
    if (!ctxRef.current || ctxRef.current.state === "closed") {
      ctxRef.current = new AudioContext();
    }
    const ctx = ctxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();

    gain.gain.value = volume;
    panner.pan.value = test.pan;

    if (test.id === "sweep") {
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(8000, ctx.currentTime + 3);
      osc.type = "sine";
    } else {
      osc.frequency.value = test.freq;
      osc.type = test.id === "bass" ? "sine" : "sine";
    }

    osc.connect(gain);
    gain.connect(panner);
    panner.connect(ctx.destination);
    osc.start();
    oscillatorRef.current = osc;
    gainRef.current = gain;
    setPlaying(test.id);

    if (test.id === "sweep") {
      setTimeout(stopSound, 3100);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: "1.25rem", padding: "0.875rem 1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        <label style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text)" }}>🔊 Volume</label>
        <input type="range" min="0" max="1" step="0.05" value={volume} onChange={e => { setVolume(+e.target.value); if (gainRef.current) gainRef.current.gain.value = +e.target.value; }}
          style={{ flex: 1, minWidth: "100px", accentColor: "#1d8ced" }} />
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--text-muted)", minWidth: "40px" }}>{Math.round(volume * 100)}%</span>
      </div>

      <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
        Use headphones or speakers and click each test. Make sure your volume is not muted.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.875rem" }}>
        {TESTS.map(test => (
          <button key={test.id} onClick={() => playing === test.id ? stopSound() : playTest(test)}
            style={{ padding: "1.25rem", background: playing === test.id ? `${test.color}15` : "var(--bg-secondary)", border: `1px solid ${playing === test.id ? test.color : "var(--border)"}`, borderRadius: "0.875rem", cursor: "pointer", textAlign: "center", transition: "all 0.2s", color: playing === test.id ? test.color : "var(--text)" }}>
            <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
              {playing === test.id ? "⏹️" : "▶️"}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.25rem" }}>{test.label}</div>
            {playing === test.id && <div style={{ fontSize: "0.72rem", color: test.color }}>Playing…</div>}
          </button>
        ))}
      </div>

      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "1.25rem", textAlign: "center" }}>
        ⚠️ Start at low volume. The frequency sweep goes from 200Hz to 8kHz.
      </p>
    </div>
  );
}
