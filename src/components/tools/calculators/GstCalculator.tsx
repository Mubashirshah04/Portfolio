"use client";
import React, { useState } from "react";

export default function GstCalculator() {
  const [amount, setAmount] = useState<number>(1000);
  const [rate, setRate] = useState<number>(18);
  const [result, setResult] = useState<any>(null);

  const handleCalculate = (type: "add" | "remove") => {
    if (amount <= 0 || rate <= 0) return;
    let gst = 0;
    let net = 0;
    let gross = 0;

    if (type === "add") {
      net = amount;
      gst = (amount * rate) / 100;
      gross = amount + gst;
    } else {
      gross = amount;
      net = (amount * 100) / (100 + rate);
      gst = gross - net;
    }

    setResult({
      gst: gst.toFixed(2),
      net: net.toFixed(2),
      gross: gross.toFixed(2),
      type,
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Original Amount ($)</label>
          <input
            type="number"
            className="tool-input"
            value={amount || ""}
            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
          />
        </div>
        <div>
          <label className="tool-box__label">GST Rate (%)</label>
          <select className="tool-select" value={rate} onChange={(e) => setRate(parseFloat(e.target.value))} style={{ width: "100%" }}>
            <option value="5">5% (Essential Items)</option>
            <option value="12">12% (Standard Items)</option>
            <option value="18">18% (Standard Services)</option>
            <option value="28">28% (Luxury Items)</option>
          </select>
        </div>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => handleCalculate("add")} disabled={amount <= 0} className="btn btn-primary" style={{ flex: 1 }}>
          ➕ Add GST (Exclusive)
        </button>
        <button onClick={() => handleCalculate("remove")} disabled={amount <= 0} className="btn btn-secondary" style={{ flex: 1 }}>
          ➖ Remove GST (Inclusive)
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">GST Details ({result.type === "add" ? "GST Added" : "GST Extracted"})</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-secondary)" }}>${parseFloat(result.net).toLocaleString()}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Net Price</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#f59e0b" }}>${parseFloat(result.gst).toLocaleString()}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Tax Amount ({rate}%)</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>${parseFloat(result.gross).toLocaleString()}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Gross Price</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
