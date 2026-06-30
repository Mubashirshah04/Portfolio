"use client";
import React, { useState, useRef } from "react";

export default function ImageCompressor() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [quality, setQuality] = useState(80);
  const [loading, setLoading] = useState(false);
  const [compressedUrl, setCompressedUrl] = useState("");
  const [origSize, setOrigSize] = useState("");
  const [newSize, setNewSize] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      loadImg(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      loadImg(files[0]);
    }
  };

  const loadImg = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setImage(file);
    setOrigSize(formatSize(file.size));
    setPreview(URL.createObjectURL(file));
    setCompressedUrl("");
    setNewSize("");
  };

  const handleCompress = () => {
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

      // Compress to output format
      canvas.toBlob(
        (blob) => {
          if (blob) {
            setCompressedUrl(URL.createObjectURL(blob));
            setNewSize(formatSize(blob.size));
          }
          setLoading(false);
        },
        "image/jpeg",
        quality / 100
      );
    };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!image ? (
        <div
          className="upload-zone"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <span className="upload-zone__icon">🖼️</span>
          <div className="upload-zone__title">Drag &amp; Drop Image Here</div>
          <div className="upload-zone__hint">Supports JPG, PNG, WebP up to 15MB</div>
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
            <div style={{ position: "relative", minHeight: "150px", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)" }}>
              <img src={preview} alt="Original Preview" style={{ maxHeight: "200px", objectFit: "contain" }} />
              <div style={{ position: "absolute", bottom: "8px", left: "8px", padding: "2px 8px", backgroundColor: "rgba(0,0,0,0.6)", color: "#fff", fontSize: "0.75rem", borderRadius: "4px" }}>
                Original: {origSize}
              </div>
            </div>
            {compressedUrl ? (
              <div style={{ position: "relative", minHeight: "150px", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)" }}>
                <img src={compressedUrl} alt="Compressed Preview" style={{ maxHeight: "200px", objectFit: "contain" }} />
                <div style={{ position: "absolute", bottom: "8px", left: "8px", padding: "2px 8px", backgroundColor: "var(--brand-success)", color: "#fff", fontSize: "0.75rem", borderRadius: "4px" }}>
                  Compressed: {newSize}
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed var(--border-color)", borderRadius: "var(--radius-md)", minHeight: "150px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                Ready to Compress
              </div>
            )}
          </div>

          <div>
            <label className="tool-box__label">Compression Quality ({quality}%)</label>
            <input
              type="range"
              min="10"
              max="100"
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              style={{ width: "100%", accentColor: "var(--brand-primary)" }}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleCompress}
              disabled={loading}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              {loading ? "Compressing Image..." : "🗜️ Compress Image"}
            </button>
            {compressedUrl && (
              <a
                href={compressedUrl}
                download={`compressed-${image.name}`}
                className="btn btn-secondary"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                💾 Download
              </a>
            )}
            <button
              onClick={() => { setImage(null); setPreview(""); setCompressedUrl(""); }}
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
