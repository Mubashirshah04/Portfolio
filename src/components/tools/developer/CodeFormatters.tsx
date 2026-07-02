"use client";

import React, { useState } from "react";

export default function CodeFormatters() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"html" | "css" | "xml">("html");

  const formatHtmlXml = (text: string) => {
    let formatted = "";
    const reg = /(>)(<)(\/*)/g;
    let pad = 0;
    const cleanText = text.replace(reg, "$1\r\n$2$3");
    
    cleanText.split("\r\n").forEach((line) => {
      let indent = 0;
      if (line.match(/.+<\/\w[^>]*>$/)) {
        indent = 0;
      } else if (line.match(/^<\/\w/)) {
        if (pad !== 0) {
          pad -= 1;
        }
      } else if (line.match(/^<\w[^>]*[^\/]>$/)) {
        indent = 1;
      } else {
        indent = 0;
      }

      formatted += "  ".repeat(pad) + line + "\r\n";
      pad += indent;
    });

    return formatted.trim();
  };

  const formatCss = (text: string) => {
    return text
      .replace(/\s*([\{\};,])\s*/g, "$1") // strip whitespace
      .replace(/\{/g, " {\n  ")
      .replace(/\;/g, ";\n  ")
      .replace(/\s*\}\s*/g, "\n}\n\n")
      .replace(/\s*$/, "")
      .replace(/\n\s*\n/g, "\n")
      .split("\n")
      .map((line) => {
        if (line.trim() === "}") return "}";
        if (line.startsWith("  ") || line.startsWith("}") || line.includes("{")) return line;
        return "  " + line.trim();
      })
      .join("\n")
      .trim();
  };

  const handleFormat = () => {
    if (!input.trim()) return;
    let res = "";
    if (mode === "html" || mode === "xml") {
      res = formatHtmlXml(input);
    } else if (mode === "css") {
      res = formatCss(input);
    }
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
        <button className={`btn ${mode === "html" ? "btn-primary" : "btn-secondary"}`} onClick={() => setMode("html")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          HTML Formatter
        </button>
        <button className={`btn ${mode === "css" ? "btn-primary" : "btn-secondary"}`} onClick={() => setMode("css")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          CSS Formatter
        </button>
        <button className={`btn ${mode === "xml" ? "btn-primary" : "btn-secondary"}`} onClick={() => setMode("xml")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          XML Formatter
        </button>
      </div>

      <div className="tool-box__group">
        <label className="tool-box__label">Enter raw code to format</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Paste your minified or unformatted ${mode.toUpperCase()} code here...`}
          style={{ minHeight: "150px", fontFamily: "monospace", fontSize: "0.9rem" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", margin: "1rem 0" }}>
        <button className="btn btn-primary" onClick={handleFormat} disabled={!input}>
          ✨ Format Code
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Formatted Code</label>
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
            📋 Copy Code
          </button>
        </div>
      )}
    </div>
  );
}
