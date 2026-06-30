"use client";
import React, { useState } from "react";

export default function MetaTagGenerator() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [robots, setRobots] = useState("index, follow");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    const meta = `<!-- HTML Meta Tags -->
<title>${title || "Shah Insights"}</title>
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<meta name="robots" content="${robots}">

<!-- Google / Search Engine Tags -->
<meta itemprop="name" content="${title || "Shah Insights"}">
<meta itemprop="description" content="${description}">

<!-- Facebook Meta Tags -->
<meta property="og:type" content="website">
<meta property="og:title" content="${title || "Shah Insights"}">
<meta property="og:description" content="${description}">

<!-- Twitter Meta Tags -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title || "Shah Insights"}">
<meta name="twitter:description" content="${description}">`;

    setResult(meta);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Site Title</label>
          <input
            type="text"
            className="tool-input"
            placeholder="e.g. Shah Insights — Free Web Tools"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label className="tool-box__label">Robots Indexing</label>
          <select className="tool-select" value={robots} onChange={(e) => setRobots(e.target.value)} style={{ width: "100%" }}>
            <option value="index, follow">Index, Follow (Standard)</option>
            <option value="noindex, nofollow">Noindex, Nofollow (Private)</option>
            <option value="index, nofollow">Index, Nofollow</option>
            <option value="noindex, follow">Noindex, Follow</option>
          </select>
        </div>
      </div>

      <div>
        <label className="tool-box__label">Meta Description</label>
        <textarea
          className="tool-textarea"
          placeholder="Brief summary of your web page content (recommended: 150-160 characters)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ minHeight: "80px" }}
        />
      </div>

      <div>
        <label className="tool-box__label">Target Keywords (comma-separated)</label>
        <input
          type="text"
          className="tool-input"
          placeholder="e.g. tools, free, converters, ai writer"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
        />
      </div>

      <div>
        <button onClick={handleGenerate} className="btn btn-primary" style={{ width: "100%" }}>
          🏷️ Generate Meta Tags
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Generated HTML Code</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
            style={{ minHeight: "200px", fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy HTML Tags
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
