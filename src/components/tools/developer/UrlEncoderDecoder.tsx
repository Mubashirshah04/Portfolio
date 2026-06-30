"use client";
import React, { useState } from "react";

export default function UrlEncoderDecoder() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleEncode = () => {
    try {
      setResult(encodeURIComponent(text));
    } catch {
      alert("Failed to URL-encode text.");
    }
  };

  const handleDecode = () => {
    try {
      setResult(decodeURIComponent(text));
    } catch {
      alert("Failed to decode URL percent-encoded string.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Input URL or Raw Text</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste URL query parameters or text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={handleEncode} disabled={!text.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          🔗 URL Encode
        </button>
        <button onClick={handleDecode} disabled={!text.trim()} className="btn btn-secondary" style={{ flex: 1 }}>
          🔓 URL Decode
        </button>
        <button onClick={() => { setText(""); setResult(""); }} className="btn btn-secondary">
          Clear
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Processed Output</label>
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
