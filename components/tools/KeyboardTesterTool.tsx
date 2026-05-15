"use client";
import { useEffect, useState, useCallback } from "react";

// Full keyboard layout definition
const KEYBOARD_ROWS = [
  // Function row
  [
    { key: "Escape", label: "Esc", w: 1.5 },
    { key: "F1", label: "F1", w: 1 }, { key: "F2", label: "F2", w: 1 }, { key: "F3", label: "F3", w: 1 }, { key: "F4", label: "F4", w: 1 },
    { key: "F5", label: "F5", w: 1 }, { key: "F6", label: "F6", w: 1 }, { key: "F7", label: "F7", w: 1 }, { key: "F8", label: "F8", w: 1 },
    { key: "F9", label: "F9", w: 1 }, { key: "F10", label: "F10", w: 1 }, { key: "F11", label: "F11", w: 1 }, { key: "F12", label: "F12", w: 1 },
    { key: "PrintScreen", label: "PrtSc", w: 1 }, { key: "ScrollLock", label: "Scrl", w: 1 }, { key: "Pause", label: "Pause", w: 1 },
  ],
  // Number row
  [
    { key: "Backquote", label: "`", w: 1 }, { key: "Digit1", label: "1", w: 1 }, { key: "Digit2", label: "2", w: 1 },
    { key: "Digit3", label: "3", w: 1 }, { key: "Digit4", label: "4", w: 1 }, { key: "Digit5", label: "5", w: 1 },
    { key: "Digit6", label: "6", w: 1 }, { key: "Digit7", label: "7", w: 1 }, { key: "Digit8", label: "8", w: 1 },
    { key: "Digit9", label: "9", w: 1 }, { key: "Digit0", label: "0", w: 1 }, { key: "Minus", label: "-", w: 1 },
    { key: "Equal", label: "=", w: 1 }, { key: "Backspace", label: "⌫ Bksp", w: 2 },
  ],
  // Tab row
  [
    { key: "Tab", label: "Tab ↹", w: 1.5 }, { key: "KeyQ", label: "Q", w: 1 }, { key: "KeyW", label: "W", w: 1 },
    { key: "KeyE", label: "E", w: 1 }, { key: "KeyR", label: "R", w: 1 }, { key: "KeyT", label: "T", w: 1 },
    { key: "KeyY", label: "Y", w: 1 }, { key: "KeyU", label: "U", w: 1 }, { key: "KeyI", label: "I", w: 1 },
    { key: "KeyO", label: "O", w: 1 }, { key: "KeyP", label: "P", w: 1 }, { key: "BracketLeft", label: "[", w: 1 },
    { key: "BracketRight", label: "]", w: 1 }, { key: "Backslash", label: "\\", w: 1.5 },
  ],
  // Caps row
  [
    { key: "CapsLock", label: "Caps", w: 1.75 }, { key: "KeyA", label: "A", w: 1 }, { key: "KeyS", label: "S", w: 1 },
    { key: "KeyD", label: "D", w: 1 }, { key: "KeyF", label: "F", w: 1 }, { key: "KeyG", label: "G", w: 1 },
    { key: "KeyH", label: "H", w: 1 }, { key: "KeyJ", label: "J", w: 1 }, { key: "KeyK", label: "K", w: 1 },
    { key: "KeyL", label: "L", w: 1 }, { key: "Semicolon", label: ";", w: 1 }, { key: "Quote", label: "'", w: 1 },
    { key: "Enter", label: "↵ Enter", w: 2.25 },
  ],
  // Shift row
  [
    { key: "ShiftLeft", label: "⇧ Shift", w: 2.25 }, { key: "KeyZ", label: "Z", w: 1 }, { key: "KeyX", label: "X", w: 1 },
    { key: "KeyC", label: "C", w: 1 }, { key: "KeyV", label: "V", w: 1 }, { key: "KeyB", label: "B", w: 1 },
    { key: "KeyN", label: "N", w: 1 }, { key: "KeyM", label: "M", w: 1 }, { key: "Comma", label: ",", w: 1 },
    { key: "Period", label: ".", w: 1 }, { key: "Slash", label: "/", w: 1 }, { key: "ShiftRight", label: "⇧ Shift", w: 2.75 },
  ],
  // Bottom row
  [
    { key: "ControlLeft", label: "Ctrl", w: 1.5 }, { key: "MetaLeft", label: "⊞ Win", w: 1.25 }, { key: "AltLeft", label: "Alt", w: 1.25 },
    { key: "Space", label: "", w: 6.25 },
    { key: "AltRight", label: "Alt", w: 1.25 }, { key: "MetaRight", label: "⊞ Win", w: 1.25 }, { key: "ContextMenu", label: "☰", w: 1.25 },
    { key: "ControlRight", label: "Ctrl", w: 1.5 },
  ],
];

