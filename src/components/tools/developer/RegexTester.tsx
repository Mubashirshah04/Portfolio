"use client";
import React, { useState } from "react";

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [testText, setTestText] = useState("");
  const [matches, setMatches] = useState<any[]>([]);
  const [error, setError] = useState("");

  const handleTest = () => {
    setError("");
    setMatches([]);

    if (!pattern.trim() || !testText.trim()) return;

    try {
      const regex = new RegExp(pattern, flags);
      const list: any[] = [];
      let match;

      if (flags.includes("g")) {
        while ((match = regex.exec(testText)) !== null) {
          list.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1),
          });
          if (match.index === regex.lastIndex) regex.lastIndex++; // Prevent infinite loop
        }
      } else {
        match = regex.exec(testText);
        if (match) {
          list.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1),
          });
        }
      }

      setMatches(list);
    } catch (err: any) {
      setError(`Regex Error: ${err.message}`);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Regular Expression Pattern</label>
          <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
            <span style={{ fontSize: "1.1rem", color: "var(--text-muted)", marginRight: "4px" }}>/</span>
            <input
              type="text"
              className="tool-input"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="[a-zA-Z0-9]+"
              style={{ fontFamily: "monospace" }}
            />
            <span style={{ fontSize: "1.1rem", color: "var(--text-muted)", marginLeft: "4px" }}>/</span>
          </div>
        </div>
        <div>
          <label className="tool-box__label">Regex Flags</label>
          <input
            type="text"
            className="tool-input"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="g, i, m..."
            style={{ fontFamily: "monospace" }}
          />
        </div>
      </div>

      <div>
        <label className="tool-box__label">Test String Target</label>
        <textarea
          className="tool-textarea"
          placeholder="Enter test text here to find matches..."
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          style={{ minHeight: "120px" }}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={handleTest} disabled={!pattern.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          🔍 Test Pattern Matches
        </button>
        <button onClick={() => { setPattern(""); setFlags("g"); setTestText(""); setMatches([]); setError(""); }} className="btn btn-secondary">
          Reset
        </button>
      </div>

      {error && (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "var(--radius-md)", color: "var(--brand-danger)" }}>
          {error}
        </div>
      )}

      {matches.length > 0 && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Match results ({matches.length} matches found)</label>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {matches.map((m, idx) => (
              <div 
                key={idx} 
                style={{ 
                  padding: "0.75rem 1rem", 
                  backgroundColor: "var(--bg-secondary)", 
                  border: "1px solid var(--border-color)", 
                  borderRadius: "8px", 
                  fontSize: "0.85rem",
                  fontFamily: "monospace" 
                }}
              >
                <strong>Match #{idx + 1}:</strong> "{m.text}" at index {m.index}
                {m.groups.length > 0 && (
                  <div style={{ color: "var(--text-muted)", marginTop: "4px", fontSize: "0.8rem" }}>
                    Captured Groups: {JSON.stringify(m.groups)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
