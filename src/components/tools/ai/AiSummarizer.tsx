"use client";
import React, { useState } from "react";

export default function AiSummarizer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleProcess = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "summarize", text }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result);
      }
    } catch (err: any) {
      setError("An error occurred while communicating with the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
  };

  const handleDownload = () => {
    const blob = new Blob([result], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "summary.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Input Text to Summarize</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste your article, essay, document or paragraph here (up to 10,000 words)..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button
          onClick={handleProcess}
          disabled={loading || !text.trim()}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          {loading ? "Summarizing with AI..." : "🚀 Summarize Text"}
        </button>
        <button
          onClick={() => { setText(""); setResult(""); setError(""); }}
          className="btn btn-secondary"
        >
          Clear
        </button>
      </div>

      {error && (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "var(--radius-md)", color: "var(--brand-danger)" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">AI Generated Summary</label>
          <div 
            style={{ 
              padding: "1rem", 
              backgroundColor: "var(--bg-secondary)", 
              border: "1.5px solid var(--border-color)", 
              borderRadius: "var(--radius-md)", 
              whiteSpace: "pre-wrap",
              minHeight: "150px",
              fontFamily: "var(--font-inter)",
              fontSize: "0.95rem"
            }}
          >
            {result}
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={handleCopy} className="btn btn-secondary btn-sm">
              📋 Copy Result
            </button>
            <button onClick={handleDownload} className="btn btn-secondary btn-sm">
              💾 Download Summary
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
