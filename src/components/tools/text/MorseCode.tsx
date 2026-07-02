"use client";

import React, { useState } from "react";

const morseMap: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
  I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
  Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..",
  "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....",
  "6": "-....", "7": "--...", "8": "---..", "9": "----.", "0": "-----",
  " ": "/"
};

const reverseMorseMap = Object.entries(morseMap).reduce((acc, [key, val]) => {
  acc[val] = key;
  return acc;
}, {} as Record<string, string>);

export default function MorseCode() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleEncode = () => {
    const res = input
      .toUpperCase()
      .split("")
      .map((char) => morseMap[char] || char)
      .join(" ");
    setOutput(res);
  };

  const handleDecode = () => {
    const res = input
      .split(" ")
      .map((code) => reverseMorseMap[code] || code)
      .join("")
      .replace(/\s*\/\s*/g, " ");
    setOutput(res);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  return (
    <div className="tool-box">
      <div className="tool-box__group">
        <label className="tool-box__label">Input Text or Morse Code</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text (e.g. SOS) to encode, or Morse Code (e.g. ... --- ...) to decode. Separate Morse letters with spaces."
          style={{ minHeight: "120px" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", margin: "1rem 0" }}>
        <button className="btn btn-primary" onClick={handleEncode} disabled={!input}>
          ➡ Encode to Morse
        </button>
        <button className="btn btn-primary" onClick={handleDecode} disabled={!input}>
          ⬅ Decode to Text
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Translation Result</label>
          <pre
            className="tool-pre"
            style={{
              padding: "1rem",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-200)",
              borderRadius: "6px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              fontSize: "1.1rem",
              fontFamily: "monospace",
              color: "var(--gray-800)",
            }}
          >
            {output}
          </pre>
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Result
          </button>
        </div>
      )}
    </div>
  );
}
