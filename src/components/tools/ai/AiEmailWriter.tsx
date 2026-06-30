"use client";
import React, { useState } from "react";

export default function AiEmailWriter() {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleProcess = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "email", prompt, tone }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result);
      }
    } catch (err: any) {
      setError("An error occurred while communicating with the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
        <div>
          <label className="tool-box__label">Email Tone / Mood</label>
          <select 
            className="tool-select" 
            value={tone} 
            onChange={(e) => setTone(e.target.value)}
            style={{ width: "100%" }}
          >
            <option value="professional">💼 Business Professional</option>
            <option value="friendly">😊 Casual &amp; Friendly</option>
            <option value="urgent">🚨 Urgent &amp; Direct</option>
            <option value="persuasive">📈 Pitch / Sales / Persuasive</option>
            <option value="apologetic">🙇 Apologetic</option>
          </select>
        </div>
      </div>

      <div>
        <label className="tool-box__label">Describe what this email is about</label>
        <textarea
          className="tool-textarea"
          placeholder="Example: Ask my manager for a project deadline extension of 3 days due to API integration issues..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ minHeight: "120px" }}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button
          onClick={handleProcess}
          disabled={loading || !prompt.trim()}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          {loading ? "Writing email draft..." : "📧 Generate Email"}
        </button>
        <button
          onClick={() => { setPrompt(""); setResult(""); setError(""); }}
          className="btn btn-secondary"
        >
          Clear
        </button>
      </div>

      {error && (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "var(--radius-md)", color: "var(--brand-danger)" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">Generated Draft</label>
          <div 
            style={{ 
              padding: "1rem", 
              backgroundColor: "var(--bg-secondary)", 
              border: "1.5px solid var(--border-color)", 
              borderRadius: "var(--radius-md)", 
              whiteSpace: "pre-wrap",
              minHeight: "150px"
            }}
          >
            {result}
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={() => navigator.clipboard.writeText(result)} className="btn btn-secondary btn-sm">
              📋 Copy Result
            </button>
            <button 
              onClick={() => {
                const blob = new Blob([result], { type: "text/plain;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "email-draft.txt";
                link.click();
                URL.revokeObjectURL(url);
              }} 
              className="btn btn-secondary btn-sm"
            >
              💾 Download File
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
