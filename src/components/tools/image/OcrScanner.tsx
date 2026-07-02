"use client";

import React, { useState, useEffect } from "react";

declare global {
  interface Window {
    Tesseract?: any;
  }
}

export default function OcrScanner() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [resultText, setResultText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setResultText("");
      setStatus("");
      setProgress(0);
    }
  };

  const handleScan = async () => {
    if (!file) return;
    setIsProcessing(true);
    setStatus("Loading scanner engines...");
    setProgress(10);

    try {
      // 1. Dynamically load Tesseract.js script from CDN
      if (!window.Tesseract) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load OCR scanner script."));
          document.body.appendChild(script);
        });
      }

      const Tesseract = window.Tesseract;
      setStatus("Initializing worker...");
      setProgress(30);

      // 2. Perform OCR recognition
      const worker = await Tesseract.createWorker("eng", 1, {
        logger: (m: any) => {
          if (m.status === "recognizing text") {
            setStatus("Scanning characters...");
            setProgress(Math.round(30 + m.progress * 70));
          }
        }
      });

      const { data } = await worker.recognize(file);
      await worker.terminate();

      setResultText(data.text);
      setStatus("Done!");
      setProgress(100);
    } catch (err: any) {
      console.error(err);
      setStatus("Scan failed.");
      alert(err.message || "Failed to extract text from this image.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(resultText);
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setFile(null);
    setPreviewUrl("");
    setResultText("");
    setStatus("");
    setProgress(0);
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Choose image file (PNG / JPG / WebP)</label>
        {!file ? (
          <div className="upload-zone" onClick={() => document.getElementById("ocr-file-input")?.click()}>
            <span className="upload-zone__icon">🔍</span>
            <div className="upload-zone__title">Click to select screenshot or image</div>
            <div className="upload-zone__hint">Extract printed text from images instantly offline</div>
            <input
              id="ocr-file-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", width: "100%", padding: "1rem", background: "var(--gray-50)", border: "1px solid var(--gray-200)", borderRadius: "6px" }}>
              <img src={previewUrl} alt="Preview" style={{ width: "64px", height: "64px", objectFit: "contain", border: "1px solid var(--gray-200)", borderRadius: "4px" }} />
              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--gray-800)" }}>{file.name}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", marginTop: "2px" }}>{(file.size / 1024).toFixed(1)} KB</div>
              </div>
              <button onClick={handleClear} style={{ background: "none", border: "none", color: "#ef4444", fontWeight: 700, cursor: "pointer" }}>✕ Remove</button>
            </div>

            {!resultText && (
              <button className="btn btn-primary" onClick={handleScan} disabled={isProcessing} style={{ width: "100%" }}>
                {isProcessing ? "Analyzing Image..." : "📸 Extract Text from Image (OCR)"}
              </button>
            )}

            {status && (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 600, color: "var(--gray-500)" }}>
                  <span>{status}</span>
                  <span>{progress}%</span>
                </div>
                <div style={{ width: "100%", height: "8px", background: "var(--gray-100)", borderRadius: "99px", overflow: "hidden" }}>
                  <div style={{ width: `${progress}%`, height: "100%", background: "#3b82f6", transition: "width 0.15s ease" }} />
                </div>
              </div>
            )}

            {resultText && (
              <div style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
                <label className="tool-box__label">Extracted Text</label>
                <textarea
                  className="tool-textarea"
                  value={resultText}
                  readOnly
                  style={{ minHeight: "150px" }}
                />
                <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
                  📋 Copy Extracted Text
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
