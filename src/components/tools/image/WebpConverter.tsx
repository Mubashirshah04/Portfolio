"use client";
import React, { useState, useRef } from "react";

export default function WebpConverter() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [format, setFormat] = useState("webp");
  const [quality, setQuality] = useState(85);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      loadImg(files[0]);
    }
  };

  const loadImg = (file: File) => {
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult("");
  };

  const handleConvert = () => {
    if (!image) return;
    setLoading(true);

    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      if (format === "jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);

      const mimeType = format === "webp" ? "image/webp" : format === "png" ? "image/png" : "image/jpeg";

      canvas.toBlob((blob) => {
        if (blob) {
          setResult(URL.createObjectURL(blob));
        }
        setLoading(false);
      }, mimeType, quality / 100);
    };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!image ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">🖼️</span>
          <div className="upload-zone__title">Select Image to Convert</div>
          <div className="upload-zone__hint">Supports WebP, PNG, JPG, GIF</div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            style={{ display: "none" }}
          />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "1rem" }}>
            <div>
              <label className="tool-box__label">Convert To Format</label>
              <select className="tool-select" value={format} onChange={(e) => setFormat(e.target.value)} style={{ width: "100%", marginBottom: "1rem" }}>
                <option value="webp">⚡ WebP (Smallest File Size)</option>
                <option value="png">🖼️ PNG (Lossless Quality)</option>
                <option value="jpeg">📷 JPG (Standard Image)</option>
              </select>

              {format !== "png" && (
                <div>
                  <label className="tool-box__label">Quality ({quality}%)</label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={quality}
                    onChange={(e) => setQuality(parseInt(e.target.value))}
                    style={{ width: "100%", accentColor: "var(--brand-primary)" }}
                  />
                </div>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                <img src={preview} alt="Source" style={{ maxHeight: "150px", objectFit: "contain" }} />
              </div>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                {result ? (
                  <img src={result} alt="Converted" style={{ maxHeight: "150px", objectFit: "contain" }} />
                ) : (
                  <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Converted Preview</div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleConvert} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Converting..." : "⚙️ Convert Image"}
            </button>
            {result && (
              <a href={result} download={`${image.name.replace(/\.[^/.]+$/, "")}.${format}`} className="btn btn-secondary">
                💾 Download File
              </a>
            )}
            <button onClick={() => { setImage(null); setPreview(""); setResult(""); }} className="btn btn-secondary">
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
