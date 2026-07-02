"use client";

import React, { useState } from "react";

export default function InvisibleCharacter() {
  const [copied, setCopied] = useState(false);
  const invisibleChar = "\u3164"; // Hangul Filler (often used as invisible blank character)

  const handleCopy = () => {
    navigator.clipboard.writeText(invisibleChar);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-box" style={{ textAlign: "center", padding: "2rem" }}>
      <p style={{ fontSize: "1.05rem", color: "var(--gray-600)", marginBottom: "1.5rem", lineHeight: 1.6 }}>
        Click the button below to copy an invisible character (U+3164 Hangul Filler) to your clipboard. 
        It can be used to send empty messages on WhatsApp, use blank names in games, or bypass character input checks.
      </p>

      <div style={{ display: "inline-block", padding: "1.5rem", background: "var(--gray-50)", border: "1px dashed var(--gray-300)", borderRadius: "8px", margin: "1rem auto 1.5rem auto", width: "100%", maxWidth: "300px" }}>
        <span style={{ fontSize: "1.5rem", color: "var(--gray-400)", userSelect: "none" }}>
          [ {invisibleChar} ]
        </span>
        <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "8px" }}>Character inside brackets is blank</div>
      </div>

      <div>
        <button className="btn btn-primary" onClick={handleCopy} style={{ minWidth: "220px" }}>
          {copied ? "✅ Copied Blank Space!" : "📋 Copy Invisible Character"}
        </button>
      </div>
    </div>
  );
}
