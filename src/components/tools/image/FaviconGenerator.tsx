"use client";

import React, { useState, useRef, useEffect } from "react";

export default function FaviconGenerator() {
  const [text, setText] = useState("S");
  const [bgType, setBgType] = useState<"circle" | "rounded" | "square">("circle");
  const [bgColor, setBgColor] = useState("#3b82f6");
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(64);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawFavicon = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, 128, 128);

    // Draw Background
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    if (bgType === "circle") {
      ctx.arc(64, 64, 64, 0, Math.PI * 2);
    } else if (bgType === "rounded") {
      const radius = 24;
      ctx.moveTo(radius, 0);
      ctx.arcTo(128, 0, 128, 128, radius);
      ctx.arcTo(128, 128, 0, 128, radius);
      ctx.arcTo(0, 128, 0, 0, radius);
      ctx.arcTo(0, 0, 128, 0, radius);
    } else {
      ctx.rect(0, 0, 128, 128);
    }
    ctx.fill();

    // Draw Text
    ctx.fillStyle = textColor;
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.slice(0, 2), 64, 66); // fits 1 or 2 characters
  };

  useEffect(() => {
    drawFavicon();
  }, [text, bgType, bgColor, textColor, fontSize]);

  const handleDownload = (format: "png" | "ico") => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (format === "png") {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = url;
      link.download = "favicon.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Direct ICO generation from canvas (32x32 size matching standard favicon)
      const icoCanvas = document.createElement("canvas");
      icoCanvas.width = 32;
      icoCanvas.height = 32;
      const icoCtx = icoCanvas.getContext("2d");
      if (icoCtx) {
        icoCtx.drawImage(canvas, 0, 0, 32, 32);
        icoCanvas.toBlob(async (pngBlob) => {
          if (!pngBlob) return;
          const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
          const icoBytes = new Uint8Array(22 + pngBytes.length);

          icoBytes[0] = 0; icoBytes[1] = 0;
          icoBytes[2] = 1; icoBytes[3] = 0;
          icoBytes[4] = 1; icoBytes[5] = 0;
          icoBytes[6] = 32; icoBytes[7] = 32;
          icoBytes[8] = 0; icoBytes[9] = 0;
          icoBytes[10] = 1; icoBytes[11] = 0;
          icoBytes[12] = 32; icoBytes[13] = 0;

          const size = pngBytes.length;
          icoBytes[14] = size & 0xff;
          icoBytes[15] = (size >> 8) & 0xff;
          icoBytes[16] = (size >> 16) & 0xff;
          icoBytes[17] = (size >> 24) & 0xff;
          icoBytes[18] = 22; icoBytes[19] = 0; icoBytes[20] = 0; icoBytes[21] = 0;
          icoBytes.set(pngBytes, 22);

          const blob = new Blob([icoBytes], { type: "image/x-icon" });
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.download = "favicon.ico";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }, "image/png");
      }
    }
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Configuration Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Favicon Text / Emoji</label>
          <input
            type="text"
            className="tool-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={4}
            placeholder="e.g. S or 🚀"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Background Shape</label>
          <select
            className="tool-select"
            value={bgType}
            onChange={(e) => setBgType(e.target.value as any)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            <option value="circle">Circle</option>
            <option value="rounded">Rounded Square</option>
            <option value="square">Square</option>
          </select>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="tool-box__group">
            <label className="tool-box__label">Background Color</label>
            <input
              type="color"
              className="tool-input"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              style={{ height: "42px", padding: "4px" }}
            />
          </div>
          <div className="tool-box__group">
            <label className="tool-box__label">Text Color</label>
            <input
              type="color"
              className="tool-input"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              style={{ height: "42px", padding: "4px" }}
            />
          </div>
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Font Size ({fontSize}px)</label>
          <input
            type="range"
            min="30"
            max="100"
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            style={{ width: "100%", accentColor: "var(--indigo-600)" }}
          />
        </div>
      </div>

      {/* Preview and Downloads Column */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", background: "var(--gray-50)", padding: "2rem", borderRadius: "8px", border: "1px solid var(--gray-200)" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "4px" }}>Favicon Live Preview</h3>
        
        {/* Canvas Frame */}
        <div style={{ padding: "10px", background: "#fff", borderRadius: "10px", border: "1px solid var(--gray-200)", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
          <canvas ref={canvasRef} width={128} height={128} style={{ width: "128px", height: "128px", display: "block" }} />
        </div>

        <div style={{ display: "flex", gap: "10px", width: "100%", flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={() => handleDownload("png")} style={{ flex: 1, minWidth: "140px" }}>
            📥 Download PNG
          </button>
          <button className="btn btn-secondary" onClick={() => handleDownload("ico")} style={{ flex: 1, minWidth: "140px" }}>
            📦 Download .ICO
          </button>
        </div>
      </div>
    </div>
  );
}
