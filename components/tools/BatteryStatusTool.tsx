"use client";
import { useEffect, useState } from "react";

interface BatteryInfo {
  level: number;
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
}

export function BatteryStatusTool() {
  const [battery, setBattery] = useState<BatteryInfo | null>(null);
  const [supported, setSupported] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!("getBattery" in navigator)) {
      setSupported(false);
      setLoading(false);
      return;
    }

    type BatteryManager = EventTarget & BatteryInfo & { addEventListener: (type: string, listener: () => void) => void };

    (navigator as Navigator & { getBattery: () => Promise<BatteryManager> }).getBattery().then(bat => {
      const update = () => setBattery({
        level: bat.level,
        charging: bat.charging,
        chargingTime: bat.chargingTime,
        dischargingTime: bat.dischargingTime,
      });
      update();
      bat.addEventListener("levelchange", update);
      bat.addEventListener("chargingchange", update);
      bat.addEventListener("chargingtimechange", update);
      bat.addEventListener("dischargingtimechange", update);
      setLoading(false);
    }).catch(() => { setSupported(false); setLoading(false); });
  }, []);

  const formatTime = (seconds: number): string => {
    if (!isFinite(seconds) || seconds === 0) return "Calculating…";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m} minutes`;
  };

  const levelPct = battery ? Math.round(battery.level * 100) : 0;
  const battColor = !battery ? "var(--text-muted)" : levelPct > 60 ? "#10b981" : levelPct > 30 ? "#f97316" : "#ef4444";

  if (loading) return <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Checking battery…</div>;

  if (!supported || !battery) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔋</div>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>
          Battery API Not Available
        </h3>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", maxWidth: "400px", margin: "0 auto" }}>
          The Battery Status API is not supported in your browser or device. This tool works best in Chrome on mobile or laptop devices.
        </p>
        <div style={{ marginTop: "1.5rem", padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", display: "inline-block", textAlign: "left" }}>
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "0.5rem", fontWeight: 600 }}>Browser compatibility:</div>
          {[["Chrome / Edge", "✅ Supported"], ["Firefox", "⚠️ Removed in v110"], ["Safari", "❌ Not supported"], ["Chrome on iOS", "❌ Not supported"]].map(([b, s]) => (
            <div key={b} style={{ display: "flex", justifyContent: "space-between", gap: "2rem", fontSize: "0.8rem", color: "var(--text)", padding: "0.2rem 0" }}>
              <span>{b}</span><span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Main battery display */}
      <div style={{ textAlign: "center", padding: "2rem 1rem", marginBottom: "1.5rem" }}>
        {/* Battery graphic */}
        <div style={{ display: "inline-block", position: "relative", marginBottom: "1.5rem" }}>
          <svg width="120" height="60" viewBox="0 0 120 60">
            {/* Battery body */}
            <rect x="2" y="8" width="108" height="44" rx="6" fill="none" stroke={battColor} strokeWidth="3" />
            {/* Battery tip */}
            <rect x="113" y="20" width="5" height="20" rx="2" fill={battColor} />
            {/* Battery fill */}
            <rect x="6" y="12" width={Math.round(100 * battery.level)} height="36" rx="4"
              fill={battColor} opacity="0.9" style={{ transition: "width 0.5s ease, fill 0.5s ease" }} />
            {/* Charging bolt */}
            {battery.charging && (
              <text x="56" y="38" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">⚡</text>
            )}
          </svg>
        </div>

        <div style={{ fontFamily: "var(--font-mono)", fontSize: "5rem", fontWeight: 800, color: battColor, lineHeight: 1, transition: "color 0.5s" }}>
          {levelPct}%
        </div>
        <div style={{ marginTop: "0.75rem" }}>
          <span className={`badge ${battery.charging ? "badge-green" : "badge-blue"}`}>
            {battery.charging ? "⚡ Charging" : "🔋 Discharging"}
          </span>
        </div>
      </div>

      {/* Details grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "0.875rem", marginBottom: "1.5rem" }}>
        {[
          { label: "Battery Level", value: `${levelPct}%`, icon: "🔋", color: battColor },
          { label: "Status", value: battery.charging ? "Charging" : "On Battery", icon: battery.charging ? "⚡" : "🔌", color: battery.charging ? "#10b981" : "#1d8ced" },
          { label: battery.charging ? "Full Charge In" : "Time Remaining", value: formatTime(battery.charging ? battery.chargingTime : battery.dischargingTime), icon: "⏱️", color: "#8b5cf6" },
          { label: "Health", value: levelPct > 80 ? "Good" : levelPct > 40 ? "Fair" : "Low", icon: "💚", color: battColor },
        ].map(item => (
          <div key={item.label} style={{ padding: "1.125rem", background: "var(--bg-secondary)", borderRadius: "0.875rem", border: "1px solid var(--border)", textAlign: "center" }}>
            <div style={{ fontSize: "1.5rem", marginBottom: "0.375rem" }}>{item.icon}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: "1rem", color: item.color, marginBottom: "0.2rem" }}>{item.value}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* Battery tips */}
      <div style={{ padding: "1.25rem", background: "var(--bg-secondary)", borderRadius: "0.875rem", border: "1px solid var(--border)" }}>
        <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.875rem", color: "var(--text)", marginBottom: "0.75rem" }}>
          💡 Battery Health Tips
        </h4>
        <ul style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.7, paddingLeft: "1.25rem" }}>
          <li>Keep battery between 20%–80% for longest lifespan</li>
          <li>Avoid leaving at 100% for extended periods</li>
          <li>Use the original charger for optimal charging speed</li>
          <li>Extreme temperatures (hot/cold) reduce battery capacity</li>
        </ul>
      </div>
    </div>
  );
}
