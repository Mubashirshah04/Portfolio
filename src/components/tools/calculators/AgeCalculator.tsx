"use client";
import React, { useState } from "react";

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    if (!dob) return;
    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Calculate total days, hours, minutes elapsed
    const diffTime = Math.abs(today.getTime() - birthDate.getTime());
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;

    setResult({
      years,
      months,
      days,
      totalDays,
      totalHours,
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Date of Birth</label>
        <input
          type="date"
          className="tool-input"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
      </div>

      <div>
        <button onClick={handleCalculate} disabled={!dob} className="btn btn-primary" style={{ width: "100%" }}>
          🎂 Calculate Exact Age
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Calculation Result</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--brand-primary)" }}>{result.years}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Years</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--brand-primary)" }}>{result.months}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Months</div>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1.5px solid var(--border-color)", borderRadius: "var(--radius-md)", textAlign: "center" }}>
              <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--brand-primary)" }}>{result.days}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Days</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", fontSize: "0.85rem" }}>
              Total elapsed days: <strong>{result.totalDays.toLocaleString()} days</strong>
            </div>
            <div style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", fontSize: "0.85rem" }}>
              Total elapsed hours: <strong>{result.totalHours.toLocaleString()} hours</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
