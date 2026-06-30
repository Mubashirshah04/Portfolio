import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Sparkles, Code, ImageIcon, FileText, Globe, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Shah Insights — Curated Tool Collections",
  description: "Browse our hand-picked tool collections tailored for software developers, content creators, students, and SEO managers.",
};

const COLLECTIONS = [
  {
    slug: "developer-toolkit",
    name: "Developer Starter Kit",
    desc: "Essential tools for debugging, encoding, formatting, and generating standard structural elements.",
    color: "#6366f1",
    Icon: Code,
    tools: [
      { name: "JSON Formatter", path: "/tools/json-formatter" },
      { name: "Base64 Encoder/Decoder", path: "/tools/base64-encoder-decoder" },
      { name: "URL Encoder/Decoder", path: "/tools/url-encoder-decoder" },
      { name: "JWT Decoder", path: "/tools/jwt-decoder" },
      { name: "UUID Generator", path: "/tools/uuid-generator" },
    ]
  },
  {
    slug: "content-creator",
    name: "Content Creator Toolkit",
    desc: "Utilities to polish text copy, compress layout resources, and remove green-screens or backgrounds.",
    color: "#a855f7",
    Icon: Sparkles,
    tools: [
      { name: "Image Compressor", path: "/tools/image-compressor" },
      { name: "Background Remover", path: "/tools/background-remover" },
      { name: "Word Counter", path: "/tools/word-counter" },
      { name: "Case Converter", path: "/tools/case-converter" },
    ]
  },
  {
    slug: "pdf-essentials",
    name: "PDF Essentials",
    desc: "Perform advanced operations like joining pages, splitting extracts, or converting documents to images offline.",
    color: "#06b6d4",
    Icon: FileText,
    tools: [
      { name: "Merge PDF", path: "/tools/merge-pdf" },
      { name: "Split PDF", path: "/tools/split-pdf" },
      { name: "Rotate PDF", path: "/tools/rotate-pdf" },
      { name: "PDF to Image", path: "/tools/pdf-to-image" },
    ]
  },
  {
    slug: "seo-toolkit",
    name: "SEO Toolkit",
    desc: "Generate clean site tags and inspect keyword saturation to optimize page readability.",
    color: "#10b981",
    Icon: Globe,
    tools: [
      { name: "Meta Tag Generator", path: "/tools/meta-tag-generator" },
      { name: "OpenGraph Generator", path: "/tools/opengraph-generator" },
      { name: "Keyword Density Checker", path: "/tools/keyword-density" },
    ]
  }
];

export default function CollectionsPage() {
  return (
    <div style={{ padding: "8rem 2rem 4rem" }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: "4rem" }}>
          <h1 className="section-title">Curated <span>Collections</span></h1>
          <p className="section-subtitle">Specially selected toolkits engineered to boost workspace productivity</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          {COLLECTIONS.map((c) => {
            const Icon = c.Icon;
            return (
              <div key={c.slug} style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-lg)", padding: "2.5rem", boxShadow: "var(--shadow-card-glow)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: `${c.color}10`, color: c.color, border: `1px solid ${c.color}20`, display: "flex", alignItems: "center", justifyCenter: "center", displayFlex: "flex", justifyContent: "center" }}>
                    <Icon size={26} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)" }}>{c.name}</h2>
                    <span style={{ fontSize: "0.8rem", color: varColor(c.color), fontWeight: 700 }}>{c.tools.length} Curated Tools</span>
                  </div>
                </div>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "2rem", lineHeight: 1.7 }}>
                  {c.desc}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem" }}>
                  {c.tools.map((t) => (
                    <Link key={t.name} href={t.path} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem", borderRadius: "8px", background: "var(--bg-space)", border: "1px solid var(--border-subtle)", textDecoration: "none", color: "var(--text-primary)", fontWeight: 650, fontSize: "0.9rem", transition: "all 0.2s ease" }} className="collection-tool-item">
                      <span>{t.name}</span>
                      <ArrowRight size={16} style={{ color: varColor(c.color) }} />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function varColor(color: string) {
  return color;
}
