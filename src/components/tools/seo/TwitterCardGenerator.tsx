"use client";

import React, { useState } from "react";

export default function TwitterCardGenerator() {
  const [cardType, setCardType] = useState("summary_large_image");
  const [site, setSite] = useState("@shahinsights");
  const [title, setTitle] = useState("Awesome Title");
  const [description, setDescription] = useState("Awesome Description");
  const [image, setImage] = useState("https://shahinsights.com/logo.png");
  const [output, setOutput] = useState("");

  const handleGenerate = () => {
    const meta = `<!-- Twitter Card Tags -->
<meta name="twitter:card" content="${cardType}" />
<meta name="twitter:site" content="${site}" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />
<meta name="twitter:image" content="${image}" />`;
    setOutput(meta);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setSite("");
    setTitle("");
    setDescription("");
    setImage("");
    setOutput("");
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "2rem", alignItems: "start" }}>
      {/* Inputs Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Card Type</label>
          <select
            className="tool-select"
            value={cardType}
            onChange={(e) => setCardType(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            <option value="summary">Summary Card</option>
            <option value="summary_large_image">Summary Card with Large Image</option>
            <option value="app">App Card</option>
            <option value="player">Player Card</option>
          </select>
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Twitter Account Handle</label>
          <input
            type="text"
            className="tool-input"
            value={site}
            onChange={(e) => setSite(e.target.value)}
            placeholder="@username"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Content Title</label>
          <input
            type="text"
            className="tool-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Article title here..."
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Content Description</label>
          <textarea
            className="tool-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description of the article..."
            style={{ minHeight: "80px" }}
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Image URL</label>
          <input
            type="text"
            className="tool-input"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/image.png"
          />
        </div>

        <div className="tool-actions" style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
          <button className="btn btn-primary" onClick={handleGenerate} style={{ flexGrow: 1 }}>
            ⚡ Generate Meta Tags
          </button>
          <button className="btn btn-secondary" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>

      {/* Visual Preview / Code Output Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        
        {/* Twitter Post Card Preview */}
        <div style={{ border: "1px solid #e1e8ed", borderRadius: "14px", overflow: "hidden", background: "#fff" }}>
          {image && (
            <div style={{ width: "100%", height: "160px", overflow: "hidden", borderBottom: "1px solid #e1e8ed" }}>
              <img src={image} alt="Twitter card preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
          )}
          <div style={{ padding: "12px 16px" }}>
            <div style={{ fontSize: "0.75rem", color: "#8899a6", textTransform: "uppercase" }}>{site || "@username"}</div>
            <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#1c2022", marginTop: "4px" }}>{title || "Content Title"}</div>
            <p style={{ fontSize: "0.85rem", color: "#657786", marginTop: "4px", lineHeight: 1.4 }}>{description || "Content description will appear here..."}</p>
          </div>
        </div>

        {/* Code Output Block */}
        {output && (
          <div className="tool-box__group">
            <label className="tool-box__label">Generated HTML tags</label>
            <pre
              className="tool-pre"
              style={{
                padding: "1rem",
                background: "var(--gray-50)",
                border: "1px solid var(--gray-200)",
                borderRadius: "6px",
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                fontSize: "0.85rem",
                fontFamily: "monospace",
                color: "var(--gray-800)",
              }}
            >
              {output}
            </pre>
            <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
              📋 Copy Tags
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
