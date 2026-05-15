import Link from "next/link";
import type { Tool } from "@/lib/data";

interface ToolCardProps {
  tool: Tool;
  className?: string;
  style?: React.CSSProperties;
}

const COLOR_MAP: Record<string, string> = {
  blue: "#1d8ced",
  purple: "#8b5cf6",
  green: "#10b981",
  orange: "#f97316",
};

export function ToolCard({ tool, className = "", style }: ToolCardProps) {
  const accent = COLOR_MAP[tool.color] ?? "#1d8ced";
  return (
    <Link href={`/tools/${tool.slug}`} style={{ textDecoration: "none", display: "block", ...style }} className={className}>
      <div className="card" style={{ padding: "1.25rem", height: "100%", cursor: "pointer" }}>
        {/* Icon */}
        <div style={{
          width: "48px", height: "48px", borderRadius: "0.75rem",
          background: `${accent}15`,
          border: `1px solid ${accent}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.5rem", marginBottom: "0.875rem", flexShrink: 0
        }}>
          {tool.icon}
        </div>

        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginBottom: "0.375rem", lineHeight: 1.3 }}>
          {tool.name}
        </h3>
        <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", lineHeight: 1.55, marginBottom: "1rem" }}>
          {tool.shortDesc}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: accent, fontSize: "0.82rem", fontWeight: 600, fontFamily: "var(--font-display)" }}>
          Launch Tool
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>

        {tool.popular && (
          <div style={{ position: "absolute", top: "0.75rem", right: "0.75rem" }}>
            <span className="badge badge-blue" style={{ fontSize: "0.65rem" }}>Popular</span>
          </div>
        )}
      </div>
    </Link>
  );
}
