"use client";

import React, { useState } from "react";

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5"); // years

  const [emi, setEmi] = useState<number | null>(null);
  const [interest, setInterest] = useState<number | null>(null);
  const [totalPayable, setTotalPayable] = useState<number | null>(null);

  const handleCalculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100; // monthly rate
    const n = parseFloat(tenure) * 12; // tenure in months

    if (isNaN(p) || isNaN(r) || isNaN(n)) return;

    const monthlyEmi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPay = monthlyEmi * n;
    const totalInt = totalPay - p;

    setEmi(monthlyEmi);
    setTotalPayable(totalPay);
    setInterest(totalInt);
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Inputs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Loan Amount ($)</label>
          <input
            type="number"
            className="tool-input"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="e.g. 100000"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Interest Rate (% p.a.)</label>
          <input
            type="number"
            className="tool-input"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 8.5"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Tenure (Years)</label>
          <input
            type="number"
            className="tool-input"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="e.g. 5"
          />
        </div>

        <button className="btn btn-primary" onClick={handleCalculate} style={{ width: "100%", marginTop: "8px" }}>
          🧮 Calculate EMI
        </button>
      </div>

      {/* Outputs */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "1rem" }}>Payment Details</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Monthly EMI:</span>
            <strong style={{ color: "var(--indigo-600)", fontSize: "1.05rem" }}>
              {emi !== null ? `$${emi.toFixed(2)}` : "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Total Interest Payable:</span>
            <strong style={{ color: "#ef4444" }}>
              {interest !== null ? `$${interest.toFixed(2)}` : "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "4px" }}>
            <span style={{ color: "var(--gray-500)", fontWeight: 700 }}>Total Principal + Interest:</span>
            <strong style={{ color: "var(--gray-800)", fontSize: "1.05rem" }}>
              {totalPayable !== null ? `$${totalPayable.toFixed(2)}` : "-"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
