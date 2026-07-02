"use client";

import React, { useState } from "react";

export default function VatCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("15");
  const [type, setType] = useState<"include" | "exclude">("exclude");
  
  const [vatAmount, setVatAmount] = useState<number | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [netAmount, setNetAmount] = useState<number | null>(null);

  const handleCalculate = () => {
    const amt = parseFloat(amount);
    const pct = parseFloat(rate);

    if (isNaN(amt) || isNaN(pct)) return;

    if (type === "exclude") {
      // Amount is net, calculate VAT and total gross
      const vat = amt * (pct / 100);
      setVatAmount(vat);
      setTotal(amt + vat);
      setNetAmount(amt);
    } else {
      // Amount is gross (VAT included), calculate original net and VAT
      const net = amt / (1 + pct / 100);
      const vat = amt - net;
      setVatAmount(vat);
      setTotal(amt);
      setNetAmount(net);
    }
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Inputs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Net/Gross Amount</label>
          <input
            type="number"
            className="tool-input"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 1000"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">VAT Rate (%)</label>
          <input
            type="number"
            className="tool-input"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 15"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Tax Type</label>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className={`btn ${type === "exclude" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setType("exclude")}
              style={{ flex: 1, height: "40px" }}
            >
              Add VAT (Exclude)
            </button>
            <button
              className={`btn ${type === "include" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setType("include")}
              style={{ flex: 1, height: "40px" }}
            >
              Remove VAT (Include)
            </button>
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleCalculate} style={{ width: "100%", marginTop: "8px" }}>
          🧮 Calculate VAT
        </button>
      </div>

      {/* Outputs */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "1rem" }}>Calculation Summary</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Net Amount (Excl. Tax):</span>
            <strong style={{ color: "var(--gray-800)" }}>
              {netAmount !== null ? `$${netAmount.toFixed(2)}` : "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Tax Amount ({rate}%):</span>
            <strong style={{ color: "#ef4444" }}>
              {vatAmount !== null ? `$${vatAmount.toFixed(2)}` : "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "4px" }}>
            <span style={{ color: "var(--gray-500)", fontWeight: 700 }}>Gross Total (Incl. Tax):</span>
            <strong style={{ color: "var(--indigo-600)", fontSize: "1.1rem" }}>
              {total !== null ? `$${total.toFixed(2)}` : "-"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
