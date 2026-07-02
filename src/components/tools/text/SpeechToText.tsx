"use client";

import React, { useState, useEffect, useRef } from "react";

export default function SpeechToText() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check browser support
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSupportMessage("Your browser does not support Web Speech Recognition. Please try Google Chrome or MS Edge.");
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";

    rec.onresult = (event: any) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + " ";
        }
      }
      if (finalTranscript) {
        setTranscript((prev) => prev + finalTranscript);
      }
    };

    rec.onerror = (e: any) => {
      console.error("Speech recognition error:", e);
      setIsListening(false);
    };

    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;
  }, []);

  const handleToggleListen = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript);
    alert("Copied to clipboard!");
  };

  const handleClear = () => {
    setTranscript("");
  };

  return (
    <div className="tool-box" style={{ textAlign: "center" }}>
      {supportMessage ? (
        <div style={{ padding: "1rem", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid var(--brand-danger)", borderRadius: "6px", color: "var(--brand-danger)" }}>
          {supportMessage}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <p style={{ fontSize: "0.95rem", color: "var(--gray-500)", fontWeight: 600 }}>
            Click the microphone button to start voice typing. Speak clearly into your device microphone.
          </p>

          <div>
            <button
              onClick={handleToggleListen}
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: isListening ? "#ef4444" : "var(--indigo-600)",
                color: "#fff",
                border: "none",
                fontSize: "2rem",
                cursor: "pointer",
                boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                animation: isListening ? "pulseMic 1.5s infinite" : "none"
              }}
              title={isListening ? "Stop listening" : "Start listening"}
            >
              {isListening ? "⏹" : "🎤"}
            </button>
            <div style={{ fontSize: "0.85rem", fontWeight: 700, color: isListening ? "#ef4444" : "var(--gray-500)", marginTop: "12px" }}>
              {isListening ? "Listening... Speak now!" : "Click to Start"}
            </div>
          </div>

          <div className="tool-box__group" style={{ textAlign: "left" }}>
            <label className="tool-box__label">Transcribed Text</label>
            <textarea
              className="tool-textarea"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Your voice transcription will appear here in real-time..."
              style={{ minHeight: "150px" }}
            />
          </div>

          <div className="tool-actions" style={{ display: "flex", gap: "10px", justifyContent: "flex-start" }}>
            <button className="btn btn-primary" onClick={handleCopy} disabled={!transcript}>
              📋 Copy Transcript
            </button>
            <button className="btn btn-secondary" onClick={handleClear} disabled={!transcript}>
              Clear
            </button>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulseMic {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}} />
    </div>
  );
}
