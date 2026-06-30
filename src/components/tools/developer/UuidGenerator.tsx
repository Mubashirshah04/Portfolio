"use client";
import React, { useState } from "react";

export default function UuidGenerator() {
  const [version, setVersion] = useState("v4");
  const [quantity, setQuantity] = useState(5);
  const [result, setResult] = useState("");

  const genV4 = (): string => {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  };

  const genV1 = (): string => {
    const time = new Date().getTime();
    const hexTime = time.toString(16).padStart(12, "0");
    const node = "4b8fcd251a3b"; // Mock hardware node id
    return `${hexTime.slice(4)}-${hexTime.slice(0, 4)}-1000-8000-${node}`;
  };

  const handleGenerate = () => {
    const list: string[] = [];
    for (let i = 0; i < quantity; i++) {
      list.push(version === "v4" ? genV4() : genV1());
    }
    setResult(list.join("\n"));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">UUID Version</label>
          <select className="tool-select" value={version} onChange={(e) => setVersion(e.target.value)} style={{ width: "100%" }}>
            <option value="v4">UUID v4 (Randomly Generated)</option>
            <option value="v1">UUID v1 (Timestamp-Based)</option>
          </select>
        </div>
        <div>
          <label className="tool-box__label">Quantity to Generate</label>
          <input
            type="number"
            className="tool-input"
            min="1"
            max="100"
            value={quantity}
            onChange={(e) => setQuantity(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
          />
        </div>
      </div>

      <div>
        <button onClick={handleGenerate} className="btn btn-primary" style={{ width: "100%" }}>
          🎲 Generate UUIDs
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Generated UUIDs Output</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
            style={{ minHeight: "150px", fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy UUID List
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
