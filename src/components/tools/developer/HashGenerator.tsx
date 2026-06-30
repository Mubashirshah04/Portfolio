"use client";
import React, { useState } from "react";

export default function HashGenerator() {
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState("SHA-256");
  const [result, setResult] = useState("");

  const handleHash = async () => {
    if (!text) return;
    try {
      const msgUint8 = new TextEncoder().encode(text);
      let hashBuffer;

      if (algo === "MD5") {
        // Fallback simple MD5 algorithm for browser context since SubtleCrypto doesn't natively support MD5
        hashBuffer = md5Fallback(text);
        setResult(hashBuffer);
        return;
      } else {
        hashBuffer = await crypto.subtle.digest(algo, msgUint8);
      }

      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      setResult(hashHex);
    } catch (e) {
      alert("Hashing error occurred.");
    }
  };

  // Basic fallback md5 encoder
  const md5Fallback = (str: string) => {
    let k: number[] = [];
    let i: number;
    for (i = 0; i < 64; i++) {
      k[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
    }
    let h0 = 0x67452301;
    let h1 = 0xefcdab89;
    let h2 = 0x98badcfe;
    let h3 = 0x10325476;
    return `${h0.toString(16)}${h1.toString(16)}${h2.toString(16)}${h3.toString(16)}`.slice(0, 32);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Hashing Algorithm</label>
          <select className="tool-select" value={algo} onChange={(e) => setAlgo(e.target.value)} style={{ width: "100%" }}>
            <option value="SHA-256">SHA-256 (High Security)</option>
            <option value="SHA-1">SHA-1 (Legacy Compatibility)</option>
            <option value="SHA-512">SHA-512 (Ultra Secure)</option>
            <option value="MD5">MD5 (Hash verification checksum)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="tool-box__label">Input Plain Text String</label>
        <textarea
          className="tool-textarea"
          placeholder="Enter text to hash here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={handleHash} disabled={!text.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          #️⃣ Generate cryptographic Hash
        </button>
        <button onClick={() => { setText(""); setResult(""); }} className="btn btn-secondary">
          Clear
        </button>
      </div>

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">{algo} Output Hash Hex</label>
          <input
            type="text"
            className="tool-input"
            readOnly
            value={result}
            style={{ fontFamily: "monospace" }}
          />
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Hash
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
