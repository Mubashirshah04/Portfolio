"use client";

import React, { useState } from "react";

export default function TextToBinary() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleEncode = () => {
    if (!input) return;
    const res = input
      .split("")
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
    setOutput(res);
  };

  const handleDecode = () => {
    if (!input) return;
    try {
      const cleanInput = input.replace(/\s+/g, "");
      const bytes = cleanInput.match(/.{1,8}/g);
      if (!bytes) throw new Error("Invalid Binary");
      
      const res = bytes
        .map((byte) => String.fromCharCode(parseInt(byte, 2)))
        .join("");
      setOutput(res);
    } catch (e) {
      alert("Invalid binary string. Ensure it only contains 0s and 1s.");
    }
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
        <label className="tool-box__label">Input Text or Binary Code</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text (e.g. Hello) to convert to binary, or binary bytes (e.g. 01001000 01100101) to decode."
          style={{ minHeight: "120px" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", margin: "1rem 0" }}>
        <button className="btn btn-primary" onClick={handleEncode} disabled={!input}>
          ➡ Encode to Binary
        </button>
        <button className="btn btn-primary" onClick={handleDecode} disabled={!input}>
          ⬅ Decode to Text
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Result Output</label>
          <pre
            className="tool-pre"
            style={{
              padding: "1rem",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-200)",
              borderRadius: "6px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              fontSize: "1.05rem",
              fontFamily: "monospace",
              color: "var(--gray-800)",
            }}
          >
            {output}
          </pre>
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Result
          </button>
        </div>
      )}
    </div>
  );
}
