"use client";
import React, { useState, useRef } from "react";

export default function ImageResizer() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [origRatio, setOrigRatio] = useState(1);
  const [resizedUrl, setResizedUrl] = useState("");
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
    const url = URL.createObjectURL(file);
    setPreview(url);

    const img = new Image();
    img.src = url;
    img.onload = () => {
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      setOrigRatio(img.naturalWidth / img.naturalHeight);
    };
    setResizedUrl("");
  };

  const handleWidthChange = (val: number) => {
    setWidth(val);
    if (lockRatio) {
      setHeight(Math.round(val / origRatio));
    }
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    if (lockRatio) {
      setWidth(Math.round(val * origRatio));
    }
  };

  const handleResize = () => {
    if (!image || width <= 0 || height <= 0) return;
    setLoading(true);

    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob((blob) => {
        if (blob) {
          setResizedUrl(URL.createObjectURL(blob));
        }
        setLoading(false);
      }, "image/png");
    };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!image ? (
        <div
          className="upload-zone"
          onClick={() => fileInputRef.current?.click()}
        >
          <span className="upload-zone__icon">↔️</span>
          <div className="upload-zone__title">Drag &amp; Drop Image to Resize</div>
          <div className="upload-zone__hint">Click to browse your computer</div>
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
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", alignItems: "center" }}>
            <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
              <img src={preview} alt="Original" style={{ maxHeight: "200px", objectFit: "contain" }} />
            </div>
            <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
              {resizedUrl ? (
                <img src={resizedUrl} alt="Resized" style={{ maxHeight: "200px", objectFit: "contain" }} />
              ) : (
                <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Preview of Resized Image</div>
              )}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr gap-4", gap: "1rem" }}>
            <div>
              <label className="tool-box__label">Width (px)</label>
              <input
                type="number"
                className="tool-input"
                value={width || ""}
                onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="tool-box__label">Height (px)</label>
              <input
                type="number"
                className="tool-input"
                value={height || ""}
                onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
              />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              id="lockRatio"
              checked={lockRatio}
              onChange={(e) => setLockRatio(e.target.checked)}
              style={{ width: "16px", height: "16px", accentColor: "var(--brand-primary)" }}
            />
            <label htmlFor="lockRatio" style={{ fontSize: "0.875rem", userSelect: "none" }}>Lock Aspect Ratio</label>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleResize}
              disabled={loading}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              {loading ? "Resizing..." : "↔️ Resize Image"}
            </button>
            {resizedUrl && (
              <a href={resizedUrl} download={`resized-${image.name}`} className="btn btn-secondary">
                💾 Download
              </a>
            )}
            <button
              onClick={() => { setImage(null); setPreview(""); setResizedUrl(""); }}
              className="btn btn-secondary"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
