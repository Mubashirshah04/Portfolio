"use client";

import React, { useState } from "react";

export default function CronGenerator() {
  const [minute, setMinute] = useState("*");
  const [hour, setHour] = useState("*");
  const [day, setDay] = useState("*");
  const [month, setMonth] = useState("*");
  const [weekday, setWeekday] = useState("*");

  const cronExpression = `${minute} ${hour} ${day} ${month} ${weekday}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cronExpression);
    alert("Copied to clipboard!");
  };

  const getExplanation = () => {
    let minText = minute === "*" ? "every minute" : `at minute ${minute}`;
    let hrText = hour === "*" ? "every hour" : `at hour ${hour}`;
    let dayText = day === "*" ? "every day of the month" : `on day ${day} of the month`;
    let monText = month === "*" ? "every month" : `in month ${month}`;
    let wkText = weekday === "*" ? "every day of the week" : `on day-of-week ${weekday}`;

    return `This cron job will run: ${minText}, ${hrText}, ${dayText}, ${monText}, and ${wkText}.`;
  };

  return (
    <div className="tool-box" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "1rem" }}>
        
        {/* Minute */}
        <div className="tool-box__group">
          <label className="tool-box__label">Minute</label>
          <select className="tool-select" value={minute} onChange={(e) => setMinute(e.target.value)} style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 8px" }}>
            <option value="*">Every Minute (*)</option>
            <option value="*/5">Every 5 Min (*/5)</option>
            <option value="*/15">Every 15 Min (*/15)</option>
            <option value="0">At 0 min (0)</option>
            <option value="30">At 30 min (30)</option>
          </select>
        </div>

        {/* Hour */}
        <div className="tool-box__group">
          <label className="tool-box__label">Hour</label>
          <select className="tool-select" value={hour} onChange={(e) => setHour(e.target.value)} style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 8px" }}>
            <option value="*">Every Hour (*)</option>
            <option value="0">Midnight (0)</option>
            <option value="12">Noon (12)</option>
            <option value="*/2">Every 2 Hours (*/2)</option>
            <option value="*/6">Every 6 Hours (*/6)</option>
          </select>
        </div>

        {/* Day */}
        <div className="tool-box__group">
          <label className="tool-box__label">Day of Month</label>
          <select className="tool-select" value={day} onChange={(e) => setDay(e.target.value)} style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 8px" }}>
            <option value="*">Every Day (*)</option>
            <option value="1">1st of Month (1)</option>
            <option value="15">15th of Month (15)</option>
          </select>
        </div>

        {/* Month */}
        <div className="tool-box__group">
          <label className="tool-box__label">Month</label>
          <select className="tool-select" value={month} onChange={(e) => setMonth(e.target.value)} style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 8px" }}>
            <option value="*">Every Month (*)</option>
            <option value="1">January (1)</option>
            <option value="6">June (6)</option>
            <option value="12">December (12)</option>
          </select>
        </div>

        {/* Weekday */}
        <div className="tool-box__group">
          <label className="tool-box__label">Day of Week</label>
          <select className="tool-select" value={weekday} onChange={(e) => setWeekday(e.target.value)} style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 8px" }}>
            <option value="*">Every Day (*)</option>
            <option value="1-5">Mon to Fri (1-5)</option>
            <option value="0">Sunday (0)</option>
            <option value="6">Saturday (6)</option>
          </select>
        </div>
      </div>

      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px", marginTop: "1rem" }}>
        <div style={{ fontSize: "0.8rem", color: "var(--gray-400)", fontWeight: 700, textTransform: "uppercase" }}>Generated Cron Expression</div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "8px", flexWrap: "wrap" }}>
          <code style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gray-800)", background: "#fff", padding: "6px 12px", borderRadius: "6px", border: "1px solid var(--gray-200)", letterSpacing: "2px" }}>
            {cronExpression}
          </code>
          <button className="btn btn-primary" onClick={handleCopy}>
            📋 Copy Cron Expression
          </button>
        </div>
        
        <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--gray-500)", lineHeight: 1.6 }}>
          <strong>English Translation:</strong> {getExplanation()}
        </p>
      </div>
    </div>
  );
}
