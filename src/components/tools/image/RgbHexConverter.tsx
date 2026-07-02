"use client";

import React, { useState } from "react";

export default function RgbHexConverter() {
  const [hex, setHex] = useState("#3b82f6");
  const [r, setR] = useState("59");
  const [g, setG] = useState("130");
  const [b, setB] = useState("246");

  // Converts HEX to RGB
  const handleHexChange = (val: string) => {
    setHex(val);
    let cleanHex = val.trim();
    if (cleanHex.startsWith("#")) {
      cleanHex = cleanHex.slice(1);
    }
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split("").map((x) => x + x).join("");
    }
    if (cleanHex.length === 6) {
      const red = parseInt(cleanHex.slice(0, 2), 16);
      const green = parseInt(cleanHex.slice(2, 4), 16);
      const blue = parseInt(cleanHex.slice(4, 6), 16);
      if (!isNaN(red) && !isNaN(green) && !isNaN(blue)) {
        setR(red.toString());
        setG(green.toString());
        setB(blue.toString());
      }
    }
  };

  // Converts RGB to HEX
  const handleRgbChange = (channel: "r" | "g" | "b", val: string) => {
    const num = Math.min(255, Math.max(0, parseInt(val) || 0));
    const strVal = num.toString();

    let newR = r, newG = g, newB = b;
    if (channel === "r") { newR = strVal; setR(strVal); }
    if (channel === "g") { newG = strVal; setG(strVal); }
    if (channel === "b") { newB = strVal; setB(strVal); }

    const redHex = (parseInt(newR) || 0).toString(16).padStart(2, "0");
    const greenHex = (parseInt(newG) || 0).toString(16).padStart(2, "0");
    const blueHex = (parseInt(newB) || 0).toString(16).padStart(2, "0");
    setHex(`#${redHex}${greenHex}${blueHex}`);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="tool-box" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Color Preview Block */}
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ width: "80px", height: "80px", borderRadius: "10px", backgroundColor: hex, border: "2px solid var(--gray-200)", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }} />
        <div>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--gray-800)" }}>Color Preview</h3>
          <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", marginTop: "2px" }}>Enter values below to see real-time color conversions.</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "1rem" }}>
        {/* HEX Input Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "var(--gray-50)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--gray-200)" }}>
          <label className="tool-box__label">HEX Color Code</label>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="text"
              className="tool-input"
              value={hex}
              onChange={(e) => handleHexChange(e.target.value)}
              placeholder="#ffffff"
              style={{ flexGrow: 1 }}
            />
            <button className="btn btn-secondary" onClick={() => handleCopy(hex)} style={{ padding: "0 12px", height: "42px" }}>
              📋 Copy
            </button>
          </div>
        </div>

        {/* RGB Input Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "var(--gray-50)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--gray-200)" }}>
          <label className="tool-box__label">RGB Channels (0-255)</label>
          <div style={{ display: "flex", gap: "8px" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--gray-400)", marginBottom: "4px" }}>R</span>
              <input type="number" min="0" max="255" className="tool-input" value={r} onChange={(e) => handleRgbChange("r", e.target.value)} style={{ textAlign: "center", padding: "0" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--gray-400)", marginBottom: "4px" }}>G</span>
              <input type="number" min="0" max="255" className="tool-input" value={g} onChange={(e) => handleRgbChange("g", e.target.value)} style={{ textAlign: "center", padding: "0" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--gray-400)", marginBottom: "4px" }}>B</span>
              <input type="number" min="0" max="255" className="tool-input" value={b} onChange={(e) => handleRgbChange("b", e.target.value)} style={{ textAlign: "center", padding: "0" }} />
            </div>
          </div>
          <button className="btn btn-secondary" onClick={() => handleCopy(`rgb(${r}, ${g}, ${b})`)} style={{ width: "100%", height: "36px", fontSize: "0.8rem", marginTop: "4px" }}>
            📋 Copy RGB
          </button>
        </div>
      </div>
    </div>
  );
}
