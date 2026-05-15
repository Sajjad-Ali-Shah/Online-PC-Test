"use client";
import { useState, useRef, useEffect } from "react";

export function WebcamTesterTool() {
  const [status, setStatus] = useState<"idle" | "active" | "error">("idle");
  const [info, setInfo] = useState<{ width: number; height: number; fps: string; label: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        const track = stream.getVideoTracks()[0];
        const settings = track.getSettings();
        setInfo({ width: settings.width ?? 0, height: settings.height ?? 0, fps: settings.frameRate ? `${Math.round(settings.frameRate)} fps` : "—", label: track.label });
      }
      setStatus("active");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Camera access denied");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus("idle");
    setInfo(null);
  };

  useEffect(() => () => { streamRef.current?.getTracks().forEach(t => t.stop()); }, []);

  return (
    <div>
      {/* Video preview */}
      <div style={{ position: "relative", background: "#000", borderRadius: "0.75rem", overflow: "hidden", marginBottom: "1.25rem", aspectRatio: "16/9", maxHeight: "400px" }}>
        <video ref={videoRef} muted playsInline autoPlay
          style={{ width: "100%", height: "100%", objectFit: "cover", display: status === "active" ? "block" : "none" }} />
        {status !== "active" && (
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
            <span style={{ fontSize: "3rem" }}>📷</span>
            {status === "idle" && <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Camera feed will appear here</p>}
            {status === "error" && <p style={{ color: "#ef4444", fontSize: "0.9rem" }}>⚠️ {errorMsg}</p>}
          </div>
        )}
        {status === "active" && (
          <div style={{ position: "absolute", top: "0.75rem", left: "0.75rem" }}>
            <span className="badge" style={{ background: "rgba(239,68,68,0.9)", color: "white", borderColor: "transparent" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "white", display: "inline-block" }} />
              LIVE
            </span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ textAlign: "center", marginBottom: "1.25rem" }}>
        {status !== "active"
          ? <button onClick={startCamera} className="btn-primary">📷 Start Webcam Test</button>
          : <button onClick={stopCamera} className="btn-secondary">Stop Camera</button>}
      </div>

      {/* Camera info */}
      {info && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "0.75rem" }}>
          {[
            { label: "Resolution", value: `${info.width} × ${info.height}` },
            { label: "Frame Rate", value: info.fps },
            { label: "Device", value: info.label.substring(0, 20) + (info.label.length > 20 ? "…" : "") },
          ].map(item => (
            <div key={item.label} style={{ padding: "0.875rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "#1d8ced", fontSize: "0.9rem", marginBottom: "0.25rem" }}>{item.value}</div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{item.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
