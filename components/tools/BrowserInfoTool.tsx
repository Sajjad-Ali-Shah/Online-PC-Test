"use client";
import { useEffect, useState } from "react";

interface BrowserInfo {
  userAgent: string;
  browserName: string;
  browserVersion: string;
  engine: string;
  platform: string;
  language: string;
  languages: string[];
  cookiesEnabled: boolean;
  javaScriptEnabled: boolean;
  doNotTrack: string;
  online: boolean;
  connectionType: string;
  hardwareConcurrency: number;
  maxTouchPoints: number;
  webGL: string;
  webGL2: boolean;
  canvas: boolean;
  serviceWorker: boolean;
  localStorage: boolean;
  sessionStorage: boolean;
  indexedDB: boolean;
  geolocation: boolean;
  notifications: boolean;
  screenReader: boolean;
}

function detectBrowser(ua: string): { name: string; version: string; engine: string } {
  if (/Edg\//.test(ua)) {
    const v = ua.match(/Edg\/([\d.]+)/)?.[1] ?? "";
    return { name: "Microsoft Edge", version: v, engine: "Blink" };
  }
  if (/Firefox\//.test(ua)) {
    const v = ua.match(/Firefox\/([\d.]+)/)?.[1] ?? "";
    return { name: "Mozilla Firefox", version: v, engine: "Gecko" };
  }
  if (/OPR\//.test(ua)) {
    const v = ua.match(/OPR\/([\d.]+)/)?.[1] ?? "";
    return { name: "Opera", version: v, engine: "Blink" };
  }
  if (/Chrome\//.test(ua)) {
    const v = ua.match(/Chrome\/([\d.]+)/)?.[1] ?? "";
    return { name: "Google Chrome", version: v, engine: "Blink" };
  }
  if (/Safari\//.test(ua)) {
    const v = ua.match(/Version\/([\d.]+)/)?.[1] ?? "";
    return { name: "Safari", version: v, engine: "WebKit" };
  }
  return { name: "Unknown", version: "—", engine: "Unknown" };
}

function getWebGL(): string {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl") as WebGLRenderingContext | null;
    if (!gl) return "Not Supported";
    const renderer = (gl.getExtension("WEBGL_debug_renderer_info") as { UNMASKED_RENDERER_WEBGL: number } | null);
    if (renderer) {
      return gl.getParameter(renderer.UNMASKED_RENDERER_WEBGL) as string;
    }
    return "Supported";
  } catch { return "Not Available"; }
}

