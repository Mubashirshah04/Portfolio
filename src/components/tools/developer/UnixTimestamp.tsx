"use client";

import React, { useState, useEffect } from "react";

export default function UnixTimestamp() {
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [epochInput, setEpochInput] = useState("");
  const [dateResult, setDateResult] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [epochResult, setEpochResult] = useState("");

  // Live timer for current epoch
  useEffect(() => {
    setCurrentEpoch(Math.floor(Date.now() / 1000));
    const interval = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const convertEpochToDate = () => {
    const epochNum = parseInt(epochInput);
    if (isNaN(epochNum)) {
      alert("Invalid epoch timestamp.");
      return;
    }
    // Handle seconds vs milliseconds (length >= 13 is usually ms)
    const isMs = epochInput.length >= 13;
    const date = new Date(isMs ? epochNum : epochNum * 1000);
    setDateResult(date.toUTCString() + " / " + date.toString());
  };

  const convertDateToEpoch = () => {
    if (!dateInput) return;
    const epoch = Math.floor(new Date(dateInput).getTime() / 1000);
    if (isNaN(epoch)) {
      alert("Invalid date format.");
      return;
    }
    setEpochResult(epoch.toString());
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="tool-box" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Current live epoch */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1rem", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <span style={{ fontSize: "0.85rem", color: "var(--gray-500)", fontWeight: 700 }}>🕰️ CURRENT UNIX TIMESTAMP</span>
          <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--indigo-600)", marginTop: "4px" }}>{currentEpoch}</div>
        </div>
        <button className="btn btn-secondary" onClick={() => handleCopy(currentEpoch.toString())}>
          📋 Copy Current Epoch
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "1rem" }}>
        
        {/* Epoch -> Date */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "var(--gray-50)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--gray-200)" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)" }}>Epoch to Date</h3>
          <div className="tool-box__group">
            <label className="tool-box__label">Unix Timestamp</label>
            <input
              type="text"
              className="tool-input"
              value={epochInput}
              onChange={(e) => setEpochInput(e.target.value)}
              placeholder="e.g. 1719864000"
            />
          </div>
          <button className="btn btn-primary" onClick={convertEpochToDate} disabled={!epochInput}>
            Convert to Date
          </button>
          {dateResult && (
            <div style={{ marginTop: "10px", padding: "10px", background: "#fff", border: "1px solid var(--gray-200)", borderRadius: "6px", fontSize: "0.85rem", color: "var(--gray-700)", wordBreak: "break-all" }}>
              <strong>GMT/Local:</strong> {dateResult}
            </div>
          )}
        </div>

        {/* Date -> Epoch */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "var(--gray-50)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--gray-200)" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)" }}>Date to Epoch</h3>
          <div className="tool-box__group">
            <label className="tool-box__label">Calendar Date / Time</label>
            <input
              type="datetime-local"
              className="tool-input"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
            />
          </div>
          <button className="btn btn-primary" onClick={convertDateToEpoch} disabled={!dateInput}>
            Convert to Epoch
          </button>
          {epochResult && (
            <div style={{ marginTop: "10px", padding: "10px", background: "#fff", border: "1px solid var(--gray-200)", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <code style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-800)" }}>{epochResult}</code>
              <button className="btn btn-secondary" onClick={() => handleCopy(epochResult)} style={{ padding: "4px 8px", fontSize: "0.75rem", height: "auto" }}>
                Copy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
