"use client";

import React, { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function DeletePdfPages() {
  const [file, setFile] = useState<File | null>(null);
  const [pagesInput, setPagesInput] = useState("2, 4");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDelete = async () => {
    if (!file || !pagesInput.trim()) return;
    setIsProcessing(true);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const totalPages = pdfDoc.getPageCount();

      // Parse pages input (e.g. "2, 4, 7-9")
      const pagesToDelete: number[] = [];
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
                pagesToDelete.push(i - 1); // 0-indexed
              }
            }
          }
        } else {
          const pageNum = parseInt(cleanPart);
          if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
            pagesToDelete.push(pageNum - 1); // 0-indexed
          }
        }
      });

      // Remove duplicates
      const uniqueToDelete = Array.from(new Set(pagesToDelete));

      if (uniqueToDelete.length === 0) {
        alert("Please enter valid page numbers to delete.");
        setIsProcessing(false);
        return;
      }

      if (uniqueToDelete.length >= totalPages) {
        alert("Cannot delete all pages in the document. A PDF must have at least 1 page.");
        setIsProcessing(false);
        return;
      }

      // Delete pages in descending order to avoid shift mismatch
      const sortedDesc = uniqueToDelete.sort((a, b) => b - a);
      sortedDesc.forEach((idx) => {
        pdfDoc.removePage(idx);
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `cleaned-${file.name}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error(err);
      alert("Failed to delete pages from PDF.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Choose PDF file</label>
        <div className="upload-zone" onClick={() => document.getElementById("pdf-delete-input")?.click()}>
          <div className="upload-zone__icon">📄</div>
          <div className="upload-zone__title">
            {file ? file.name : "Click to select your PDF file"}
          </div>
          <div className="upload-zone__hint">File stays fully private inside your browser</div>
          <input
            id="pdf-delete-input"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>
      </div>

      <div className="tool-box__group" style={{ marginTop: "1rem" }}>
        <label className="tool-box__label">Pages to Delete (e.g. 2, 4, 7-9)</label>
        <input
          type="text"
          className="tool-input"
          value={pagesInput}
          onChange={(e) => setPagesInput(e.target.value)}
          placeholder="e.g. 2, 4, 7-9"
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={handleDelete}
        disabled={!file || !pagesInput.trim() || isProcessing}
        style={{ width: "100%", marginTop: "1.5rem" }}
      >
        {isProcessing ? "Deleting Pages..." : "🗑️ Delete Selected Pages"}
      </button>
    </div>
  );
}
