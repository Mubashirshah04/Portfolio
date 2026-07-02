"use client";

import React, { useState } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("#4f46e5");
  const [hue, setHue] = useState(244);
  const [saturation, setSaturation] = useState(75);
  const [lightness, setLightness] = useState(58);

  const getRgb = () => {
    // Converts HSL to RGB
    const s = saturation / 100;
    const l = lightness / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;

    if (0 <= hue && hue < 60) { r = c; g = x; b = 0; }
    else if (60 <= hue && hue < 120) { r = x; g = c; b = 0; }
    else if (120 <= hue && hue < 180) { r = 0; g = c; b = x; }
    else if (180 <= hue && hue < 240) { r = 0; g = x; b = c; }
    else if (240 <= hue && hue < 300) { r = x; g = 0; b = c; }
    else if (300 <= hue && hue < 360) { r = c; g = 0; b = x; }

    const red = Math.round((r + m) * 255);
    const green = Math.round((g + m) * 255);
    const blue = Math.round((b + m) * 255);

    return `rgb(${red}, ${green}, ${blue})`;
  };

  const updateFromHex = (hexVal: string) => {
    setColor(hexVal);
    let clean = hexVal.replace("#", "");
    if (clean.length === 6) {
      const r = parseInt(clean.slice(0, 2), 16) / 255;
      const g = parseInt(clean.slice(2, 4), 16) / 255;
      const b = parseInt(clean.slice(4, 6), 16) / 255;

      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h = 0, s = 0, l = (max + min) / 2;

      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      setHue(Math.round(h * 360));
      setSaturation(Math.round(s * 100));
      setLightness(Math.round(l * 100));
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const hslStr = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  const rgbStr = getRgb();

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Configuration Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        
        {/* Hue */}
        <div className="tool-box__group">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <label className="tool-box__label" style={{ margin: 0 }}>Hue ({hue}°)</label>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={hue}
            onChange={(e) => setHue(parseInt(e.target.value))}
            style={{ width: "100%", accentColor: "var(--indigo-600)" }}
          />
        </div>

        {/* Saturation */}
        <div className="tool-box__group">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <label className="tool-box__label" style={{ margin: 0 }}>Saturation ({saturation}%)</label>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={saturation}
            onChange={(e) => setSaturation(parseInt(e.target.value))}
            style={{ width: "100%", accentColor: "var(--indigo-600)" }}
          />
        </div>

        {/* Lightness */}
        <div className="tool-box__group">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <label className="tool-box__label" style={{ margin: 0 }}>Lightness ({lightness}%)</label>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={lightness}
            onChange={(e) => setLightness(parseInt(e.target.value))}
            style={{ width: "100%", accentColor: "var(--indigo-600)" }}
          />
        </div>

        {/* Preset Palettes */}
        <div>
          <label className="tool-box__label" style={{ marginBottom: "8px" }}>Material Swatches</label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#6366f1", "#a855f7", "#ec4899", "#64748b"].map((c) => (
              <button
                key={c}
                onClick={() => updateFromHex(c)}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  backgroundColor: c,
                  border: color === c ? "2px solid #000" : "1px solid var(--gray-300)",
                  cursor: "pointer",
                  padding: 0
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Output and Preview Column */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem", background: "var(--gray-50)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--gray-200)" }}>
        {/* Swatch Display */}
        <div style={{ width: "100%", height: "100px", borderRadius: "8px", backgroundColor: hslStr, border: "1px solid var(--gray-200)", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }} />

        {/* Input selectors */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
          {/* HEX */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", padding: "8px 12px", borderRadius: "6px", border: "1px solid var(--gray-200)" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-500)" }}>HEX</span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <code style={{ fontSize: "0.9rem", color: "var(--gray-800)", fontWeight: 700 }}>{color}</code>
              <button className="btn btn-secondary" onClick={() => handleCopy(color)} style={{ padding: "4px 8px", fontSize: "0.75rem", height: "auto" }}>Copy</button>
            </div>
          </div>

          {/* RGB */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", padding: "8px 12px", borderRadius: "6px", border: "1px solid var(--gray-200)" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-500)" }}>RGB</span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <code style={{ fontSize: "0.9rem", color: "var(--gray-800)", fontWeight: 700 }}>{rgbStr}</code>
              <button className="btn btn-secondary" onClick={() => handleCopy(rgbStr)} style={{ padding: "4px 8px", fontSize: "0.75rem", height: "auto" }}>Copy</button>
            </div>
          </div>

          {/* HSL */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", padding: "8px 12px", borderRadius: "6px", border: "1px solid var(--gray-200)" }}>
            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-500)" }}>HSL</span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <code style={{ fontSize: "0.9rem", color: "var(--gray-800)", fontWeight: 700 }}>{hslStr}</code>
              <button className="btn btn-secondary" onClick={() => handleCopy(hslStr)} style={{ padding: "4px 8px", fontSize: "0.75rem", height: "auto" }}>Copy</button>
            </div>
          </div>
        </div>

        {/* Live native picker fallback */}
        <div style={{ width: "100%", textAlign: "center" }}>
          <label style={{ fontSize: "0.8rem", color: "var(--gray-400)", fontWeight: 600, display: "block", marginBottom: "6px" }}>Use system picker:</label>
          <input
            type="color"
            value={color}
            onChange={(e) => updateFromHex(e.target.value)}
            style={{ width: "44px", height: "44px", border: "none", cursor: "pointer", background: "none", padding: 0 }}
          />
        </div>
      </div>
    </div>
  );
}
