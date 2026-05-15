"use client";
import { useEffect, useState } from "react";

interface SystemInfo {
  os: string;
  platform: string;
  cpuCores: number;
  memory: string;
  gpu: string;
  screenRes: string;
  colorDepth: number;
  dpr: number;
  timezone: string;
  language: string;
  connectionType: string;
  connectionSpeed: string;
  battery: string;
  touchSupport: boolean;
  pointerType: string;
}

function getGPU(): string {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") as WebGLRenderingContext | null;
    if (!gl) return "Not available";
    const ext = gl.getExtension("WEBGL_debug_renderer_info") as { UNMASKED_RENDERER_WEBGL: number } | null;
    if (ext) return gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) as string;
    return "WebGL supported";
  } catch { return "Unknown"; }
}

function getOS(ua: string): string {
  if (/Windows NT 10/.test(ua)) return "Windows 10/11";
  if (/Windows NT 6.3/.test(ua)) return "Windows 8.1";
  if (/Windows NT 6.1/.test(ua)) return "Windows 7";
  if (/Mac OS X/.test(ua)) { const v = ua.match(/Mac OS X ([\d_]+)/)?.[1]?.replace(/_/g, "."); return `macOS ${v ?? ""}`; }
  if (/Android/.test(ua)) { const v = ua.match(/Android ([\d.]+)/)?.[1]; return `Android ${v ?? ""}`; }
  if (/iPhone|iPad/.test(ua)) return "iOS";
  if (/Linux/.test(ua)) return "Linux";
  return "Unknown OS";
}

export function SystemInfoTool() {
  const [info, setInfo] = useState<SystemInfo | null>(null);
  const [memoryUsage, setMemoryUsage] = useState<{ used: number; total: number } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { effectiveType?: string; downlink?: number };
    };
    const conn = nav.connection;

    // Memory usage (Chrome only)
    const perf = performance as Performance & { memory?: { usedJSHeapSize: number; totalJSHeapSize: number } };
    if (perf.memory) {
      setMemoryUsage({
        used: Math.round(perf.memory.usedJSHeapSize / 1024 / 1024),
        total: Math.round(perf.memory.totalJSHeapSize / 1024 / 1024),
      });
    }

    setInfo({
      os: getOS(navigator.userAgent),
      platform: navigator.platform,
      cpuCores: navigator.hardwareConcurrency ?? 0,
      memory: nav.deviceMemory ? `${nav.deviceMemory} GB` : "Not available",
      gpu: getGPU(),
      screenRes: `${screen.width} × ${screen.height}`,
      colorDepth: screen.colorDepth,
      dpr: window.devicePixelRatio,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      connectionType: conn?.effectiveType ?? "Unknown",
      connectionSpeed: conn?.downlink ? `${conn.downlink} Mbps` : "Unknown",
      battery: "Checking…",
      touchSupport: navigator.maxTouchPoints > 0,
      pointerType: window.matchMedia("(pointer: fine)").matches ? "Mouse / Trackpad" : window.matchMedia("(pointer: coarse)").matches ? "Touch" : "Unknown",
    });

    // Battery API
    if ("getBattery" in navigator) {
      (navigator as Navigator & { getBattery: () => Promise<{ level: number; charging: boolean }> }).getBattery().then(bat => {
        setInfo(prev => prev ? { ...prev, battery: `${Math.round(bat.level * 100)}% ${bat.charging ? "(Charging)" : "(Discharging)"}` } : prev);
      }).catch(() => {
        setInfo(prev => prev ? { ...prev, battery: "Not available" } : prev);
      });
    } else {
      setInfo(prev => prev ? { ...prev, battery: "API not supported" } : prev);
    }
  }, []);

  const copyInfo = () => {
    if (!info) return;
    const text = `OS: ${info.os}\nPlatform: ${info.platform}\nCPU Cores: ${info.cpuCores}\nMemory: ${info.memory}\nGPU: ${info.gpu}\nScreen: ${info.screenRes}\nTimezone: ${info.timezone}`;
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  if (!info) return <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Gathering system info…</div>;

  const rows = [
    { icon: "🖥️", category: "System", items: [
      { label: "Operating System", value: info.os },
      { label: "Platform", value: info.platform },
      { label: "Timezone", value: info.timezone },
      { label: "Language", value: info.language },
    ]},
    { icon: "⚙️", category: "Hardware", items: [
      { label: "CPU Logical Cores", value: `${info.cpuCores} threads` },
      { label: "Device Memory", value: info.memory },
      { label: "GPU Renderer", value: info.gpu.length > 40 ? info.gpu.substring(0, 40) + "…" : info.gpu },
      { label: "Battery", value: info.battery },
    ]},
    { icon: "📺", category: "Display", items: [
      { label: "Screen Resolution", value: info.screenRes },
      { label: "Color Depth", value: `${info.colorDepth}-bit` },
      { label: "Device Pixel Ratio", value: `${info.dpr}x (${info.dpr >= 2 ? "HiDPI/Retina" : "Standard"})` },
      { label: "Physical Pixels", value: `${screen.width * info.dpr} × ${screen.height * info.dpr}` },
    ]},
    { icon: "🌐", category: "Network & Input", items: [
      { label: "Connection Type", value: info.connectionType },
      { label: "Downlink Speed", value: info.connectionSpeed },
      { label: "Touch Support", value: info.touchSupport ? "Yes" : "No" },
      { label: "Primary Pointer", value: info.pointerType },
    ]},
  ];

  return (
    <div>
      {memoryUsage && (
        <div style={{ padding: "0.875rem 1rem", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "0.75rem", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>JS Heap Usage</span>
          <div style={{ flex: 1, minWidth: "120px", height: "8px", background: "var(--border)", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(memoryUsage.used / memoryUsage.total) * 100}%`, background: "linear-gradient(90deg,#1d8ced,#8b5cf6)", borderRadius: "4px", transition: "width 0.5s" }} />
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "#1d8ced" }}>{memoryUsage.used} / {memoryUsage.total} MB</span>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem", marginBottom: "1.25rem" }}>
        {rows.map(sec => (
          <div key={sec.category} style={{ padding: "1.25rem", background: "var(--bg-secondary)", borderRadius: "0.875rem", border: "1px solid var(--border)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem", color: "var(--text)", marginBottom: "0.875rem" }}>
              {sec.icon} {sec.category}
            </h3>
            {sec.items.map(item => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", flexShrink: 0 }}>{item.label}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#1d8ced", fontWeight: 600, textAlign: "right", wordBreak: "break-word", maxWidth: "180px" }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <button onClick={copyInfo} className="btn-primary" style={{ fontSize: "0.875rem" }}>
        {copied ? "✓ Copied!" : "📋 Copy System Info"}
      </button>
    </div>
  );
}
