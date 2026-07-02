"use client";

import React, { useState } from "react";

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState("100");
  const [discountPct, setDiscountPct] = useState("20");
  const [taxPct, setTaxPct] = useState("0");

  const [savingAmount, setSavingAmount] = useState<number | null>(null);
  const [finalPrice, setFinalPrice] = useState<number | null>(null);

  const handleCalculate = () => {
    const price = parseFloat(originalPrice);
    const disc = parseFloat(discountPct);
    const tax = parseFloat(taxPct) || 0;

    if (isNaN(price) || isNaN(disc)) return;

    const discountAmount = price * (disc / 100);
    const discountedPrice = price - discountAmount;
    const taxAmount = discountedPrice * (tax / 100);
    const total = discountedPrice + taxAmount;

    setSavingAmount(discountAmount);
    setFinalPrice(total);
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Inputs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Original Price ($)</label>
          <input
            type="number"
            className="tool-input"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            placeholder="e.g. 100"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Discount (%)</label>
          <input
            type="number"
            className="tool-input"
            value={discountPct}
            onChange={(e) => setDiscountPct(e.target.value)}
            placeholder="e.g. 20"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Sales Tax (%) (Optional)</label>
          <input
            type="number"
            className="tool-input"
            value={taxPct}
            onChange={(e) => setTaxPct(e.target.value)}
            placeholder="e.g. 8"
          />
        </div>

        <button className="btn btn-primary" onClick={handleCalculate} style={{ width: "100%", marginTop: "8px" }}>
          🧮 Calculate Discount
        </button>
      </div>

      {/* Outputs */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "1rem" }}>Savings Summary</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Original Price:</span>
            <span style={{ color: "var(--gray-800)" }}>${originalPrice}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Total Savings:</span>
            <strong style={{ color: "#10b981" }}>
              {savingAmount !== null ? `$${savingAmount.toFixed(2)}` : "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "4px" }}>
            <span style={{ color: "var(--gray-500)", fontWeight: 700 }}>Final Price:</span>
            <strong style={{ color: "var(--indigo-600)", fontSize: "1.1rem" }}>
              {finalPrice !== null ? `$${finalPrice.toFixed(2)}` : "-"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
