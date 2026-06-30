"use client";
import React, { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const wordsCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charsWithSpaces = text.length;
  const charsNoSpaces = text.replace(/\s+/g, "").length;
  const sentencesCount = text.split(/[.!?]+/).filter(Boolean).length;
  const readingTime = Math.ceil(wordsCount / 200); // 200 wpm estimate

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Input Text to Analyze</label>
        <textarea
          className="tool-textarea"
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ minHeight: "180px" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "1rem" }}>
        <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>{wordsCount}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Words</div>
        </div>
        <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>{charsWithSpaces}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Chars (with spaces)</div>
        </div>
        <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>{charsNoSpaces}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Chars (no spaces)</div>
        </div>
        <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>{sentencesCount}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Sentences</div>
        </div>
        <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>~{readingTime} min</div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Reading Time</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => setText("")} className="btn btn-secondary" style={{ width: "100%" }}>
          🧹 Clear Text
        </button>
      </div>
    </div>
  );
}
