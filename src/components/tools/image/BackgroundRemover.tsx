"use client";
import React, { useState, useRef } from "react";

export default function BackgroundRemover() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [resultUrl, setResultUrl] = useState("");
  const [colorType, setColorType] = useState("white"); // white, black, custom
  const [customColor, setCustomColor] = useState("#ffffff");
  const [tolerance, setTolerance] = useState(30);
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
    setResultUrl("");
  };

  // Convert hex color to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 255, g: 255, b: 255 };
  };

  const handleRemoveBackground = () => {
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

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Target color to make transparent
      let targetR = 255;
      let targetG = 255;
      let targetB = 255;

      if (colorType === "white") {
        targetR = 255; targetG = 255; targetB = 255;
      } else if (colorType === "black") {
        targetR = 0; targetG = 0; targetB = 0;
      } else {
        const rgb = hexToRgb(customColor);
        targetR = rgb.r;
        targetG = rgb.g;
        targetB = rgb.b;
      }

      // Loop through all pixels (r, g, b, a)
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Check distance to target color
        const distance = Math.sqrt(
          Math.pow(r - targetR, 2) +
          Math.pow(g - targetG, 2) +
          Math.pow(b - targetB, 2)
        );

        // If within tolerance, make pixel transparent
        if (distance < tolerance) {
          data[i + 3] = 0; // alpha = 0
        }
      }

      ctx.putImageData(imgData, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) {
          setResultUrl(URL.createObjectURL(blob));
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
          <span className="upload-zone__icon">✂️</span>
          <div className="upload-zone__title">Drag &amp; Drop Photo Here</div>
          <div className="upload-zone__hint">Chroma Key &amp; Color Tolerance background remover</div>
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
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div>
              <label className="tool-box__label">Target Background Color</label>
              <select 
                className="tool-select" 
                value={colorType} 
                onChange={(e) => setColorType(e.target.value)} 
                style={{ width: "100%", marginBottom: "1rem" }}
              >
                <option value="white">⚪ Remove White Backgrounds</option>
                <option value="black">⚫ Remove Black Backgrounds</option>
                <option value="custom">🎨 Select Custom Color</option>
              </select>

              {colorType === "custom" && (
                <div style={{ marginBottom: "1rem" }}>
                  <label className="tool-box__label">Choose Color Hex</label>
                  <input
                    type="color"
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    style={{ width: "100%", height: "40px", border: "1px solid var(--border-color)", borderRadius: "6px", cursor: "pointer" }}
                  />
                </div>
              )}

              <div>
                <label className="tool-box__label">Color Tolerance ({tolerance})</label>
                <input
                  type="range"
                  min="5"
                  max="150"
                  value={tolerance}
                  onChange={(e) => setTolerance(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--brand-primary)" }}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                <img src={preview} alt="Original" style={{ maxHeight: "150px", objectFit: "contain" }} />
              </div>
              <div style={{ border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--bg-secondary)", minHeight: "150px" }}>
                {resultUrl ? (
                  <img src={resultUrl} alt="Output" style={{ maxHeight: "150px", objectFit: "contain", backgroundImage: "linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)", backgroundSize: "20px 20px" }} />
                ) : (
                  <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Transparent PNG Preview</div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleRemoveBackground}
              disabled={loading}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              {loading ? "Removing background..." : "✂️ Remove Background"}
            </button>
            {resultUrl && (
              <a href={resultUrl} download={`no-bg-${image.name.replace(/\.[^/.]+$/, "")}.png`} className="btn btn-secondary">
                💾 Download transparent PNG
              </a>
            )}
            <button
              onClick={() => { setImage(null); setPreview(""); setResultUrl(""); }}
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
