"use client";

import React, { useState } from "react";

export default function DateDifference() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const [diffDays, setDiffDays] = useState<number | null>(null);
  const [diffWeeks, setDiffWeeks] = useState<string | null>(null);
  const [summary, setSummary] = useState("");

  const handleCalculate = () => {
    if (!startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    setDiffDays(days);
    setDiffWeeks((days / 7).toFixed(1) + " weeks");

    // Breakdown to years, months, days
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let remainingDays = end.getDate() - start.getDate();

    if (remainingDays < 0) {
      months -= 1;
      const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
      remainingDays += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setSummary(`${Math.abs(years)} year(s), ${Math.abs(months)} month(s), ${Math.abs(remainingDays)} day(s)`);
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Inputs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Start Date</label>
          <input
            type="date"
            className="tool-input"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">End Date</label>
          <input
            type="date"
            className="tool-input"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          />
        </div>

        <button className="btn btn-primary" onClick={handleCalculate} style={{ width: "100%", marginTop: "8px" }}>
          🧮 Calculate Difference
        </button>
      </div>

      {/* Outputs */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "1rem" }}>Difference Results</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Total Days:</span>
            <strong style={{ color: "var(--indigo-600)", fontSize: "1.05rem" }}>
              {diffDays !== null ? `${diffDays} days` : "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Total Weeks:</span>
            <strong style={{ color: "var(--gray-800)" }}>
              {diffWeeks || "-"}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "4px" }}>
            <span style={{ color: "var(--gray-500)", fontWeight: 700 }}>Breakdown:</span>
            <strong style={{ color: "var(--gray-800)", fontSize: "0.85rem", textAlign: "right" }}>
              {summary || "-"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
