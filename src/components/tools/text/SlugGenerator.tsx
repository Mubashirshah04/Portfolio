"use client";
import React, { useState } from "react";

export default function SlugGenerator() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    if (!text.trim()) return;
    const slug = text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // Remove non-word chars
      .replace(/[\s_-]+/g, "-") // Replace spaces/underscores with single hyphen
      .replace(/^-+|-+$/g, ""); // Trim hyphens from ends
    setResult(slug);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Source Title / Heading Text</label>
        <input
          type="text"
          className="tool-input"
          placeholder="e.g. 10 Best Web Tools for Content Creators in 2026!"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div>
        <button onClick={handleGenerate} disabled={!text.trim()} className="btn btn-primary" style={{ width: "100%" }}>
          🔗 Generate URL Slug
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">SEO URL Slug Output</label>
          <input
            type="text"
            className="tool-input"
            readOnly
            value={result}
            style={{ fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Slug
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
