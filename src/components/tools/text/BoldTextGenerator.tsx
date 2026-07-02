"use client";

import React, { useState } from "react";

// Unicode offsets maps for mathematical bold characters
const BOLD_SERIF_CAP = 0x1d400; // 𝐀
const BOLD_SERIF_LC = 0x1d41a;  // 𝐚
const BOLD_SANS_CAP = 0x1d5d4;  // 𝐀 (sans)
const BOLD_SANS_LC = 0x1d5ee;   // 𝐚 (sans)
const GOTHIC_BOLD_CAP = 0x1d56c; // 𝕬
const GOTHIC_BOLD_LC = 0x1d586;  // 𝖇

function mapText(text: string, capOffset: number, lcOffset: number): string {
  return text
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCodePoint(capOffset + (code - 65));
      }
      if (code >= 97 && code <= 122) {
        return String.fromCodePoint(lcOffset + (code - 97));
      }
      return char;
    })
    .join("");
}

export default function BoldTextGenerator() {
  const [input, setInput] = useState("");

  const boldSerif = mapText(input, BOLD_SERIF_CAP, BOLD_SERIF_LC);
  const boldSans = mapText(input, BOLD_SANS_CAP, BOLD_SANS_LC);
  const gothicBold = mapText(input, GOTHIC_BOLD_CAP, GOTHIC_BOLD_LC);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Enter normal text</label>
        <input
          type="text"
          className="tool-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type something here to see it in bold fonts..."
        />
      </div>

      <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {/* Style 1 */}
        <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1rem 1.25rem", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", fontWeight: 700, textTransform: "uppercase" }}>Bold Serif style</div>
            <div style={{ fontSize: "1.1rem", color: "var(--gray-800)", marginTop: "4px", minHeight: "1.5rem" }}>{boldSerif || "𝐀𝐛𝐜"}</div>
          </div>
          <button className="btn btn-secondary" onClick={() => handleCopy(boldSerif)} disabled={!input} style={{ height: "36px", padding: "0 12px", fontSize: "0.8rem" }}>
            📋 Copy
          </button>
        </div>

        {/* Style 2 */}
        <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1rem 1.25rem", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", fontWeight: 700, textTransform: "uppercase" }}>Bold Sans-Serif style</div>
            <div style={{ fontSize: "1.1rem", color: "var(--gray-800)", marginTop: "4px", minHeight: "1.5rem" }}>{boldSans || "𝐀𝐛𝐜"}</div>
          </div>
          <button className="btn btn-secondary" onClick={() => handleCopy(boldSans)} disabled={!input} style={{ height: "36px", padding: "0 12px", fontSize: "0.8rem" }}>
            📋 Copy
          </button>
        </div>

        {/* Style 3 */}
        <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1rem 1.25rem", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", fontWeight: 700, textTransform: "uppercase" }}>Gothic Bold style</div>
            <div style={{ fontSize: "1.1rem", color: "var(--gray-800)", marginTop: "4px", minHeight: "1.5rem" }}>{gothicBold || "𝕬𝖇𝖈"}</div>
          </div>
          <button className="btn btn-secondary" onClick={() => handleCopy(gothicBold)} disabled={!input} style={{ height: "36px", padding: "0 12px", fontSize: "0.8rem" }}>
            📋 Copy
          </button>
        </div>
      </div>
    </div>
  );
}