export function BrowserInfoTool() {
  const [info, setInfo] = useState<BrowserInfo | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    const browser = detectBrowser(ua);
    const nav = navigator as Navigator & {
      connection?: { effectiveType?: string };
      mozConnection?: { effectiveType?: string };
      webkitConnection?: { effectiveType?: string };
    };
    const conn = nav.connection || nav.mozConnection || nav.webkitConnection;

    setInfo({
      userAgent: ua,
      browserName: browser.name,
      browserVersion: browser.version,
      engine: browser.engine,
      platform: navigator.platform,
      language: navigator.language,
      languages: Array.from(navigator.languages ?? [navigator.language]),
      cookiesEnabled: navigator.cookieEnabled,
      javaScriptEnabled: true,
      doNotTrack: navigator.doNotTrack ?? "Not set",
      online: navigator.onLine,
      connectionType: conn?.effectiveType ?? "Unknown",
      hardwareConcurrency: navigator.hardwareConcurrency ?? 0,
      maxTouchPoints: navigator.maxTouchPoints ?? 0,
      webGL: getWebGL(),
      webGL2: !!document.createElement("canvas").getContext("webgl2"),
      canvas: !!document.createElement("canvas").getContext("2d"),
      serviceWorker: "serviceWorker" in navigator,
      localStorage: (() => { try { localStorage.setItem("t","t"); localStorage.removeItem("t"); return true; } catch { return false; } })(),
      sessionStorage: "sessionStorage" in window,
      indexedDB: "indexedDB" in window,
      geolocation: "geolocation" in navigator,
      notifications: "Notification" in window,
      screenReader: false,
    });
  }, []);

  const copyInfo = () => {
    if (!info) return;
    const text = Object.entries(info).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!info) return <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Detecting browser info…</div>;

  const sections = [
    {
      title: "Browser Identity",
      icon: "🌐",
      items: [
        { label: "Browser", value: `${info.browserName} ${info.browserVersion}` },
        { label: "Engine", value: info.engine },
        { label: "Platform", value: info.platform },
        { label: "Language", value: info.language },
        { label: "All Languages", value: info.languages.join(", ") },
      ],
    },
    {
      title: "Hardware",
      icon: "💻",
      items: [
        { label: "CPU Threads", value: `${info.hardwareConcurrency} logical cores` },
        { label: "Touch Points", value: `${info.maxTouchPoints} (${info.maxTouchPoints > 0 ? "Touchscreen" : "No touch"})` },
        { label: "GPU / WebGL", value: info.webGL },
        { label: "Connection", value: info.connectionType },
        { label: "Status", value: info.online ? "Online" : "Offline" },
      ],
    },
    {
      title: "Features & APIs",
      icon: "⚙️",
      items: [
        { label: "WebGL 1.0", value: info.webGL !== "Not Supported" },
        { label: "WebGL 2.0", value: info.webGL2 },
        { label: "Canvas 2D", value: info.canvas },
        { label: "Service Worker", value: info.serviceWorker },
        { label: "Geolocation", value: info.geolocation },
        { label: "Notifications", value: info.notifications },
        { label: "IndexedDB", value: info.indexedDB },
        { label: "localStorage", value: info.localStorage },
      ],
    },
    {
      title: "Privacy",
      icon: "🔒",
      items: [
        { label: "Cookies", value: info.cookiesEnabled },
        { label: "JavaScript", value: info.javaScriptEnabled },
        { label: "Do Not Track", value: info.doNotTrack },
      ],
    },
  ];

  return (
    <div>
      {/* Hero */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1.25rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <div style={{ fontSize: "2.5rem" }}>🌐</div>
        <div style={{ flex: 1, minWidth: "180px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.2rem", color: "var(--text)" }}>
            {info.browserName}
          </div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Version {info.browserVersion} · {info.engine} Engine</div>
        </div>
        <span className={`badge ${info.online ? "badge-green" : "badge-orange"}`}>
          {info.online ? "● Online" : "● Offline"}
        </span>
      </div>

      {/* Sections */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem", marginBottom: "1.25rem" }}>
        {sections.map(sec => (
          <div key={sec.title} style={{ padding: "1.25rem", background: "var(--bg-secondary)", borderRadius: "0.875rem", border: "1px solid var(--border)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.9rem", color: "var(--text)", marginBottom: "0.875rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              {sec.icon} {sec.title}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {sec.items.map(item => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", flexShrink: 0 }}>{item.label}</span>
                  {typeof item.value === "boolean" ? (
                    <span className={`badge ${item.value ? "badge-green" : "badge-orange"}`} style={{ fontSize: "0.68rem" }}>
                      {item.value ? "✓ Yes" : "✗ No"}
                    </span>
                  ) : (
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#1d8ced", fontWeight: 600, textAlign: "right", maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* User agent */}
      <div style={{ padding: "1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", marginBottom: "1rem" }}>
        <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.375rem", fontWeight: 600 }}>User Agent String</div>
        <code style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text)", wordBreak: "break-all", lineHeight: 1.6 }}>
          {info.userAgent}
        </code>
      </div>

      <button onClick={copyInfo} className="btn-primary" style={{ fontSize: "0.875rem" }}>
        {copied ? "✓ Copied!" : "📋 Copy All Info"}
      </button>
    </div>
  );
}
