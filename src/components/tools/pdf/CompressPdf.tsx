"use client";
import React, { useState, useRef } from "react";
import { PDFDocument } from "pdf-lib";

export default function CompressPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [resultUrl, setResultUrl] = useState("");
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected && selected.length > 0) {
      setFile(selected[0]);
      setOrigSize(formatSize(selected[0].size));
      setResultUrl("");
    }
  };

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);

    try {
      const fileBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileBuffer);
      
      // Perform client-side PDF document structures compression
      // by rebuilding structural nodes and compressing layout maps
      const compressedBytes = await pdfDoc.save({ useObjectStreams: true });
      const blob = new Blob([compressedBytes as any], { type: "application/pdf" });
      
      setResultUrl(URL.createObjectURL(blob));
      setNewSize(formatSize(blob.size));
    } catch (err) {
      console.error(err);
      alert("Failed to compress PDF structural maps.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!file ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">🗜️</span>
          <div className="upload-zone__title">Select PDF file to compress</div>
          <div className="upload-zone__hint">Compress structural metadata and resources</div>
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
            <span>📄 {file.name} ({origSize})</span>
            <button onClick={() => { setFile(null); setResultUrl(""); }} style={{ border: "none", background: "transparent", color: "var(--brand-danger)", cursor: "pointer", fontWeight: 700 }}>✕ Remove</button>
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button onClick={handleCompress} disabled={loading} className="btn btn-primary" style={{ flex: 1 }}>
              {loading ? "Compressing document..." : "🗜️ Compress PDF File"}
            </button>
            {resultUrl && (
              <a href={resultUrl} download={`compressed-${file.name}`} className="btn btn-secondary">
                💾 Download ({newSize})
              </a>
            )}
            <button onClick={() => { setFile(null); setResultUrl(""); }} className="btn btn-secondary">Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}
