"use client";

import React, { useState } from "react";

export default function WordCombiner() {
  const [listA, setListA] = useState("");
  const [listB, setListB] = useState("");
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [delimiter, setDelimiter] = useState("space"); // space, comma, hyphen, none
  const [output, setOutput] = useState<string[]>([]);

  const handleCombine = () => {
    const linesA = listA.split("\n").map(l => l.trim()).filter(Boolean);
    const linesB = listB.split("\n").map(l => l.trim()).filter(Boolean);

    if (linesA.length === 0 && linesB.length === 0) {
      setOutput([]);
      return;
    }

    const combinations: string[] = [];
    const delimChar = delimiter === "space" ? " " : delimiter === "comma" ? ", " : delimiter === "hyphen" ? "-" : "";

    // If one list is empty, just format the other
    if (linesA.length === 0) {
      linesB.forEach(b => combinations.push(`${prefix}${b}${suffix}`));
    } else if (linesB.length === 0) {
      linesA.forEach(a => combinations.push(`${prefix}${a}${suffix}`));
    } else {
      // Cartesian product combine
      linesA.forEach(a => {
        linesB.forEach(b => {
          combinations.push(`${prefix}${a}${delimChar}${b}${suffix}`);
        });
      });
    }

    setOutput(combinations);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output.join("\n"));
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setListA("");
    setListB("");
    setPrefix("");
    setSuffix("");
    setOutput([]);
  };

  return (
    <div className="tool-box">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Word List A (One per line)</label>
          <textarea
            className="tool-textarea"
            value={listA}
            onChange={(e) => setListA(e.target.value)}
            placeholder="red&#10;blue&#10;green"
            style={{ minHeight: "120px" }}
          />
        </div>
        <div className="tool-box__group">
          <label className="tool-box__label">Word List B (One per line)</label>
          <textarea
            className="tool-textarea"
            value={listB}
            onChange={(e) => setListB(e.target.value)}
            placeholder="apple&#10;banana&#10;orange"
            style={{ minHeight: "120px" }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Prefix (Optional)</label>
          <input
            type="text"
            className="tool-input"
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="e.g. fresh "
          />
        </div>
        <div className="tool-box__group">
          <label className="tool-box__label">Suffix (Optional)</label>
          <input
            type="text"
            className="tool-input"
            value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
            placeholder="e.g. juice"
          />
        </div>
        <div className="tool-box__group">
          <label className="tool-box__label">Delimiter</label>
          <select
            className="tool-select"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            <option value="space">Space</option>
            <option value="comma">Comma</option>
            <option value="hyphen">Hyphen</option>
            <option value="none">None</option>
          </select>
        </div>
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", marginBottom: "1.5rem" }}>
        <button className="btn btn-primary" onClick={handleCombine}>
          🔗 Combine Lists
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output.length > 0 && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Combined Results ({output.length} combinations)</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={output.join("\n")}
            style={{ minHeight: "150px" }}
          />
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Combined Words
          </button>
        </div>
      )}
    </div>
  );
}
