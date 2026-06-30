"use client";
import React, { useState } from "react";
import { marked } from "marked";

export default function MarkdownPreview() {
  const [text, setText] = useState("# Hello World\n\nThis is a **Markdown Preview** tool.\n\n- Free\n- Secure\n- Client-Side");
  const [html, setHtml] = useState("");

  const handlePreview = async () => {
    try {
      const parsed = await marked.parse(text);
      setHtml(parsed);
    } catch {
      alert("Failed to parse markdown text.");
    }
  };

  React.useEffect(() => {
    handlePreview();
  }, [text]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <div>
          <label className="tool-box__label">Markdown Source Code</label>
          <textarea
            className="tool-textarea"
            placeholder="Type your markdown here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ minHeight: "300px", fontFamily: "monospace" }}
          />
        </div>

        <div>
          <label className="tool-box__label">Live HTML Preview</label>
          <div 
            dangerouslySetInnerHTML={{ __html: html }}
            style={{ 
              padding: "1rem", 
              backgroundColor: "var(--bg-secondary)", 
              border: "1.5px solid var(--border-color)", 
              borderRadius: "var(--radius-md)", 
              minHeight: "300px", 
              overflowY: "auto",
              fontFamily: "var(--font-inter)",
              color: "var(--text-primary)"
            }}
            className="markdown-body"
          />
        </div>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => navigator.clipboard.writeText(html)} className="btn btn-secondary" style={{ flex: 1 }}>
          📋 Copy Rendered HTML Output
        </button>
        <button onClick={() => { setText(""); setHtml(""); }} className="btn btn-secondary">
          Clear
        </button>
      </div>
    </div>
  );
}
