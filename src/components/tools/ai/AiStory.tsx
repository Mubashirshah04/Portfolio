"use client";

import React, { useState } from "react";

export default function AiStory() {
  const [topic, setTopic] = useState("");
  const [genre, setGenre] = useState("Fantasy");
  const [characterName, setCharacterName] = useState("");
  const [tone, setTone] = useState("creative");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateStory = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setResult("");

    // Build creative story prompt
    const promptText = `Write a creative and engaging ${genre} story based on this premise: "${topic}". 
Primary Character Name: "${characterName || "Protagonist"}". 
Tone of the story: ${tone}. 
Format it with a title at the top, followed by 3-5 well-structured paragraphs.`;

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "default", text: promptText }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result);
      }
    } catch (err) {
      setError("An error occurred while generating your story.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setTopic("");
    setCharacterName("");
    setResult("");
    setError("");
  };

  return (
    <div className="tool-box" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        
        {/* Character */}
        <div className="tool-box__group">
          <label className="tool-box__label">Character Name (Optional)</label>
          <input
            type="text"
            className="tool-input"
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            placeholder="e.g. Leo, Aurora"
          />
        </div>

        {/* Genre */}
        <div className="tool-box__group">
          <label className="tool-box__label">Story Genre</label>
          <select
            className="tool-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            <option value="Fantasy">Fantasy</option>
            <option value="Science Fiction">Science Fiction</option>
            <option value="Mystery">Mystery</option>
            <option value="Adventure">Adventure</option>
            <option value="Drama">Drama</option>
          </select>
        </div>
      </div>

      <div className="tool-box__group">
        <label className="tool-box__label">Describe your story idea or plot theme</label>
        <textarea
          className="tool-textarea"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. A young wizard finds a forgotten map hidden inside the library archives..."
          style={{ minHeight: "100px" }}
        />
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px" }}>
        <button className="btn btn-primary" onClick={handleGenerateStory} disabled={loading || !topic.trim()} style={{ flexGrow: 1 }}>
          {loading ? "Generating Story..." : "🔮 Generate AI Story"}
        </button>
        <button className="btn btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>

      {error && (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "6px", color: "var(--brand-danger)" }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ borderTop: "1px solid var(--gray-200)", paddingTop: "1.5rem" }}>
          <label className="tool-box__label">AI Story Output</label>
          <div
            style={{
              padding: "1.25rem",
              background: "var(--gray-50)",
              border: "1px solid var(--gray-200)",
              borderRadius: "6px",
              whiteSpace: "pre-wrap",
              minHeight: "200px",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              color: "var(--gray-800)",
            }}
          >
            {result}
          </div>
          <button className="btn btn-secondary" onClick={handleCopy} style={{ marginTop: "10px" }}>
            📋 Copy Story
          </button>
        </div>
      )}
    </div>
  );
}
