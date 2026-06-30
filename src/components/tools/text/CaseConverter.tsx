"use client";
import React, { useState } from "react";

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleConvert = (style: string) => {
    if (!text.trim()) return;

    let converted = "";
    if (style === "upper") {
      converted = text.toUpperCase();
    } else if (style === "lower") {
      converted = text.toLowerCase();
    } else if (style === "title") {
      converted = text.replace(/\b\w/g, (char) => char.toUpperCase());
    } else if (style === "sentence") {
      converted = text.toLowerCase().replace(/(^\s*|[.!?]\s+)(\w)/g, (match) => match.toUpperCase());
    } else if (style === "snake") {
      converted = text.toLowerCase().replace(/\s+/g, "_");
    } else if (style === "kebab") {
      converted = text.toLowerCase().replace(/\s+/g, "-");
    } else if (style === "camel") {
      converted = text
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (match, char) => char.toUpperCase());
    }

    setResult(converted);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Original Text String</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste or type text to convert case styles..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <button onClick={() => handleConvert("upper")} className="btn btn-secondary btn-sm">UPPERCASE</button>
        <button onClick={() => handleConvert("lower")} className="btn btn-secondary btn-sm">lowercase</button>
        <button onClick={() => handleConvert("title")} className="btn btn-secondary btn-sm">Title Case</button>
        <button onClick={() => handleConvert("sentence")} className="btn btn-secondary btn-sm">Sentence case</button>
        <button onClick={() => handleConvert("snake")} className="btn btn-secondary btn-sm">snake_case</button>
        <button onClick={() => handleConvert("kebab")} className="btn btn-secondary btn-sm">kebab-case</button>
        <button onClick={() => handleConvert("camel")} className="btn btn-secondary btn-sm">camelCase</button>
        <button onClick={() => { setText(""); setResult(""); }} className="btn btn-secondary btn-sm" style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "var(--brand-danger)" }}>Clear</button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Converted Text Output</label>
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
