"use client";

import React, { useState } from "react";

interface WordFreq {
  word: string;
  count: number;
  density: string;
}

export default function KeywordCounter() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<WordFreq[]>([]);

  const handleAnalyze = () => {
    if (!input.trim()) {
      setResult([]);
      return;
    }

    // Strip punctuation and convert to lowercase
    const cleanText = input
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "")
      .replace(/\s+/g, " ");

    const words = cleanText.split(" ").filter((w) => w.length > 2); // only count words with length > 2
    const totalWords = words.length;

    if (totalWords === 0) {
      setResult([]);
      return;
    }

    const freq: Record<string, number> = {};
    words.forEach((w) => {
      freq[w] = (freq[w] || 0) + 1;
    });

    const sortedFreq = Object.entries(freq)
      .map(([word, count]) => ({
        word,
        count,
        density: ((count / totalWords) * 100).toFixed(2) + "%",
      }))
      .sort((a, b) => b.count - a.count);

    setResult(sortedFreq);
  };

  const handleClear = () => {
    setInput("");
    setResult([]);
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Enter your text block</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste articles, scripts, or paragraphs to count keyword frequencies..."
          style={{ minHeight: "150px" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", margin: "1rem 0" }}>
        <button className="btn btn-primary" onClick={handleAnalyze} disabled={!input}>
          📊 Count Keywords
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {result.length > 0 && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Keyword Frequency Table</label>
          <div style={{ maxHeight: "300px", overflowY: "auto", border: "1px solid var(--gray-200)", borderRadius: "6px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "var(--gray-50)", borderBottom: "1px solid var(--gray-200)" }}>
                  <th style={{ padding: "10px 12px", fontWeight: 700 }}>Keyword</th>
                  <th style={{ padding: "10px 12px", fontWeight: 700 }}>Frequency</th>
                  <th style={{ padding: "10px 12px", fontWeight: 700 }}>Density</th>
                </tr>
              </thead>
              <tbody>
                {result.map((r, idx) => (
                  <tr key={idx} style={{ borderBottom: "1px solid var(--gray-100)" }}>
                    <td style={{ padding: "10px 12px", fontWeight: 600, color: "var(--gray-800)" }}>{r.word}</td>
                    <td style={{ padding: "10px 12px", color: "var(--gray-700)" }}>{r.count} times</td>
                    <td style={{ padding: "10px 12px", color: "var(--indigo-600)", fontWeight: 700 }}>{r.density}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
