"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";
import { searchTools } from "@/lib/data";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ReturnType<typeof searchTools>>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length > 1) setResults(searchTools(query));
    else setResults([]);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/categories", label: "All Tools" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container-site">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
            <span style={{ fontSize: "1.35rem", fontWeight: 800, fontFamily: "var(--font-display)", background: "linear-gradient(135deg, #1d8ced, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Online PC Test
            </span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }} className="hidden md:flex">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} style={{ color: "var(--text-muted)", fontWeight: 500, textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#1d8ced")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {/* Search */}
            <div ref={searchRef} style={{ position: "relative" }}>
              <button onClick={() => setSearchOpen(true)} aria-label="Search tools"
                style={{ background: "none", border: "1px solid var(--border)", borderRadius: "0.5rem", padding: "0.375rem 0.75rem", cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem", transition: "all 0.2s" }}>
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <span className="hidden md:inline">Search tools…</span>
              </button>
              {searchOpen && (
                <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: "320px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "0.75rem", boxShadow: "var(--shadow-lg)", zIndex: 60, overflow: "hidden" }}>
                  <div style={{ padding: "0.75rem" }}>
                    <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
                      placeholder="Search tools… e.g. keyboard"
                      style={{ width: "100%", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "0.5rem", padding: "0.5rem 0.75rem", color: "var(--text)", fontSize: "0.9rem", outline: "none" }} />
                  </div>
                  {results.length > 0 && (
                    <div style={{ borderTop: "1px solid var(--border)", maxHeight: "300px", overflowY: "auto" }}>
                      {results.map(tool => (
                        <Link key={tool.id} href={`/tools/${tool.slug}`} onClick={() => { setSearchOpen(false); setQuery(""); }}
                          style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 0.75rem", textDecoration: "none", transition: "background 0.15s" }}
                          onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-secondary)")}
                          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                          <span style={{ fontSize: "1.25rem" }}>{tool.icon}</span>
                          <div>
                            <div style={{ color: "var(--text)", fontWeight: 600, fontSize: "0.85rem" }}>{tool.name}</div>
                            <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{tool.shortDesc}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                  {query.length > 1 && results.length === 0 && (
                    <div style={{ padding: "1rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>No tools found</div>
                  )}
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button onClick={toggle} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              style={{ background: "none", border: "1px solid var(--border)", borderRadius: "0.5rem", padding: "0.375rem 0.5rem", cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", transition: "all 0.2s" }}>
              {theme === "light" ? (
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              ) : (
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
              )}
            </button>

            {/* Mobile menu */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Toggle menu"
              style={{ background: "none", border: "1px solid var(--border)", borderRadius: "0.5rem", padding: "0.375rem 0.5rem", cursor: "pointer", color: "var(--text)" }}>
              {menuOpen ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path d="M18 6L6 18M6 6l12 12"/></svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ borderTop: "1px solid var(--border)", padding: "1rem 0 0.5rem" }} className="md:hidden">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                style={{ display: "block", padding: "0.6rem 0", color: "var(--text)", fontWeight: 500, textDecoration: "none", fontSize: "0.95rem" }}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
