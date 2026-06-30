"use client";
import React, { useState } from "react";

export default function Base64EncoderDecoder() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleEncode = () => {
    try {
      setResult(btoa(encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (match, p1) => {
        return String.fromCharCode(parseInt(p1, 16));
      })));
    } catch (err) {
      alert("Failed to encode text to Base64.");
    }
  };

  const handleDecode = () => {
    try {
      setResult(decodeURIComponent(atob(text).split("").map((c) => {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      }).join("")));
    } catch (err) {
      alert("Invalid Base64 string for decoding.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Input Text or Base64 String</label>
        <textarea
          className="tool-textarea"
          placeholder="Enter plain text to encode OR Base64 text to decode..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={handleEncode} disabled={!text.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          🔤 Encode to Base64
        </button>
        <button onClick={handleDecode} disabled={!text.trim()} className="btn btn-secondary" style={{ flex: 1 }}>
          🔓 Decode Base64
        </button>
        <button onClick={() => { setText(""); setResult(""); }} className="btn btn-secondary">
          Clear
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Result Output</label>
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
