"use client";
import React, { useState, useRef } from "react";

export default function PngToJpg() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [quality, setQuality] = useState(90);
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

      // Draw white background for JPG format
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      canvas.toBlob((blob) => {
        if (blob) {
          setResult(URL.createObjectURL(blob));
        }
        setLoading(false);
      }, "image/jpeg", quality / 100);
    };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!image ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">🔃</span>
          <div className="upload-zone__title">Drag &amp; Drop PNG Image</div>
          <div className="upload-zone__hint">Convert PNG to JPG instantly</div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png"
            style={{ display: "none" }}
          />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
              <img src={preview} alt="PNG Source" style={{ maxHeight: "200px", objectFit: "contain" }} />
            </div>
            <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
              {result ? (
                <img src={result} alt="JPG Output" style={{ maxHeight: "200px", objectFit: "contain" }} />
              ) : (
                <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>JPG Preview Output</div>
              )}
            </div>
          </div>

          <div>
            <label className="tool-box__label">Output JPEG Quality ({quality}%)</label>
            <input
              type="range"
              min="20"
              max="100"
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              style={{ width: "100%", accentColor: "var(--brand-primary)" }}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleConvert} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Converting..." : "🔃 Convert to JPG"}
            </button>
            {result && (
              <a href={result} download={`${image.name.replace(/\.[^/.]+$/, "")}.jpg`} className="btn btn-secondary">
                💾 Download JPG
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
