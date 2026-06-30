"use client";
import React, { useState, useRef } from "react";
import { PDFDocument } from "pdf-lib";

export default function SplitPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState("1-2");
  const [loading, setLoading] = useState(false);
  const [splitUrl, setSplitUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (selected && selected.length > 0) {
      setFile(selected[0]);
      setSplitUrl("");
    }
  };

  const parseRanges = (rangeStr: string, maxPages: number): number[] => {
    const pages: number[] = [];
    const parts = rangeStr.split(",");
    
    for (const part of parts) {
      const matchRange = part.trim().match(/^(\d+)-(\d+)$/);
      if (matchRange) {
        const start = parseInt(matchRange[1], 10);
        const end = parseInt(matchRange[2], 10);
        for (let i = start; i <= end; i++) {
          if (i >= 1 && i <= maxPages) {
            pages.push(i - 1); // 0-indexed
          }
        }
      } else {
        const pageNum = parseInt(part.trim(), 10);
        if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= maxPages) {
          pages.push(pageNum - 1);
        }
      }
    }
    return Array.from(new Set(pages));
  };

  const handleSplit = async () => {
    if (!file || !pageRange.trim()) return;
    setLoading(true);

    try {
      const fileBuffer = await file.arrayBuffer();
      const srcPdf = await PDFDocument.load(fileBuffer);
      const totalPages = srcPdf.getPageCount();

      const pagesToExtract = parseRanges(pageRange, totalPages);
      if (pagesToExtract.length === 0) {
        alert("Invalid page range specified.");
        setLoading(false);
        return;
      }

      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(srcPdf, pagesToExtract);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const newBytes = await newPdf.save();
      const blob = new Blob([newBytes as any], { type: "application/pdf" });
      setSplitUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      alert("Failed to split PDF. Check your page ranges.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {!file ? (
        <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
          <span className="upload-zone__icon">✂️</span>
          <div className="upload-zone__title">Select PDF Document to Split</div>
          <div className="upload-zone__hint">Extract specific pages or page ranges</div>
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
            <span>📄 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
            <button onClick={() => { setFile(null); setSplitUrl(""); }} style={{ border: "none", background: "transparent", color: "var(--brand-danger)", cursor: "pointer", fontWeight: 700 }}>✕ Remove</button>
          </div>

          <div>
            <label className="tool-box__label">Pages to Extract (e.g. '1-3, 5, 8-10')</label>
            <input
              type="text"
              className="tool-input"
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              placeholder="e.g. 1-3, 5"
            />
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleSplit}
              disabled={loading || !pageRange.trim()}
              className="btn btn-primary"
              style={{ flex: 1 }}
            >
              {loading ? "Splitting PDF..." : "✂️ Split &amp; Extract Pages"}
            </button>
            {splitUrl && (
              <a href={splitUrl} download={`split-${file.name}`} className="btn btn-secondary">
                💾 Download Extracted PDF
              </a>
            )}
            <button onClick={() => { setFile(null); setSplitUrl(""); }} className="btn btn-secondary">Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}
