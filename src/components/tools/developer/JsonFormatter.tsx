"use client";
import React, { useState } from "react";

export default function JsonFormatter() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleFormat = () => {
    if (!text.trim()) return;
    setError("");
    try {
      const parsed = JSON.parse(text);
      setResult(JSON.stringify(parsed, null, 2));
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
      setResult("");
    }
  };

  const handleMinify = () => {
    if (!text.trim()) return;
    setError("");
    try {
      const parsed = JSON.parse(text);
      setResult(JSON.stringify(parsed));
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
      setResult("");
    }
  };

  const handleValidate = () => {
    if (!text.trim()) return;
    setError("");
    try {
      JSON.parse(text);
      alert("Success! JSON structure is valid.");
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Raw JSON String</label>
        <textarea
          className="tool-textarea"
          placeholder='Paste your JSON code here... e.g. {"name": "Shah Insights", "tools": 40}'
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ minHeight: "150px" }}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <button onClick={handleFormat} disabled={!text.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          ✨ Format &amp; Pretty Print
        </button>
        <button onClick={handleMinify} disabled={!text.trim()} className="btn btn-secondary">
          🗜️ Minify JSON
        </button>
        <button onClick={handleValidate} disabled={!text.trim()} className="btn btn-secondary">
          ✅ Validate
        </button>
        <button onClick={() => { setText(""); setResult(""); setError(""); }} className="btn btn-secondary">
          Clear
        </button>
      </div>

      {error && (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "var(--radius-md)", color: "var(--brand-danger)", fontSize: "0.85rem", fontFamily: "monospace" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Formatted Result</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
            style={{ minHeight: "200px", fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy to Clipboard
            </button>
            <button 
              onClick={() => {
                const blob = new Blob([result], { type: "application/json;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "data.json";
                link.click();
                URL.revokeObjectURL(url);
              }} 
              className="btn btn-secondary btn-sm"
            >
              💾 Download File
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
