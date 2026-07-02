"use client";

import React, { useState } from "react";

export default function ExifRemover() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cleanedUrl, setCleanedUrl] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setCleanedUrl("");
    }
  };

  const handleRemoveExif = async () => {
    if (!file) return;
    setIsProcessing(true);

    try {
      const img = new Image();
      img.src = previewUrl;
      await new Promise((resolve) => (img.onload = resolve));

      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.drawImage(img, 0, 0);
        // Canvas export to JPEG natively removes all APP markers (EXIF headers)
        const format = file.type === "image/png" ? "image/png" : "image/jpeg";
        const cleanedData = canvas.toDataURL(format, 0.95);
        setCleanedUrl(cleanedData);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to remove EXIF data.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreviewUrl("");
    setCleanedUrl("");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Choose image file to sanitize</label>
        {!file ? (
          <div className="upload-zone" onClick={() => document.getElementById("exif-file-input")?.click()}>
            <span className="upload-zone__icon">🛡️</span>
            <div className="upload-zone__title">Click to select image file</div>
            <div className="upload-zone__hint">Strips camera, location, and device metadata from images</div>
            <input
              id="exif-file-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", width: "100%", padding: "1rem", background: "var(--gray-50)", border: "1px solid var(--gray-200)", borderRadius: "6px" }}>
              <img src={previewUrl} alt="Preview" style={{ width: "64px", height: "64px", objectFit: "contain", border: "1px solid var(--gray-200)", borderRadius: "4px" }} />
              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--gray-800)" }}>{file.name}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", marginTop: "2px" }}>{(file.size / 1024).toFixed(1)} KB</div>
              </div>
              <button onClick={handleClear} style={{ background: "none", border: "none", color: "#ef4444", fontWeight: 700, cursor: "pointer" }}>✕ Remove</button>
            </div>

            {!cleanedUrl ? (
              <button className="btn btn-primary" onClick={handleRemoveExif} disabled={isProcessing} style={{ width: "100%" }}>
                {isProcessing ? "Cleaning headers..." : "🛡️ Strip EXIF Metadata"}
              </button>
            ) : (
              <div style={{ textAlign: "center" }}>
                <div style={{ color: "#10b981", fontWeight: 700, fontSize: "0.95rem", marginBottom: "1rem" }}>
                  ✅ EXIF metadata successfully removed!
                </div>
                <a href={cleanedUrl} download={`clean-${file.name}`} className="btn btn-primary" style={{ display: "inline-flex", minWidth: "220px" }}>
                  💾 Download Sanitized Image
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
