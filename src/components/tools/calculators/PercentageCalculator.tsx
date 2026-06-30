"use client";
import React, { useState } from "react";

export default function PercentageCalculator() {
  const [v1, setV1] = useState<number>(10);
  const [v2, setV2] = useState<number>(200);
  const [r1, setR1] = useState("");

  const [v3, setV3] = useState<number>(25);
  const [v4, setV4] = useState<number>(150);
  const [r2, setR2] = useState("");

  const handleCalc1 = () => {
    if (v1 === null || v2 === null) return;
    setR1(((v1 / 100) * v2).toString());
  };

  const handleCalc2 = () => {
    if (v3 === null || v4 === null || v4 === 0) return;
    setR2(((v3 / v4) * 100).toFixed(2));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Type 1: What is X% of Y */}
      <div>
        <label className="tool-box__label">Scenario 1: Find percentage value</label>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <span>What is</span>
          <input
            type="number"
            className="tool-input"
            value={v1 || ""}
            onChange={(e) => setV1(parseFloat(e.target.value) || 0)}
            style={{ width: "80px", textAlign: "center" }}
          />
          <span>% of</span>
          <input
            type="number"
            className="tool-input"
            value={v2 || ""}
            onChange={(e) => setV2(parseFloat(e.target.value) || 0)}
            style={{ width: "120px", textAlign: "center" }}
          />
          <button onClick={handleCalc1} className="btn btn-primary btn-sm">Calculate</button>
        </div>
        {r1 && (
          <div style={{ padding: "0.75rem", backgroundColor: "var(--bg-secondary)", borderRadius: "6px", fontSize: "0.9rem" }}>
            Result: <strong>{r1}</strong>
          </div>
        )}
      </div>

      <div style={{ borderTop: "1px solid var(--border-color)" }} />

      {/* Type 2: X is what percent of Y */}
      <div>
        <label className="tool-box__label">Scenario 2: Find percentage ratio</label>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <input
            type="number"
            className="tool-input"
            value={v3 || ""}
            onChange={(e) => setV3(parseFloat(e.target.value) || 0)}
            style={{ width: "80px", textAlign: "center" }}
          />
          <span>is what percent of</span>
          <input
            type="number"
            className="tool-input"
            value={v4 || ""}
            onChange={(e) => setV4(parseFloat(e.target.value) || 0)}
            style={{ width: "120px", textAlign: "center" }}
          />
          <button onClick={handleCalc2} className="btn btn-primary btn-sm">Calculate</button>
        </div>
        {r2 && (
          <div style={{ padding: "0.75rem", backgroundColor: "var(--bg-secondary)", borderRadius: "6px", fontSize: "0.9rem" }}>
            Result: <strong>{r2}%</strong>
          </div>
        )}
      </div>
    </div>
  );
}
