"use client";
import React, { useState } from "react";

export default function KeywordDensity() {
  const [text, setText] = useState("");
  const [densityList, setDensityList] = useState<any[]>([]);

  const handleAnalyze = () => {
    if (!text.trim()) return;

    // Normalize words: lowercase, strip punctuation
    const words = text
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter((w) => w.length > 2); // filter short words (pronouns, prepositions)

    const totalWords = words.length;
    if (totalWords === 0) return;

    const counts: Record<string, number> = {};
    for (const w of words) {
      counts[w] = (counts[w] || 0) + 1;
    }

    const sorted = Object.entries(counts)
      .map(([word, count]) => ({
        word,
        count,
        percent: ((count / totalWords) * 100).toFixed(1),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // top 10 keywords

    setDensityList(sorted);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Content Body to Analyze</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste articles, blogs, copy paragraphs here to analyze keyword densities..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ minHeight: "150px" }}
        />
      </div>

      <div>
        <button onClick={handleAnalyze} disabled={!text.trim()} className="btn btn-primary" style={{ width: "100%" }}>
          🔑 Analyze Keyword Density
        </button>
      </div>

      {densityList.length > 0 && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Top 10 keywords rankings</label>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 1rem", fontWeight: 700, borderBottom: "1px solid var(--border-color)" }}>
              <span>Keyword word</span>
              <span>Occurrences (Density %)</span>
            </div>
            {densityList.map((item, idx) => (
              <div 
                key={idx} 
                style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  padding: "0.75rem 1rem", 
                  backgroundColor: "var(--bg-secondary)", 
                  border: "1px solid var(--border-color)", 
                  borderRadius: "8px", 
                  fontSize: "0.9rem" 
                }}
              >
                <strong>{idx + 1}. {item.word}</strong>
                <span>{item.count} times ({item.percent}%)</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
