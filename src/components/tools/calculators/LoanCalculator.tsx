"use client";
import React, { useState } from "react";

export default function LoanCalculator() {
  const [amount, setAmount] = useState<number>(10000);
  const [rate, setRate] = useState<number>(7.5);
  const [tenure, setTenure] = useState<number>(5); // years
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    if (amount <= 0 || rate <= 0 || tenure <= 0) return;

    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    
    // EMI formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    setResult({
      emi: emi.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Loan Principal ($)</label>
          <input
            type="number"
            className="tool-input"
            value={amount || ""}
            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
          />
        </div>
        <div>
          <label className="tool-box__label">Interest Rate (% p.a.)</label>
          <input
            type="number"
            className="tool-input"
            value={rate || ""}
            onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
            step="0.1"
          />
        </div>
        <div>
          <label className="tool-box__label">Tenure (Years)</label>
          <input
            type="number"
            className="tool-input"
            value={tenure || ""}
            onChange={(e) => setTenure(parseInt(e.target.value) || 0)}
          />
        </div>
      </div>

      <div>
        <button onClick={handleCalculate} disabled={amount <= 0 || rate <= 0 || tenure <= 0} className="btn btn-primary" style={{ width: "100%" }}>
          🏦 Calculate EMI
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Repayment Details</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-primary)" }}>${parseFloat(result.emi).toLocaleString()}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Monthly EMI</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#f59e0b" }}>${parseFloat(result.totalInterest).toLocaleString()}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Total Interest</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--brand-success)" }}>${parseFloat(result.totalPayment).toLocaleString()}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Total Repayment</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
