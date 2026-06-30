"use client";
import React, { useState } from "react";

export default function OpenGraphGenerator() {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    const ogTags = `<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="${url || "http://localhost:3000"}">
<meta property="og:title" content="${title || "Shah Insights"}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${image || "http://localhost:3000/og-image.png"}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${url || "http://localhost:3000"}">
<meta property="twitter:title" content="${title || "Shah Insights"}">
<meta property="twitter:description" content="${desc}">
<meta property="twitter:image" content="${image || "http://localhost:3000/og-image.png"}">`;

    setResult(ogTags);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Page Canonical URL</label>
          <input
            type="text"
            className="tool-input"
            placeholder="e.g. https://yoursite.com/page"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div>
          <label className="tool-box__label">Social Share Title</label>
          <input
            type="text"
            className="tool-input"
            placeholder="e.g. My Website Home Page"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="tool-box__label">Share Banner Image URL</label>
        <input
          type="text"
          className="tool-input"
          placeholder="e.g. https://yoursite.com/images/og.png"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>

      <div>
        <label className="tool-box__label">Short Description</label>
        <textarea
          className="tool-textarea"
          placeholder="Enter a brief, engaging description for social platform displays..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={{ minHeight: "80px" }}
        />
      </div>

      <div>
        <button onClick={handleGenerate} className="btn btn-primary" style={{ width: "100%" }}>
          📱 Generate Open Graph Tags
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Generated OG Header Code</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
            style={{ minHeight: "180px", fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Code
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