const ARROW_KEYS = [
  { key: "Insert", label: "Ins" }, { key: "Home", label: "Home" }, { key: "PageUp", label: "PgUp" },
  { key: "Delete", label: "Del" }, { key: "End", label: "End" }, { key: "PageDown", label: "PgDn" },
  { key: "ArrowUp", label: "↑" }, { key: "ArrowLeft", label: "←" }, { key: "ArrowDown", label: "↓" }, { key: "ArrowRight", label: "→" },
];

export function KeyboardTesterTool() {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [testedKeys, setTestedKeys] = useState<Set<string>>(new Set());
  const [lastKey, setLastKey] = useState<string>("");
  const totalKeys = 104;

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    setPressedKeys(prev => new Set([...prev, e.code]));
    setTestedKeys(prev => new Set([...prev, e.code]));
    setLastKey(e.code);
  }, []);

  const onKeyUp = useCallback((e: KeyboardEvent) => {
    setPressedKeys(prev => { const n = new Set(prev); n.delete(e.code); return n; });
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [onKeyDown, onKeyUp]);

  const BASE = 44;
  const GAP = 4;

  return (
    <div>
      {/* Status bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem", padding: "0.875rem 1rem", background: "var(--bg-secondary)", borderRadius: "0.75rem", border: "1px solid var(--border)" }}>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.5rem", fontWeight: 700, color: "#1d8ced" }}>{testedKeys.size}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Keys Tested</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.5rem", fontWeight: 700, color: "#10b981" }}>{Math.round((testedKeys.size / totalKeys) * 100)}%</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Complete</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{lastKey || "—"}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Last Key</div>
          </div>
        </div>
        <button onClick={() => { setTestedKeys(new Set()); setLastKey(""); }} className="btn-secondary" style={{ fontSize: "0.85rem", padding: "0.45rem 1rem" }}>
          Reset
        </button>
      </div>

      {/* Instruction */}
      <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", textAlign: "center", marginBottom: "1rem" }}>
        Click on this area and press any key. <span style={{ color: "#1d8ced" }}>Blue</span> = currently pressed · <span style={{ color: "#10b981" }}>Green tint</span> = already tested
      </p>

      {/* Keyboard */}
      <div style={{ overflowX: "auto", paddingBottom: "0.5rem" }}>
        <div style={{ minWidth: "720px", padding: "1.25rem", background: "var(--bg-secondary)", borderRadius: "1rem", border: "1px solid var(--border)", display: "inline-block", width: "100%" }}>
          {KEYBOARD_ROWS.map((row, ri) => (
            <div key={ri} style={{ display: "flex", gap: `${GAP}px`, marginBottom: ri < KEYBOARD_ROWS.length - 1 ? `${GAP}px` : 0 }}>
              {row.map((keyDef) => {
                const isPressed = pressedKeys.has(keyDef.key);
                const isTested = testedKeys.has(keyDef.key);
                return (
                  <div key={keyDef.key} className={`key${isPressed ? " pressed" : ""}`}
                    style={{ width: `${keyDef.w * BASE + (keyDef.w - 1) * GAP}px`, height: `${BASE}px`, flexShrink: 0, fontSize: keyDef.w >= 2 ? "0.65rem" : "0.62rem", background: isPressed ? undefined : isTested ? "rgba(16,185,129,0.12)" : undefined, borderColor: isTested && !isPressed ? "#10b981" : undefined, color: isTested && !isPressed ? "#10b981" : undefined }}>
                    {keyDef.label}
                  </div>
                );
              })}
            </div>
          ))}

          {/* Arrow keys */}
          <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 44px)", gridTemplateRows: "repeat(2, 44px)", gap: `${GAP}px` }}>
              {["Insert","Home","PageUp","Delete","End","PageDown"].map(k => {
                const kDef = ARROW_KEYS.find(a => a.key === k)!;
                const isP = pressedKeys.has(k); const isT = testedKeys.has(k);
                return <div key={k} className={`key${isP ? " pressed" : ""}`} style={{ width: 44, height: 44, background: isP ? undefined : isT ? "rgba(16,185,129,0.12)" : undefined, borderColor: isT && !isP ? "#10b981" : undefined, color: isT && !isP ? "#10b981" : undefined }}>{kDef.label}</div>;
              })}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 44px)", gridTemplateRows: "repeat(2, 44px)", gap: `${GAP}px`, alignItems: "end" }}>
              <div />
              {["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"].map((k, i) => {
                const kDef = ARROW_KEYS.find(a => a.key === k)!;
                const isP = pressedKeys.has(k); const isT = testedKeys.has(k);
                return <div key={k} className={`key${isP ? " pressed" : ""}`} style={{ width: 44, height: 44, gridColumn: i === 0 ? 2 : undefined, background: isP ? undefined : isT ? "rgba(16,185,129,0.12)" : undefined, borderColor: isT && !isP ? "#10b981" : undefined, color: isT && !isP ? "#10b981" : undefined }}>{kDef.label}</div>;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
