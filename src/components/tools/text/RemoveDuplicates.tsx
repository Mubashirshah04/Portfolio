"use client";
import React, { useState } from "react";

export default function RemoveDuplicates() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(true);

  const handleClean = () => {
    if (!text.trim()) return;
    const lines = text.split("\n");
    const unique = new Set<string>();
    const seen = new Set<string>();
    const cleaned: string[] = [];

    for (const line of lines) {
      const compareLine = caseSensitive ? line : line.toLowerCase();
      if (!seen.has(compareLine)) {
        seen.add(compareLine);
        cleaned.push(line);
      }
    }
    setResult(cleaned.join("\n"));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Raw text lines (one per line)</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste duplicate lists or text lines here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ minHeight: "150px" }}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <input
          type="checkbox"
          id="caseSensitive"
          checked={caseSensitive}
          onChange={(e) => setCaseSensitive(e.target.checked)}
          style={{ width: "16px", height: "16px", accentColor: "var(--brand-primary)" }}
        />
        <label htmlFor="caseSensitive" style={{ fontSize: "0.875rem", userSelect: "none" }}>Case Sensitive Filter</label>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={handleClean} disabled={!text.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          🧹 Clean Duplicate Lines
        </button>
        <button onClick={() => { setText(""); setResult(""); }} className="btn btn-secondary">
          Reset
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Unique Lines Output</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Result
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
