"use client";
import React, { useState } from "react";

export default function AiParaphraser() {
  const [text, setText] = useState("");
  const [style, setStyle] = useState("formal");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleProcess = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "paraphrase", text, style }),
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
      <div>
        <label className="tool-box__label">Rewrite Style / Tone</label>
        <select 
          className="tool-select" 
          value={style} 
          onChange={(e) => setStyle(e.target.value)}
          style={{ width: "100%" }}
        >
          <option value="formal">👔 Professional &amp; Formal</option>
          <option value="casual">😊 Friendly &amp; Casual</option>
          <option value="creative">🎨 Artistic &amp; Creative</option>
          <option value="academic">📚 Scientific &amp; Academic</option>
          <option value="simplified">⚡ Simplified &amp; Clear</option>
        </select>
      </div>

      <div>
        <label className="tool-box__label">Original Text</label>
        <textarea
          className="tool-textarea"
          placeholder="Paste or type the text you want to paraphrase..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <button
          onClick={handleProcess}
          disabled={loading || !text.trim()}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          {loading ? "Paraphrasing text..." : "✏️ Paraphrase Now"}
        </button>
        <button
          onClick={() => { setText(""); setResult(""); setError(""); }}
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
          <label className="tool-box__label">Paraphrased Output</label>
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
                link.download = `paraphrased-${style}.txt`;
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
