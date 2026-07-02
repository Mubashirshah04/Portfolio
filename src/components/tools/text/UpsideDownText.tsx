"use client";

import React, { useState } from "react";

const flipMap: Record<string, string> = {
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴂ",
  j: "f", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ",
  s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
  A: "∀", B: "ᗺ", C: "Ɔ", D: "◖", E: "Ǝ", F: "Ⅎ", G: "פ", H: "H", I: "I",
  J: "ſ", K: "ʞ", L: "˥", M: "W", N: "N", O: "O", P: "Ԁ", Q: "Ό", R: "ᴚ",
  S: "S", T: "┴", U: "∩", V: "Λ", W: "M", X: "X", Y: "⅄", Z: "Z",
  "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ", "5": "ϛ", "6": "9", "7": "ㄥ", "8": "8", "9": "6", "0": "0",
  ".": "˙", ",": "'", "'": ",", "\"": "„", "?": "¿", "!": "¡", "(": ")", ")": "(", "[": "]", "]": "[",
  "{": "}", "}": "{", "<": ">", ">": "<", "_": "‾", "&": "⅋", ";": "⸵"
};

export default function UpsideDownText() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleFlip = () => {
    const flipped = input
      .split("")
      .reverse()
      .map((char) => flipMap[char] || char)
      .join("");
    setOutput(flipped);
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
        <label className="tool-box__label">Enter text to flip upside down</label>
        <textarea
          className="tool-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste your text here..."
          style={{ minHeight: "120px" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", margin: "1rem 0" }}>
        <button className="btn btn-primary" onClick={handleFlip} disabled={!input}>
          🙃 Flip Upside Down
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {output && (
        <div className="tool-box__group" style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Flipped Output</label>
          <pre
            className="tool-pre"
            style={{
              padding: "1rem",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-200)",
              borderRadius: "6px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              fontSize: "1.05rem",
              fontFamily: "monospace",
              color: "var(--gray-800)",
            }}
          >
            {output}
          </pre>
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Flipped Text
          </button>
        </div>
      )}
    </div>
  );
}
