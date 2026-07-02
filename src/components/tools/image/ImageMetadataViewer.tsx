"use client";

import React, { useState } from "react";

interface ExifData {
  Camera?: string;
  Model?: string;
  DateTime?: string;
  ISO?: string;
  FNumber?: string;
  ExposureTime?: string;
  FocalLength?: string;
  GPS?: string;
  Width?: string;
  Height?: string;
}

export default function ImageMetadataViewer() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [metadata, setMetadata] = useState<ExifData | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setMetadata(null);

    // Get image dimensions first
    const img = new Image();
    img.src = URL.createObjectURL(selected);
    img.onload = () => {
      const dimensions = {
        Width: `${img.width}px`,
        Height: `${img.height}px`,
      };

      if (selected.type === "image/jpeg" || selected.type === "image/jpg") {
        const reader = new FileReader();
        reader.onload = () => {
          const view = new DataView(reader.result as ArrayBuffer);
          const exif = parseExif(view);
          setMetadata({ ...dimensions, ...exif });
        };
        reader.readAsArrayBuffer(selected);
      } else {
        setMetadata(dimensions);
      }
    };
  };

  // Light native JPEG EXIF parser
  const parseExif = (view: DataView): Partial<ExifData> => {
    const data: Partial<ExifData> = {};
    if (view.byteLength < 2) return data;

    // Check JPEG SOI marker
    if (view.getUint16(0) !== 0xffd8) return data;

    let offset = 2;
    const length = view.byteLength;

    while (offset < length) {
      if (view.getUint8(offset) !== 0xff) break;
      const marker = view.getUint8(offset + 1);

      // APP1 Marker (EXIF)
      if (marker === 0xe1) {
        // Exif header (Exif\0\0)
        if (view.getUint32(offset + 4) === 0x45786966 && view.getUint16(offset + 8) === 0x0000) {
          return parseTiff(view, offset + 10);
        }
        break;
      } else {
        offset += 2 + view.getUint16(offset + 2);
      }
    }
    return data;
  };

  const parseTiff = (view: DataView, tiffOffset: number): Partial<ExifData> => {
    const data: Partial<ExifData> = {};
    const bigEndian = view.getUint16(tiffOffset) === 0x4d4d; // 'MM' vs 'II'
    
    if (view.getUint16(tiffOffset + 2, !bigEndian) !== 0x002a) return data;

    const ifdOffset = view.getUint32(tiffOffset + 4, !bigEndian);
    if (ifdOffset < 8) return data;

    const entriesCount = view.getUint16(tiffOffset + ifdOffset, !bigEndian);
    let entryOffset = tiffOffset + ifdOffset + 2;

    for (let i = 0; i < entriesCount; i++) {
      const tag = view.getUint16(entryOffset, !bigEndian);
      
      // We parse Make (0x010f), Model (0x0110), DateTime (0x0132)
      if (tag === 0x010f) {
        data.Camera = getStringValue(view, entryOffset, tiffOffset, !bigEndian);
      } else if (tag === 0x0110) {
        data.Model = getStringValue(view, entryOffset, tiffOffset, !bigEndian);
      } else if (tag === 0x0132) {
        data.DateTime = getStringValue(view, entryOffset, tiffOffset, !bigEndian);
      }
      entryOffset += 12;
    }
    return data;
  };

  const getStringValue = (view: DataView, entryOffset: number, tiffOffset: number, littleEndian: boolean): string => {
    const type = view.getUint16(entryOffset + 2, littleEndian);
    const count = view.getUint32(entryOffset + 4, littleEndian);
    const valueOffset = view.getUint32(entryOffset + 8, littleEndian) + tiffOffset;

    if (type === 2) { // ASCII string
      let str = "";
      for (let i = 0; i < count - 1; i++) {
        str += String.fromCharCode(view.getUint8(valueOffset + i));
      }
      return str.trim();
    }
    return "";
  };

  const handleClear = () => {
    setFile(null);
    setPreviewUrl("");
    setMetadata(null);
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Choose image file (JPEG / PNG / WebP)</label>
        {!file ? (
          <div className="upload-zone" onClick={() => document.getElementById("meta-file-input")?.click()}>
            <span className="upload-zone__icon">🔍</span>
            <div className="upload-zone__title">Click to select image file</div>
            <div className="upload-zone__hint">Reads EXIF metadata tags from photos offline</div>
            <input
              id="meta-file-input"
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

            {metadata ? (
              <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.25rem", borderRadius: "8px" }}>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "1rem", borderBottom: "1px solid var(--gray-200)", paddingBottom: "8px" }}>Image Information</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", fontSize: "0.85rem" }}>
                  <div>
                    <span style={{ fontWeight: 700, color: "var(--gray-500)" }}>Dimensions:</span>{" "}
                    <span style={{ color: "var(--gray-800)" }}>{metadata.Width} × {metadata.Height}</span>
                  </div>
                  <div>
                    <span style={{ fontWeight: 700, color: "var(--gray-500)" }}>Camera Maker:</span>{" "}
                    <span style={{ color: "var(--gray-800)" }}>{metadata.Camera || "N/A"}</span>
                  </div>
                  <div>
                    <span style={{ fontWeight: 700, color: "var(--gray-500)" }}>Camera Model:</span>{" "}
                    <span style={{ color: "var(--gray-800)" }}>{metadata.Model || "N/A"}</span>
                  </div>
                  <div>
                    <span style={{ fontWeight: 700, color: "var(--gray-500)" }}>DateTime Taken:</span>{" "}
                    <span style={{ color: "var(--gray-800)" }}>{metadata.DateTime || "N/A"}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", color: "var(--gray-400)", padding: "1rem" }}>Reading metadata parameters...</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
