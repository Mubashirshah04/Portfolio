"use client";
import React, { useState } from "react";

export default function JwtDecoder() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState("");
  const [payload, setPayload] = useState("");
  const [error, setError] = useState("");

  const handleDecode = () => {
    setError("");
    setHeader("");
    setPayload("");

    const parts = token.trim().split(".");
    if (parts.length !== 3) {
      setError("Invalid JWT: A valid token must contain three parts separated by dots (.)");
      return;
    }

    try {
      const decodedHeader = JSON.parse(decodeBase64(parts[0]));
      const decodedPayload = JSON.parse(decodeBase64(parts[1]));

      setHeader(JSON.stringify(decodedHeader, null, 2));
      setPayload(JSON.stringify(decodedPayload, null, 2));
    } catch (e: any) {
      setError(`Failed to decode token segments: ${e.message}`);
    }
  };

  const decodeBase64 = (str: string) => {
    let output = str.replace(/-/g, "+").replace(/_/g, "/");
    switch (output.length % 4) {
      case 0:
        break;
      case 2:
        output += "==";
        break;
      case 3:
        output += "=";
        break;
      default:
        throw new Error("Illegal base64url string!");
    }
    return decodeURIComponent(
      atob(output)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <label className="tool-box__label">JSON Web Token (JWT)</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste encoded token string here..."
          value={token}
          onChange={(e) => setToken(e.target.value)}
          style={{ minHeight: "100px" }}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={handleDecode} disabled={!token.trim()} className="btn btn-primary" style={{ flex: 1 }}>
          🔑 Decode JWT Claims
        </button>
        <button onClick={() => { setToken(""); setHeader(""); setPayload(""); setError(""); }} className="btn btn-secondary">
          Clear
        </button>
      </div>

      {error && (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "var(--radius-md)", color: "var(--brand-danger)" }}>
          {error}
        </div>
      )}

      {(header || payload) && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <div>
            <label className="tool-box__label">Token Header</label>
            <pre style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: "8px", overflowX: "auto", fontSize: "0.85rem", fontFamily: "monospace", minHeight: "150px" }}>
              {header}
            </pre>
          </div>
          <div>
            <label className="tool-box__label">Token Payload / Claims</label>
            <pre style={{ padding: "1rem", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: "8px", overflowX: "auto", fontSize: "0.85rem", fontFamily: "monospace", minHeight: "150px" }}>
              {payload}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
