"use client";
import React, { useState, useRef } from "react";
import { PDFDocument } from "pdf-lib";

export default function MergePdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [mergedUrl, setMergedUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected) {
      setFiles((prev) => [...prev, ...Array.from(selected)]);
      setMergedUrl("");
    }
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setMergedUrl("");
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setLoading(true);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const fileBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(fileBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes as any], { type: "application/pdf" });
      setMergedUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      alert("Failed to merge PDF files. Check if any file is corrupted or password-protected.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div 
        className="upload-zone" 
        onClick={() => fileInputRef.current?.click()}
        style={{ padding: "2rem 1rem" }}
      >
        <span className="upload-zone__icon">📎</span>
        <div className="upload-zone__title">Select Multiple PDF Files</div>
        <div className="upload-zone__hint">Select two or more files to join together</div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="application/pdf"
          multiple
          style={{ display: "none" }}
        />
      </div>

      {files.length > 0 && (
        <div>
          <label className="tool-box__label">Queue List ({files.length} documents)</label>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {files.map((file, idx) => (
              <li 
                key={idx} 
                style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center", 
                  padding: "0.75rem 1rem", 
                  backgroundColor: "var(--bg-secondary)", 
                  border: "1px solid var(--border-color)", 
                  borderRadius: "var(--radius-md)" 
                }}
              >
                <span style={{ fontSize: "0.9rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "80%" }}>
                  📄 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </span>
                <button 
                  onClick={() => removeFile(idx)} 
                  style={{ 
                    border: "none", 
                    background: "transparent", 
                    color: "var(--brand-danger)", 
                    cursor: "pointer", 
                    fontWeight: 700 
                  }}
                >
                  ✕ Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: "flex", gap: "1rem" }}>
        <button
          onClick={handleMerge}
          disabled={loading || files.length < 2}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          {loading ? "Merging PDFs..." : "📎 Combine & Merge PDFs"}
        </button>
        {mergedUrl && (
          <a href={mergedUrl} download="merged-documents.pdf" className="btn btn-secondary">
            💾 Download Merged PDF
          </a>
        )}
        <button 
          onClick={() => { setFiles([]); setMergedUrl(""); }} 
          className="btn btn-secondary"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
