"use client";

import React, { useState } from "react";

const conversionFactors: Record<string, Record<string, number>> = {
  length: {
    Meter: 1,
    Kilometer: 1000,
    Centimeter: 0.01,
    Mile: 1609.34,
    Yard: 0.9144,
    Foot: 0.3048,
    Inch: 0.0254,
  },
  weight: {
    Kilogram: 1,
    Gram: 0.001,
    Pound: 0.453592,
    Ounce: 0.0283495,
  },
  speed: {
    "Meters/Sec": 1,
    "Kilometers/Hour": 0.277778,
    "Miles/Hour": 0.44704,
    Knots: 0.514444,
  }
};

export default function UnitConverter() {
  const [category, setCategory] = useState<"length" | "weight" | "speed" | "temp">("length");
  const [val, setVal] = useState("1");
  const [fromUnit, setFromUnit] = useState("Meter");
  const [toUnit, setToUnit] = useState("Foot");
  const [result, setResult] = useState<number | null>(null);

  const handleConvert = () => {
    const num = parseFloat(val);
    if (isNaN(num)) return;

    if (category === "temp") {
      // Temperature conversion formulas
      if (fromUnit === "Celsius" && toUnit === "Fahrenheit") {
        setResult(num * 1.8 + 32);
      } else if (fromUnit === "Fahrenheit" && toUnit === "Celsius") {
        setResult((num - 32) / 1.8);
      } else if (fromUnit === "Celsius" && toUnit === "Kelvin") {
        setResult(num + 273.15);
      } else if (fromUnit === "Kelvin" && toUnit === "Celsius") {
        setResult(num - 273.15);
      } else if (fromUnit === toUnit) {
        setResult(num);
      } else {
        alert("Unsupported temperature combination");
      }
      return;
    }

    const factors = conversionFactors[category];
    const baseVal = num * factors[fromUnit]; // convert to base unit
    const converted = baseVal / factors[toUnit]; // convert to target unit
    setResult(converted);
  };

  const handleCategoryChange = (cat: typeof category) => {
    setCategory(cat);
    setResult(null);
    if (cat === "length") { setFromUnit("Meter"); setToUnit("Foot"); }
    else if (cat === "weight") { setFromUnit("Kilogram"); setToUnit("Pound"); }
    else if (cat === "speed") { setFromUnit("Kilometers/Hour"); setToUnit("Miles/Hour"); }
    else if (cat === "temp") { setFromUnit("Celsius"); setToUnit("Fahrenheit"); }
  };

  return (
    <div className="tool-box">
      {/* Category Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        <button className={`btn ${category === "length" ? "btn-primary" : "btn-secondary"}`} onClick={() => handleCategoryChange("length")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          📏 Length
        </button>
        <button className={`btn ${category === "weight" ? "btn-primary" : "btn-secondary"}`} onClick={() => handleCategoryChange("weight")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          ⚖️ Weight
        </button>
        <button className={`btn ${category === "speed" ? "btn-primary" : "btn-secondary"}`} onClick={() => handleCategoryChange("speed")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          🚀 Speed
        </button>
        <button className={`btn ${category === "temp" ? "btn-primary" : "btn-secondary"}`} onClick={() => handleCategoryChange("temp")} style={{ height: "36px", padding: "0 14px", fontSize: "0.85rem" }}>
          🌡️ Temperature
        </button>
      </div>

      {/* Grid Inputs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", alignItems: "end", marginBottom: "1.5rem" }}>
        <div className="tool-box__group">
          <label className="tool-box__label">Value</label>
          <input
            type="number"
            className="tool-input"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="e.g. 1"
          />
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">From</label>
          <select
            className="tool-select"
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            {category === "temp"
              ? ["Celsius", "Fahrenheit", "Kelvin"].map((u) => <option key={u} value={u}>{u}</option>)
              : Object.keys(conversionFactors[category]).map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <div className="tool-box__group">
          <label className="tool-box__label">To</label>
          <select
            className="tool-select"
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            {category === "temp"
              ? ["Celsius", "Fahrenheit", "Kelvin"].map((u) => <option key={u} value={u}>{u}</option>)
              : Object.keys(conversionFactors[category]).map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <button className="btn btn-primary" onClick={handleConvert} style={{ width: "100%", marginBottom: "1.5rem" }}>
        🔄 Convert Units
      </button>

      {result !== null && (
        <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "8px", textAlign: "center" }}>
          <div style={{ fontSize: "0.85rem", color: "var(--gray-500)", fontWeight: 700, textTransform: "uppercase" }}>Conversion Result</div>
          <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--indigo-600)", marginTop: "6px" }}>
            {val} {fromUnit} = {result.toFixed(4)} {toUnit}
          </div>
        </div>
      )}
    </div>
  );
}
