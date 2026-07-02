"use client";

import React, { useState, useRef } from "react";
import * as pdfjs from "pdfjs-dist";
import JSZip from "jszip";

// Configure pdfjs worker source safely
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PdfToZip() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected && selected.length > 0) {
      setFile(selected[0]);
      setProgress("");
    }
  };

  const handleConvertAndZip = async () => {
    if (!file) return;
    setLoading(true);
    setProgress("Loading PDF...");

    try {
      const fileBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: fileBuffer }).promise;
      const totalPages = pdf.numPages;
      const zip = new JSZip();

      for (let i = 1; i <= totalPages; i++) {
        setProgress(`Rendering page ${i} of ${totalPages}...`);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 }); // high quality 2x scale
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (ctx) {
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;

          // Convert canvas to blob and add to ZIP
          const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob((b) => resolve(b), "image/png")
          );
          if (blob) {
            zip.file(`page-${i}.png`, blob);
          }
        }
      }

      setProgress("Packaging files into ZIP...");
      const zipBlob = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(zipBlob);
      link.download = `${file.name.replace(/\.[^/.]+$/, "")}-pages.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setProgress("Done!");
    } catch (err) {
      console.error(err);
      alert("Failed to convert PDF to ZIP. Ensure the file is not protected.");
      setProgress("Error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Select PDF Document</label>
        {!file ? (
          <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
            <span className="upload-zone__icon">🗜️</span>
            <div className="upload-zone__title">Click to choose PDF file</div>
            <div className="upload-zone__hint">Extract pages and download them in a single ZIP folder</div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="application/pdf"
              style={{ display: "none" }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div 
              style={{ 
                padding: "1rem", 
                backgroundColor: "var(--gray-50)", 
                border: "1px solid var(--gray-200)", 
                borderRadius: "6px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <span style={{ fontSize: "0.9rem", color: "var(--gray-800)", fontWeight: 600 }}>
                📄 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </span>
              <button 
                onClick={() => { setFile(null); setProgress(""); }} 
                style={{ border: "none", background: "transparent", color: "#ef4444", cursor: "pointer", fontWeight: 700 }}
              >
                ✕ Remove
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <button onClick={handleConvertAndZip} disabled={loading} className="btn btn-primary" style={{ width: "100%" }}>
                {loading ? "Processing..." : "📦 Convert PDF Pages to ZIP"}
              </button>
            </div>

            {progress && (
              <div style={{ padding: "10px", background: "var(--gray-50)", borderRadius: "6px", border: "1px solid var(--gray-200)", textAlign: "center", fontSize: "0.85rem", color: "var(--gray-600)", fontWeight: 600 }}>
                {progress}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
