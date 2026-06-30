"use client";
import React, { useState } from "react";

export default function BmiCalculator() {
  const [unit, setUnit] = useState("metric"); // metric or imperial
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(175);
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    if (weight <= 0 || height <= 0) return;
    let bmi = 0;

    if (unit === "metric") {
      // Height in cm, weight in kg
      const heightInMeters = height / 100;
      bmi = weight / (heightInMeters * heightInMeters);
    } else {
      // Height in inches, weight in lbs
      bmi = (weight / (height * height)) * 703;
    }

    let category = "";
    let color = "";
    if (bmi < 18.5) {
      category = "Underweight";
      color = "#f59e0b";
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = "Normal Weight";
      color = "var(--brand-success)";
    } else if (bmi >= 25 && bmi < 29.9) {
      category = "Overweight";
      color = "#f59e0b";
    } else {
      category = "Obesity";
      color = "var(--brand-danger)";
    }

    setResult({
      value: bmi.toFixed(1),
      category,
      color,
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">Unit Type</label>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={() => { setUnit("metric"); setResult(null); }} className={`btn ${unit === "metric" ? "btn-primary" : "btn-secondary"}`} style={{ flex: 1 }}>
            Metric (kg/cm)
          </button>
          <button onClick={() => { setUnit("imperial"); setResult(null); }} className={`btn ${unit === "imperial" ? "btn-primary" : "btn-secondary"}`} style={{ flex: 1 }}>
            Imperial (lbs/inches)
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Weight ({unit === "metric" ? "kg" : "lbs"})</label>
          <input
            type="number"
            className="tool-input"
            value={weight || ""}
            onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
          />
        </div>
        <div>
          <label className="tool-box__label">Height ({unit === "metric" ? "cm" : "inches"})</label>
          <input
            type="number"
            className="tool-input"
            value={height || ""}
            onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
          />
        </div>
      </div>

      <div>
        <button onClick={handleCalculate} disabled={weight <= 0 || height <= 0} className="btn btn-primary" style={{ width: "100%" }}>
          ⚖️ Calculate BMI
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem", textAlign: "center" }}>
          <label className="tool-box__label">BMI Result</label>
          <div style={{ fontSize: "3rem", fontWeight: 900, color: result.color }}>
            {result.value}
          </div>
          <div style={{ fontSize: "1.1rem", fontWeight: 700, marginTop: "0.25rem", color: result.color }}>
            {result.category}
          </div>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
            A healthy BMI range is between 18.5 and 24.9.
          </p>
        </div>
      )}
    </div>
  );
}
