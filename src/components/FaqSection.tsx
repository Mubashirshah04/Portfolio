"use client";

import React, { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section faq-section" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
      <h2 className="faq-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1.5rem", textAlign: "center" }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {faqs.map((f, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="faq-item" style={{ background: "var(--white)" }}>
              <button
                onClick={() => handleToggle(idx)}
                className="faq-question"
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  outline: "none",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "0.95rem", fontWeight: 700, textAlign: "left", paddingRight: "10px" }}>{f.q}</span>
                <span style={{
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease-in-out",
                  display: "inline-block",
                  fontSize: "0.8rem",
                  color: "var(--gray-400)",
                  flexShrink: 0
                }}>
                  ▼
                </span>
              </button>
              
              {isOpen && (
                <div className="faq-answer" style={{ color: "var(--gray-600)" }}>
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
