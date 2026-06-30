"use client";
import React, { useState, useRef } from "react";
import * as pdfjs from "pdfjs-dist";

// Configure pdfjs worker source safely
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PdfToImage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected && selected.length > 0) {
      setFile(selected[0]);
      setImages([]);
    }
  };

  const handleConvert = async () => {
    if (!file) return;
    setLoading(true);
    setImages([]);

    try {
      const fileBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: fileBuffer }).promise;
      const totalPages = pdf.numPages;
      const urls: string[] = [];

      for (let i = 1; i <= totalPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (ctx) {
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          urls.push(canvas.toDataURL("image/png"));
        }
      }

      setImages(urls);
    } catch (err) {
      console.error(err);
      alert("Failed to render PDF document pages. Ensure file is not password protected.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!file ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">🖼️</span>
          <div className="upload-zone__title">Select PDF Document to Convert</div>
          <div className="upload-zone__hint">Convert pages to PNG image files</div>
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
              backgroundColor: "var(--bg-secondary)", 
              border: "1.5px solid var(--border-color)", 
              borderRadius: "var(--radius-md)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <span>📄 {file.name}</span>
            <button onClick={() => { setFile(null); setImages([]); }} style={{ border: "none", background: "transparent", color: "var(--brand-danger)", cursor: "pointer", fontWeight: 700 }}>✕ Remove</button>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleConvert} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Generating images..." : "📸 Convert Pages to PNG Images"}
            </button>
            <button onClick={() => { setFile(null); setImages([]); }} className="btn btn-secondary">Reset</button>
          </div>

          {images.length > 0 && (
            <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
              <label className="tool-box__label">Converted Pages Preview ({images.length} pages)</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem" }}>
                {images.map((url, idx) => (
                  <div key={idx} style={{ border: "1px solid var(--border-color)", borderRadius: "8px", overflow: "hidden", display: "flex", flexDirection: "column", gap: "0.5rem", padding: "0.5rem", backgroundColor: "var(--bg-secondary)" }}>
                    <img src={url} alt={`Page ${idx + 1}`} style={{ width: "100%", height: "auto", border: "1px solid var(--border-color)" }} />
                    <a href={url} download={`page-${idx + 1}.png`} className="btn btn-secondary btn-sm" style={{ width: "100%", justifyContent: "center" }}>
                      💾 Download Page {idx + 1}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
