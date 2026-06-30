"use client";
import React, { useState } from "react";

export default function LoremIpsum() {
  const [count, setCount] = useState(3);
  const [type, setType] = useState("paragraphs");
  const [result, setResult] = useState("");

  const paragraphsList = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin elementum, eros sit amet hendrerit sodales, nunc leo rhoncus velit, ac luctus nisl nisl id justo. Aliquam efficitur erat vel ex varius congue. Vivamus at nibh a ex euismod maximus ac eu ante. Proin accumsan sem sit amet convallis lacinia.",
    "Aenean tristique, eros eget sollicitudin porta, ipsum ante tristique lectus, vel pretium nibh velit non dolor. Integer a dolor sit amet lectus euismod tempor vel vel arcu. Ut eu sollicitudin est. Sed volutpat convallis erat, sed tristique mi bibendum id. Vivamus pretium ex vitae erat elementum aliquet.",
    "Donec tincidunt felis sit amet libero lacinia aliquet. Mauris efficitur elit vel lectus mattis finibus. Morbi molestie erat nec dictum efficitur. Nam ultrices convallis velit, scelerisque volutpat arcu scelerisque sit amet. Curabitur sed arcu lectus. Pellentesque gravida nunc sed lectus luctus congue.",
    "Nullam sollicitudin, magna eu egestas pellentesque, massa ipsum eleifend diam, sit amet malesuada purus lacus id felis. Quisque volutpat at ex sollicitudin euismod. Sed a leo pellentesque, finibus dolor id, luctus purus. Cras vestibulum, nisl in porta mollis, eros ante dignissim lectus, vitae convallis.",
  ];

  const handleGenerate = () => {
    let output = "";
    if (type === "paragraphs") {
      const parts: string[] = [];
      for (let i = 0; i < count; i++) {
        parts.push(paragraphsList[i % paragraphsList.length]);
      }
      output = parts.join("\n\n");
    } else {
      // Generate words
      const words = paragraphsList.join(" ").split(" ");
      output = words.slice(0, count * 10).join(" ") + ".";
    }
    setResult(output);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Generate Type</label>
          <select className="tool-select" value={type} onChange={(e) => setType(e.target.value)} style={{ width: "100%" }}>
            <option value="paragraphs">Paragraphs</option>
            <option value="words">Words (x10)</option>
          </select>
        </div>
        <div>
          <label className="tool-box__label">Quantity Count</label>
          <input
            type="number"
            className="tool-input"
            min="1"
            max="20"
            value={count}
            onChange={(e) => setCount(Math.min(20, Math.max(1, parseInt(e.target.value) || 1)))}
          />
        </div>
      </div>

      <div>
        <button onClick={handleGenerate} className="btn btn-primary" style={{ width: "100%" }}>
          📜 Generate Placeholder Text
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Generated Placeholder Output</label>
          <textarea
            className="tool-textarea"
            readOnly
            value={result}
            style={{ minHeight: "150px" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Placeholder
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
