"use client";
import React, { useState, useRef } from "react";

export default function ImageCropper() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [aspectRatio, setAspectRatio] = useState("1:1");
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

  const handleCrop = () => {
    if (!image) return;
    setLoading(true);

    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Simple crop demo based on select aspect ratios:
      let targetWidth = img.naturalWidth;
      let targetHeight = img.naturalHeight;

      if (aspectRatio === "1:1") {
        const size = Math.min(img.naturalWidth, img.naturalHeight);
        canvas.width = size;
        canvas.height = size;
        const xOffset = (img.naturalWidth - size) / 2;
        const yOffset = (img.naturalHeight - size) / 2;
        ctx.drawImage(img, xOffset, yOffset, size, size, 0, 0, size, size);
      } else if (aspectRatio === "16:9") {
        targetHeight = Math.round((img.naturalWidth * 9) / 16);
        if (targetHeight > img.naturalHeight) {
          targetHeight = img.naturalHeight;
          targetWidth = Math.round((img.naturalHeight * 16) / 9);
        }
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const xOffset = (img.naturalWidth - targetWidth) / 2;
        const yOffset = (img.naturalHeight - targetHeight) / 2;
        ctx.drawImage(img, xOffset, yOffset, targetWidth, targetHeight, 0, 0, targetWidth, targetHeight);
      } else if (aspectRatio === "4:3") {
        targetHeight = Math.round((img.naturalWidth * 3) / 4);
        if (targetHeight > img.naturalHeight) {
          targetHeight = img.naturalHeight;
          targetWidth = Math.round((img.naturalHeight * 4) / 3);
        }
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const xOffset = (img.naturalWidth - targetWidth) / 2;
        const yOffset = (img.naturalHeight - targetHeight) / 2;
        ctx.drawImage(img, xOffset, yOffset, targetWidth, targetHeight, 0, 0, targetWidth, targetHeight);
      } else {
        // Freeform / Custom (just copy full size)
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);
      }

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
          <span className="upload-zone__icon">✂️</span>
          <div className="upload-zone__title">Drag &amp; Drop Image to Crop</div>
          <div className="upload-zone__hint">Supports standard image ratios</div>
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
              <label className="tool-box__label">Aspect Ratio Presets</label>
              <select className="tool-select" value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)} style={{ width: "100%", marginBottom: "1rem" }}>
                <option value="1:1">Square (1:1)</option>
                <option value="16:9">Widescreen (16:9)</option>
                <option value="4:3">Standard (4:3)</option>
                <option value="custom">Free / Original</option>
              </select>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                Note: Interactive center-point crop logic will automatically center-extract matching bounding boxes.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                <img src={preview} alt="Source" style={{ maxHeight: "150px", objectFit: "contain" }} />
              </div>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                {result ? (
                  <img src={result} alt="Cropped" style={{ maxHeight: "150px", objectFit: "contain" }} />
                ) : (
                  <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Cropped Bounding Box</div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleCrop} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Cropping..." : "✂️ Crop Image"}
            </button>
            {result && (
              <a href={result} download={`cropped-${image.name}`} className="btn btn-secondary">
                💾 Download Bounded Image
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
