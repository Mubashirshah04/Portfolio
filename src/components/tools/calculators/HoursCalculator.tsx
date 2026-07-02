"use client";

import React, { useState } from "react";

export default function HoursCalculator() {
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [breakMinutes, setBreakMinutes] = useState("0");
  
  const [durationStr, setDurationStr] = useState("");
  const [decimalHours, setDecimalHours] = useState("");

  const handleCalculate = () => {
    if (!startTime || !endTime) return;

    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);
    const brk = parseInt(breakMinutes) || 0;

    let startTotalMins = startH * 60 + startM;
    let endTotalMins = endH * 60 + endM;

    // Handle overnight cross-day schedules (e.g. 22:00 to 06:00)
    if (endTotalMins < startTotalMins) {
      endTotalMins += 24 * 60; // add 24 hours in minutes
    }

    const diffMins = endTotalMins - startTotalMins - brk;

    if (diffMins < 0) {
      alert("Break duration exceeds the total elapsed time!");
      return;
    }

    const hrs = Math.floor(diffMins / 60);
    const mins = diffMins % 60;

    setDurationStr(`${hrs} hour${hrs !== 1 ? "s" : ""} ${mins} minute${mins !== 1 ? "s" : ""}`);
    setDecimalHours((diffMins / 60).toFixed(2) + " hours");
  };

  return (
    <div className="tool-box" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "2rem", alignItems: "start" }}>
      {/* Inputs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="tool-box__group">
            <label className="tool-box__label">Start Time</label>
            <input
              type="time"
              className="tool-input"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
            />
          </div>
          <div className="tool-box__group">
            <label className="tool-box__label">End Time</label>
            <input
              type="time"
              className="tool-input"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
            />
          </div>
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">Unpaid Break Duration (Minutes)</label>
          <input
            type="number"
            className="tool-input"
            value={breakMinutes}
            onChange={(e) => setBreakMinutes(e.target.value)}
            placeholder="e.g. 45"
          />
        </div>

        <button className="btn btn-primary" onClick={handleCalculate} style={{ width: "100%", marginTop: "8px" }}>
          🧮 Calculate Duration
        </button>
      </div>

      {/* Outputs */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)", marginBottom: "1rem" }}>Duration Output</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--gray-200)", paddingBottom: "6px" }}>
            <span style={{ color: "var(--gray-500)" }}>Work Duration:</span>
            <strong style={{ color: "var(--gray-800)" }}>{durationStr || "-"}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "4px" }}>
            <span style={{ color: "var(--gray-500)", fontWeight: 700 }}>Decimal Format:</span>
            <strong style={{ color: "var(--indigo-600)", fontSize: "1.05rem" }}>{decimalHours || "-"}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
