import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Sparkles, Code, FileText, Globe, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Curated Tool Collections – Essential Online Utilities | Shah Insights",
  description: "Browse our hand-picked tool collections tailored for software developers, content creators, students, and SEO managers. Free browser-based tools.",
  alternates: {
    canonical: "https://shahinsights.com/collections",
  },
  openGraph: {
    title: "Curated Tool Collections – Essential Online Utilities | Shah Insights",
    description: "Browse our hand-picked tool collections tailored for software developers, content creators, students, and SEO managers. Free browser-based tools.",
    url: "https://shahinsights.com/collections",
    type: "website",
    images: [
      {
        url: "https://shahinsights.com/logo.png",
        width: 512,
        height: 512,
        alt: "Shah Insights Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Curated Tool Collections – Essential Online Utilities | Shah Insights",
    description: "Browse our hand-picked tool collections tailored for software developers, content creators, students, and SEO managers. Free browser-based tools.",
  },
};

const COLLECTIONS = [
  {
    slug: "developer-toolkit",
    name: "Developer Starter Kit",
    desc: "Essential tools for debugging, encoding, formatting, and generating standard structural elements.",
    color: "#4f46e5",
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
    color: "#7c3aed",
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
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://shahinsights.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Collections",
        "item": "https://shahinsights.com/collections",
      },
    ],
  };

  return (
    <div className="page-wrap" style={{ padding: "2.5rem 0" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="wrap">
        {/* Breadcrumb */}
        <div className="tool-page__breadcrumb" style={{ marginBottom: "2rem" }}>
          <Link href="/">Home</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Collections</span>
        </div>

        {/* Section header */}
        <div className="section-header" style={{ marginBottom: "3rem", textAlign: "center" }}>
          <h1 className="section-title">Curated <span>Collections</span></h1>
          <p className="section-subtitle">Specially selected toolkits engineered to boost workspace productivity</p>
        </div>

        {/* Grid layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
          {COLLECTIONS.map((c) => {
            const Icon = c.Icon;
            return (
              <div 
                key={c.slug} 
                className="sidebar-widget" 
                style={{ 
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  background: "var(--white)",
                  border: "1px solid var(--gray-200)",
                  borderRadius: "8px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      background: `${c.color}10`,
                      color: c.color,
                      border: `1px solid ${c.color}25`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--gray-900)" }}>{c.name}</h2>
                </div>

                <p style={{ color: "var(--gray-500)", fontSize: "0.85rem", marginBottom: "1.5rem", lineHeight: 1.6, flexGrow: 1 }}>
                  {c.desc}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {c.tools.map((t) => (
                    <Link 
                      key={t.name} 
                      href={t.path} 
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "space-between", 
                        padding: "0.85rem 1rem", 
                        borderRadius: "6px", 
                        background: "var(--gray-50)", 
                        border: "1px solid var(--gray-200)", 
                        textDecoration: "none", 
                        color: "var(--gray-800)", 
                        fontWeight: 600, 
                        fontSize: "0.85rem", 
                        transition: "all 0.15s ease" 
                      }} 
                      className="td-tool-item-link"
                    >
                      <span>{t.name}</span>
                      <ArrowRight size={14} style={{ color: c.color }} />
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
