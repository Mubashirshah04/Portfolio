"use client";
import React, { useState } from "react";

export default function RobotsGenerator() {
  const [sitemap, setSitemap] = useState("");
  const [crawlDelay, setCrawlDelay] = useState("no-delay");
  const [allowAdmin, setAllowAdmin] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    let robots = `User-agent: *\n`;
    
    if (crawlDelay !== "no-delay") {
      robots += `Crawl-delay: ${crawlDelay}\n`;
    }

    if (!allowAdmin) {
      robots += `Disallow: /admin/\nDisallow: /api/\nDisallow: /login/\n`;
    }

    robots += `Allow: /\n`;

    if (sitemap.trim()) {
      robots += `\nSitemap: ${sitemap.trim()}\n`;
    }

    setResult(robots);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Sitemap Absolute URL</label>
          <input
            type="text"
            className="tool-input"
            placeholder="e.g. https://yoursite.com/sitemap.xml"
            value={sitemap}
            onChange={(e) => setSitemap(e.target.value)}
          />
        </div>
        <div>
          <label className="tool-box__label">Crawl Delay (bot speed limit)</label>
          <select className="tool-select" value={crawlDelay} onChange={(e) => setCrawlDelay(e.target.value)} style={{ width: "100%" }}>
            <option value="no-delay">No Delay (Default)</option>
            <option value="5">5 Seconds Delay</option>
            <option value="10">10 Seconds Delay</option>
          </select>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <input
          type="checkbox"
          id="allowAdmin"
          checked={allowAdmin}
          onChange={(e) => setAllowAdmin(e.target.checked)}
          style={{ width: "16px", height: "16px", accentColor: "var(--brand-primary)" }}
        />
        <label htmlFor="allowAdmin" style={{ fontSize: "0.875rem", userSelect: "none" }}>Allow search bots to index Admin pages</label>
      </div>

      <div>
        <button onClick={handleGenerate} className="btn btn-primary" style={{ width: "100%" }}>
          🤖 Generate Robots.txt File
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Robots.txt Output Code</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
            style={{ minHeight: "150px", fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Rules
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
