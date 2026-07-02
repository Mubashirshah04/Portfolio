"use client";

import React, { useState } from "react";

export default function SitemapGenerator() {
  const [urlsInput, setUrlsInput] = useState("");
  const [changefreq, setChangefreq] = useState("weekly");
  const [priority, setPriority] = useState("0.8");
  const [output, setOutput] = useState("");

  const handleGenerate = () => {
    const urls = urlsInput
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("http://") || line.startsWith("https://"));

    if (urls.length === 0) {
      alert("Please enter at least one valid URL starting with http:// or https://");
      return;
    }

    const dateStr = new Date().toISOString().split("T")[0];
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    
    urls.forEach((url) => {
      xml += `  <url>\n`;
      xml += `    <loc>${url}</loc>\n`;
      xml += `    <lastmod>${dateStr}</lastmod>\n`;
      xml += `    <changefreq>${changefreq}</changefreq>\n`;
      xml += `    <priority>${priority}</priority>\n`;
      xml += `  </url>\n`;
    });
    
    xml += `</urlset>`;
    setOutput(xml);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([output], { type: "application/xml" });
    element.href = URL.createObjectURL(file);
    element.download = "sitemap.xml";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleClear = () => {
    setUrlsInput("");
    setOutput("");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Enter website URLs (One per line)</label>
        <textarea
          className="tool-textarea"
          value={urlsInput}
          onChange={(e) => setUrlsInput(e.target.value)}
          placeholder="https://shahinsights.com&#10;https://shahinsights.com/tools/json-formatter&#10;https://shahinsights.com/about"
          style={{ minHeight: "150px" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Change Frequency</label>
          <select
            className="tool-select"
            value={changefreq}
            onChange={(e) => setChangefreq(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            <option value="always">Always</option>
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div className="tool-box__group">
          <label className="tool-box__label">Default Priority</label>
          <select
            className="tool-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            <option value="1.0">1.0 (Highest)</option>
            <option value="0.8">0.8 (High)</option>
            <option value="0.5">0.5 (Normal)</option>
            <option value="0.3">0.3 (Low)</option>
          </select>
        </div>
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", marginBottom: "1.5rem" }}>
        <button className="btn btn-primary" onClick={handleGenerate} disabled={!urlsInput}>
          ⚙️ Generate XML Sitemap
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Generated XML Sitemap</label>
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
          <button className="btn btn-primary" onClick={handleDownload} style={{ marginTop: "10px" }}>
            📥 Download sitemap.xml
          </button>
        </div>
      )}
    </div>
  );
}
