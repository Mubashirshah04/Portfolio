"use client";
import React, { useState, useRef } from "react";

export default function JpgToPng() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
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
      ctx.drawImage(img, 0, 0);

      canvas.toBlob((blob) => {
        if (blob) {
          setResult(URL.createObjectURL(blob));
        }
        setLoading(false);
      }, "image/png");
    };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!image ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">🔃</span>
          <div className="upload-zone__title">Drag &amp; Drop JPG Image</div>
          <div className="upload-zone__hint">Convert JPG to lossless PNG format</div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/jpeg,image/jpg"
            style={{ display: "none" }}
          />
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
              <img src={preview} alt="JPG Source" style={{ maxHeight: "200px", objectFit: "contain" }} />
            </div>
            <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
              {result ? (
                <img src={result} alt="PNG Output" style={{ maxHeight: "200px", objectFit: "contain" }} />
              ) : (
                <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>PNG Preview Output</div>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleConvert} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Converting..." : "🔃 Convert to PNG"}
            </button>
            {result && (
              <a href={result} download={`${image.name.replace(/\.[^/.]+$/, "")}.png`} className="btn btn-secondary">
                💾 Download PNG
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
