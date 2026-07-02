"use client";

import React, { useState } from "react";

export default function SvgToPng() {
  const [svgInput, setSvgInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [pngUrl, setPngUrl] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSvgInput(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleConvert = () => {
    if (!svgInput.trim()) return;
    setIsProcessing(true);
    setPngUrl("");

    try {
      const svgBlob = new Blob([svgInput], { type: "image/svg+xml;charset=utf-8" });
      const URL = window.URL || window.webkitURL || window;
      const blobUrl = URL.createObjectURL(svgBlob);

      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.width || 800; // fallback width
        canvas.height = image.height || 800; // fallback height
        
        const context = canvas.getContext("2d");
        if (context) {
          context.drawImage(image, 0, 0);
          const pngData = canvas.toDataURL("image/png");
          setPngUrl(pngData);
        }
        URL.revokeObjectURL(blobUrl);
        setIsProcessing(false);
      };

      image.onerror = () => {
        alert("Failed to render SVG. Please ensure the code is valid.");
        setIsProcessing(false);
      };

      image.src = blobUrl;
    } catch (err) {
      console.error(err);
      alert("Error converting SVG to PNG.");
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setSvgInput("");
    setPngUrl("");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Upload SVG File or Paste SVG XML Code</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div className="upload-zone" onClick={() => document.getElementById("svg-file-input")?.click()} style={{ padding: "20px 10px" }}>
            <div className="upload-zone__icon">📤</div>
            <div className="upload-zone__title">Click to select an SVG file</div>
            <input
              id="svg-file-input"
              type="file"
              accept=".svg"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          <textarea
            className="tool-textarea"
            value={svgInput}
            onChange={(e) => setSvgInput(e.target.value)}
            placeholder="Or paste your raw <svg>...</svg> XML code here..."
            style={{ minHeight: "150px" }}
          />
        </div>
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", marginBottom: "1.5rem" }}>
        <button className="btn btn-primary" onClick={handleConvert} disabled={!svgInput || isProcessing}>
          {isProcessing ? "Converting..." : "🎨 Convert to PNG"}
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {pngUrl && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem", textAlign: "center" }}>
          <label className="tool-box__label" style={{ textAlign: "left" }}>PNG Output Preview</label>
          <div style={{ display: "inline-block", padding: "10px", border: "1px solid var(--gray-200)", borderRadius: "6px", background: "#fff", marginBottom: "1rem" }}>
            <img src={pngUrl} alt="Converted PNG" style={{ maxWidth: "100%", maxHeight: "250px", objectFit: "contain" }} />
          </div>
          <div>
            <a href={pngUrl} download="converted-image.png" className="btn btn-primary" style={{ display: "inline-flex", minWidth: "200px" }}>
              💾 Download PNG Image
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
