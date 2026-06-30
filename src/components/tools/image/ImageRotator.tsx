"use client";
import React, { useState, useRef } from "react";

export default function ImageRotator() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [rotation, setRotation] = useState(0); // 0, 90, 180, 270
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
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
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setResult("");
  };

  const handleApply = () => {
    if (!image) return;
    setLoading(true);

    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const angle = (rotation * Math.PI) / 180;
      const is90or270 = rotation === 90 || rotation === 270;

      const width = is90or270 ? img.naturalHeight : img.naturalWidth;
      const height = is90or270 ? img.naturalWidth : img.naturalHeight;

      canvas.width = width;
      canvas.height = height;

      // Translate context to center
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angle);

      // Flip scaling
      const scaleX = flipH ? -1 : 1;
      const scaleY = flipV ? -1 : 1;
      ctx.scale(scaleX, scaleY);

      // Draw image offset to center
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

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
          <span className="upload-zone__icon">🔄</span>
          <div className="upload-zone__title">Drag &amp; Drop Image to Transform</div>
          <div className="upload-zone__hint">Rotate, flip, or invert instantly</div>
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
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "1.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label className="tool-box__label">Rotation Angle</label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {[0, 90, 180, 270].map((deg) => (
                    <button
                      key={deg}
                      onClick={() => setRotation(deg)}
                      className={`btn ${rotation === deg ? "btn-primary" : "btn-secondary"}`}
                      style={{ flex: 1 }}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="tool-box__label">Mirror Flips</label>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <button
                    onClick={() => setFlipH(!flipH)}
                    className={`btn ${flipH ? "btn-primary" : "btn-secondary"}`}
                    style={{ flex: 1 }}
                  >
                    ↔️ Flip Horizontal
                  </button>
                  <button
                    onClick={() => setFlipV(!flipV)}
                    className={`btn ${flipV ? "btn-primary" : "btn-secondary"}`}
                    style={{ flex: 1 }}
                  >
                    ↕️ Flip Vertical
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                <img src={preview} alt="Source" style={{ maxHeight: "150px", objectFit: "contain" }} />
              </div>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                {result ? (
                  <img src={result} alt="Transformed" style={{ maxHeight: "150px", objectFit: "contain" }} />
                ) : (
                  <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Rotated Preview</div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleApply} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Applying..." : "🔄 Apply Transformations"}
            </button>
            {result && (
              <a href={result} download={`transformed-${image.name}`} className="btn btn-secondary">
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
