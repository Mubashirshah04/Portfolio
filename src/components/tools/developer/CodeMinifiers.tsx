"use client";

import React, { useState } from "react";

export default function CodeMinifiers() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"js" | "css" | "html">("js");

  const minifyJs = (code: string) => {
    return code
      .replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm, "$1") // remove comments
      .replace(/\s+/g, " ") // collapse spacing
      .replace(/\s*([\{\};=\(\)\+\-\*\/])\s*/g, "$1") // collapse symbols spacing
      .trim();
  };

  const minifyCss = (code: string) => {
    return code
      .replace(/\/\*[\s\S]*?\*\//g, "") // remove comments
      .replace(/\s+/g, " ") // collapse spacing
      .replace(/\s*([\{\};:,])\s*/g, "$1")
      .trim();
  };

  const minifyHtml = (code: string) => {
    return code
      .replace(/<!--[\s\S]*?-->/g, "") // remove comments
      .replace(/\s+/g, " ") // collapse spacing
      .replace(/>\s+</g, "><")
      .trim();
  };

  const handleMinify = () => {
    if (!input.trim()) return;
    let res = "";
    if (mode === "js") res = minifyJs(input);
    else if (mode === "css") res = minifyCss(input);
    else if (mode === "html") res = minifyHtml(input);
    setOutput(res);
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
      <div className="tool-options" style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
        <button className={`btn ${mode === "js" ? "btn-primary" : "btn-secondary"}`} onClick={() => setMode("js")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          JS Minifier
        </button>
        <button className={`btn ${mode === "css" ? "btn-primary" : "btn-secondary"}`} onClick={() => setMode("css")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          CSS Minifier
        </button>
        <button className={`btn ${mode === "html" ? "btn-primary" : "btn-secondary"}`} onClick={() => setMode("html")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          HTML Minifier
        </button>
      </div>

      <div className="tool-box__group">
        <label className="tool-box__label">Enter raw code to minify</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Paste your verbose ${mode.toUpperCase()} code here...`}
          style={{ minHeight: "150px", fontFamily: "monospace", fontSize: "0.9rem" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", margin: "1rem 0" }}>
        <button className="btn btn-primary" onClick={handleMinify} disabled={!input}>
          ⚡ Minify Code
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Minified Result</label>
          <pre
            className="tool-pre"
            style={{
              padding: "1rem",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-200)",
              borderRadius: "6px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              fontSize: "0.9rem",
              fontFamily: "monospace",
              color: "var(--gray-800)",
            }}
          >
            {output}
          </pre>
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Minified Code
          </button>
        </div>
      )}
    </div>
  );
}
