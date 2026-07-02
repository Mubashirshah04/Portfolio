"use client";

import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function ExtractPdfPages() {
  const [file, setFile] = useState<File | null>(null);
  const [pagesInput, setPagesInput] = useState("1, 2");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleExtract = async () => {
    if (!file || !pagesInput.trim()) return;
    setIsProcessing(true);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const srcDoc = await PDFDocument.load(arrayBuffer);
      const totalPages = srcDoc.getPageCount();

      // Parse pages input (e.g. "1, 2, 4-6")
      const pagesToCopy: number[] = [];
      const parts = pagesInput.split(",");

      parts.forEach((part) => {
        const cleanPart = part.trim();
        if (cleanPart.includes("-")) {
          const [startStr, endStr] = cleanPart.split("-");
          const start = parseInt(startStr);
          const end = parseInt(endStr);
          if (!isNaN(start) && !isNaN(end)) {
            for (let i = start; i <= end; i++) {
              if (i >= 1 && i <= totalPages) {
                pagesToCopy.push(i - 1); // 0-indexed
              }
            }
          }
        } else {
          const pageNum = parseInt(cleanPart);
          if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
            pagesToCopy.push(pageNum - 1); // 0-indexed
          }
        }
      });

      // Remove duplicates
      const uniquePages = Array.from(new Set(pagesToCopy)).sort((a, b) => a - b);

      if (uniquePages.length === 0) {
        alert("Please enter valid page numbers matching the document.");
        setIsProcessing(false);
        return;
      }

      const pdfDoc = await PDFDocument.create();
      const copiedPages = await pdfDoc.copyPages(srcDoc, uniquePages);
      copiedPages.forEach((page) => pdfDoc.addPage(page));

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `extracted-${file.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error(err);
      alert("Failed to extract pages from PDF.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Choose PDF file</label>
        <div className="upload-zone" onClick={() => document.getElementById("pdf-extract-input")?.click()}>
          <div className="upload-zone__icon">📄</div>
          <div className="upload-zone__title">
            {file ? file.name : "Click to select your PDF file"}
          </div>
          <div className="upload-zone__hint">File stays fully private inside your browser</div>
          <input
            id="pdf-extract-input"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>
      </div>

      <div className="tool-box__group" style={{ marginTop: "1rem" }}>
        <label className="tool-box__label">Pages to Extract (e.g. 1, 3, 5-8)</label>
        <input
          type="text"
          className="tool-input"
          value={pagesInput}
          onChange={(e) => setPagesInput(e.target.value)}
          placeholder="e.g. 1, 3, 5-8"
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={handleExtract}
        disabled={!file || !pagesInput.trim() || isProcessing}
        style={{ width: "100%", marginTop: "1.5rem" }}
      >
        {isProcessing ? "Extracting Pages..." : "📄 Extract Selected Pages"}
      </button>
    </div>
  );
}
