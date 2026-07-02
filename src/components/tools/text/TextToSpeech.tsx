"use client";

import React, { useState, useEffect } from "react";

export default function TextToSpeech() {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const available = window.speechSynthesis.getVoices();
        setVoices(available);
        if (available.length > 0 && !selectedVoiceName) {
          // Select default English voice if possible
          const engVoice = available.find((v) => v.lang.startsWith("en"));
          setSelectedVoiceName(engVoice ? engVoice.name : available[0].name);
        }
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const handleSpeak = () => {
    if (!text || !window.speechSynthesis) return;

    // Stop current voice if speaking
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const selected = voices.find((v) => v.name === selectedVoiceName);
    if (selected) {
      utterance.voice = selected;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="tool-box" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div className="tool-box__group">
        <label className="tool-box__label">Enter text to read out loud</label>
        <textarea
          className="tool-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your content here to convert it into clear voice audio..."
          style={{ minHeight: "120px" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        
        {/* Voice Selector */}
        <div className="tool-box__group">
          <label className="tool-box__label">Choose Audio Voice</label>
          <select
            className="tool-select"
            value={selectedVoiceName}
            onChange={(e) => setSelectedVoiceName(e.target.value)}
            style={{ width: "100%", height: "42px", borderRadius: "6px", border: "1px solid var(--gray-200)", padding: "0 10px" }}
          >
            {voices.length > 0 ? (
              voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))
            ) : (
              <option>No system voices found</option>
            )}
          </select>
        </div>

        {/* Speed Slider */}
        <div className="tool-box__group">
          <label className="tool-box__label">Speech Speed: {rate}x</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
            style={{ width: "100%", accentColor: "var(--indigo-600)", marginTop: "10px" }}
          />
        </div>
      </div>

      <div className="tool-actions" style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
        <button className="btn btn-primary" onClick={handleSpeak} disabled={!text || isSpeaking} style={{ flexGrow: 1 }}>
          🗣️ Speak Text Out Loud
        </button>
        {isSpeaking && (
          <button className="btn btn-secondary" onClick={handleStop} style={{ background: "#ef4444", color: "#fff", border: "none" }}>
            ⏹ Stop
          </button>
        )}
      </div>
    </div>
  );
}
