"use client";
import React, { useState, useRef } from "react";
import { PDFDocument, degrees } from "pdf-lib";

export default function RotatePdf() {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = useState(90); // 90, 180, 270
  const [loading, setLoading] = useState(false);
  const [resultUrl, setResultUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected && selected.length > 0) {
      setFile(selected[0]);
      setResultUrl("");
    }
  };

  const handleRotate = async () => {
    if (!file) return;
    setLoading(true);

    try {
      const fileBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBuffer);
      const pages = pdfDoc.getPages();

      for (const page of pages) {
        const rotationAngle = page.getRotation().angle;
        page.setRotation(degrees((rotationAngle + angle) % 360));
      }

      const rotatedBytes = await pdfDoc.save();
      const blob = new Blob([rotatedBytes as any], { type: "application/pdf" });
      setResultUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      alert("Failed to rotate PDF document pages.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!file ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">🔄</span>
          <div className="upload-zone__title">Select PDF Document to Rotate</div>
          <div className="upload-zone__hint">Rotate all pages by 90, 180, or 270 degrees</div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="application/pdf"
            style={{ display: "none" }}
          />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div 
            style={{ 
              padding: "1rem", 
              backgroundColor: "var(--bg-secondary)", 
              border: "1.5px solid var(--border-color)", 
              borderRadius: "var(--radius-md)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>📄 {file.name}</span>
            <button onClick={() => { setFile(null); setResultUrl(""); }} style={{ border: "none", background: "transparent", color: "var(--brand-danger)", cursor: "pointer", fontWeight: 700 }}>✕ Remove</button>
          </div>

          <div>
            <label className="tool-box__label">Rotation Angle</label>
            <select className="tool-select" value={angle} onChange={(e) => setAngle(parseInt(e.target.value))} style={{ width: "100%" }}>
              <option value="90">90° Clockwise</option>
              <option value="180">180° Inverted</option>
              <option value="270">270° Counter-Clockwise</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleRotate} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Rotating PDF..." : "🔄 Rotate PDF Pages"}
            </button>
            {resultUrl && (
              <a href={resultUrl} download={`rotated-${file.name}`} className="btn btn-secondary">
                💾 Download PDF
              </a>
            )}
            <button onClick={() => { setFile(null); setResultUrl(""); }} className="btn btn-secondary">Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}
