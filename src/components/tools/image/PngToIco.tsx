"use client";

import React, { useState } from "react";

export default function PngToIco() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const handleConvertToIco = async () => {
    if (!file) return;
    setIsProcessing(true);

    try {
      const image = new Image();
      image.src = previewUrl;
      await new Promise((resolve) => (image.onload = resolve));

      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.drawImage(image, 0, 0, 32, 32);
        
        // Export 32x32 PNG blob
        const pngBlob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/png")
        );

        if (!pngBlob) throw new Error("Canvas export failed");

        const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
        const icoLength = 22 + pngBytes.length;
        const icoBytes = new Uint8Array(icoLength);

        // --- ICO HEADER (6 bytes) ---
        icoBytes[0] = 0; icoBytes[1] = 0; // Reserved
        icoBytes[2] = 1; icoBytes[3] = 0; // Type (1 = ICO)
        icoBytes[4] = 1; icoBytes[5] = 0; // Count (1 image)

        // --- ICO DIRECTORY (16 bytes) ---
        icoBytes[6] = 32;                 // Width (32px)
        icoBytes[7] = 32;                 // Height (32px)
        icoBytes[8] = 0;                  // Color count
        icoBytes[9] = 0;                  // Reserved
        icoBytes[10] = 1; icoBytes[11] = 0; // Planes (1)
        icoBytes[12] = 32; icoBytes[13] = 0; // Bits per pixel (32bpp)

        // Size of image data (4 bytes)
        const size = pngBytes.length;
        icoBytes[14] = size & 0xff;
        icoBytes[15] = (size >> 8) & 0xff;
        icoBytes[16] = (size >> 16) & 0xff;
        icoBytes[17] = (size >> 24) & 0xff;

        // Offset of image data (4 bytes) - always 22 for single-image ICO
        icoBytes[18] = 22;
        icoBytes[19] = 0;
        icoBytes[20] = 0;
        icoBytes[21] = 0;

        // --- IMAGE DATA (PNG bytes) ---
        icoBytes.set(pngBytes, 22);

        // Download ICO blob
        const blob = new Blob([icoBytes], { type: "image/x-icon" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${file.name.replace(/\.[^/.]+$/, "")}.ico`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to convert image to ICO. Ensure it is a valid format.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreviewUrl("");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Choose image file (PNG / JPG / WebP)</label>
        {!file ? (
          <div className="upload-zone" onClick={() => document.getElementById("ico-file-input")?.click()}>
            <span className="upload-zone__icon">🎨</span>
            <div className="upload-zone__title">Click to select image file</div>
            <div className="upload-zone__hint">Convert any image into a favicon .ico format</div>
            <input
              id="ico-file-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", width: "100%", padding: "1rem", background: "var(--gray-50)", border: "1px solid var(--gray-200)", borderRadius: "6px" }}>
              <img src={previewUrl} alt="Preview" style={{ width: "64px", height: "64px", objectFit: "contain", border: "1px solid var(--gray-200)", borderRadius: "4px" }} />
              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--gray-800)" }}>{file.name}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", marginTop: "2px" }}>{(file.size / 1024).toFixed(1)} KB</div>
              </div>
              <button onClick={handleClear} style={{ background: "none", border: "none", color: "#ef4444", fontWeight: 700, cursor: "pointer" }}>✕ Remove</button>
            </div>

            <button className="btn btn-primary" onClick={handleConvertToIco} disabled={isProcessing} style={{ width: "100%" }}>
              {isProcessing ? "Generating ICO..." : "📦 Convert to Favicon .ico"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
