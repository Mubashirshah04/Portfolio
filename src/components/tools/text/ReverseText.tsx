"use client";

import React, { useState } from "react";

export default function ReverseText() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"char" | "word" | "line">("char");

  const handleReverse = () => {
    if (!input) {
      setOutput("");
      return;
    }

    let result = "";
    if (mode === "char") {
      result = input.split("").reverse().join("");
    } else if (mode === "word") {
      result = input
        .split("\n")
        .map((line) => line.split(" ").reverse().join(" "))
        .join("\n");
    } else if (mode === "line") {
      result = input.split("\n").reverse().join("\n");
    }
    setOutput(result);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Enter your text to reverse</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste your text here..."
          style={{ minHeight: "150px" }}
        />
      </div>

      <div className="tool-options" style={{ display: "flex", gap: "1rem", margin: "1rem 0", flexWrap: "wrap" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", fontWeight: 600, color: "var(--gray-700)", cursor: "pointer" }}>
          <input
            type="radio"
            name="reverse-mode"
            checked={mode === "char"}
            onChange={() => setMode("char")}
          />
          Character-by-character
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", fontWeight: 600, color: "var(--gray-700)", cursor: "pointer" }}>
          <input
            type="radio"
            name="reverse-mode"
            checked={mode === "word"}
            onChange={() => setMode("word")}
          />
          Word-by-word
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", fontWeight: 600, color: "var(--gray-700)", cursor: "pointer" }}>
          <input
            type="radio"
            name="reverse-mode"
            checked={mode === "line"}
            onChange={() => setMode("line")}
          />
          Line-by-line
        </label>
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", marginBottom: "1.5rem" }}>
        <button className="btn btn-primary" onClick={handleReverse} disabled={!input}>
          🔄 Reverse Text
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Reversed Output</label>
          <pre
            className="tool-pre"
            style={{
              padding: "1rem",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-200)",
              borderRadius: "6px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              fontSize: "0.95rem",
              fontFamily: "monospace",
              color: "var(--gray-800)",
            }}
          >
            {output}
          </pre>
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Output
          </button>
        </div>
      )}
    </div>
  );
}
