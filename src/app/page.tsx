"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { tools, searchTools, getToolsByCategory } from "@/lib/tools";
import { categories } from "@/lib/categories";
import { Search, ArrowRight, Shield, Zap, Globe, Sparkles } from "lucide-react";

/* ── category icon map ── */
const CAT_EMOJI: Record<string, string> = {
  "ai-tools": "🤖",
  "image-tools": "🖼️",
  "pdf-tools": "📄",
  "developer-tools": "⌨️",
  "seo-tools": "📈",
  "text-tools": "📝",
  "calculators": "🧮",
  "unit-converters": "🔄",
  "color-tools": "🎨",
  "encoding-tools": "🔐",
  "json-tools": "{ }",
  "security-tools": "🛡️",
};

export default function Home() {
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<ReturnType<typeof searchTools>>([]);
  const [dropOpen, setDropOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Sidebar Search states
  const [sideQ, setSideQ] = useState("");
  const [sideHits, setSideHits] = useState<ReturnType<typeof searchTools>>([]);
  const [sideDropOpen, setSideDropOpen] = useState(false);
  const sideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (q.trim().length > 1) { setHits(searchTools(q).slice(0, 8)); setDropOpen(true); }
    else { setHits([]); setDropOpen(false); }
  }, [q]);

  useEffect(() => {
    if (sideQ.trim().length > 1) { setSideHits(searchTools(sideQ).slice(0, 6)); setSideDropOpen(true); }
    else { setSideHits([]); setSideDropOpen(false); }
  }, [sideQ]);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setDropOpen(false);
      if (sideRef.current && !sideRef.current.contains(e.target as Node)) setSideDropOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  /* only show categories that actually have tools */
  const activeCats = categories.filter(
    (c) => tools.some((t) => t.category === c.slug)
  );

  return (
    <>
      {/* ═══════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════ */}
      <section className="hero">
        <div className="wrap">
          <span className="hero__pill">⚡ Free Online Tools — No Signup Required</span>
          <h1 className="hero__h1">
            Free Online <span>AI, PDF, Image</span><br />
            &amp; Developer Tools
          </h1>
          <p className="hero__p">
            Browser-based tools for writing, editing, converting, and building.
            100% private — your files never leave your device.
          </p>

          {/* Search */}
          <div className="hero-search" ref={ref}>
            <Search size={18} className="hero-search__icon" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="hero-search__input"
              placeholder="Search tools — e.g. merge pdf, compress image, json formatter..."
              autoComplete="off"
            />
            {dropOpen && hits.length > 0 && (
              <div className="hero-search__drop">
                {hits.map((t) => (
                  <Link key={t.slug} href={`/tools/${t.slug}`}
                    className="hero-search__hit"
                    onClick={() => { setDropOpen(false); setQ(""); }}>
                    <span className="hero-search__hit-icon">{t.icon}</span>
                    <div>
                      <div className="hero-search__hit-name">{t.title}</div>
                      <div className="hero-search__hit-cat">{t.category.replace(/-/g, " ")}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Trust pills */}
          <div className="hero__trust">
            <span><Shield size={14} /> Private &amp; Secure</span>
            <span><Zap size={14} /> Instant Results</span>
            <span><Globe size={14} /> Works Everywhere</span>
            <span><Sparkles size={14} /> AI Powered</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MAIN DIRECTORY LAYOUT (WITH SIDEBAR)
          ═══════════════════════════════════════════════ */}
      <div className="wrap home-layout-container">
        {/* Main Column */}
        <div className="home-main-col">
          <div className="tools-directory">
            {activeCats.map((cat) => {
              const catTools = getToolsByCategory(cat.slug);
              if (catTools.length === 0) return null;
              return (
                <section key={cat.slug} className="td-section" id={cat.slug}>
                  {/* Section header */}
                  <div className="td-header" style={{ borderLeftColor: cat.color }}>
                    <span className="td-header__emoji">{CAT_EMOJI[cat.slug] || cat.icon}</span>
                    <div>
                      <h2 className="td-header__title">{cat.name}</h2>
                      <p className="td-header__desc">{cat.description}</p>
                    </div>
                  </div>

                  {/* Tool links grid */}
                  <div className="td-grid">
                    {catTools.map((tool) => (
                      <Link key={tool.slug} href={`/tools/${tool.slug}`} className="td-tool">
                        <span className="td-tool__icon">{tool.icon}</span>
                        <span className="td-tool__name">{tool.title}</span>
                        {tool.isNew && <span className="td-tool__badge td-tool__badge--new">NEW</span>}
                        {tool.popular && !tool.isNew && <span className="td-tool__badge td-tool__badge--pop">★</span>}
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {/* Sidebar Column */}
        <aside className="home-sidebar-col">
          {/* Search Widget */}
          <div className="sidebar-widget" ref={sideRef}>
            <h3 className="sidebar-widget__title">Search With Shah Insights</h3>
            <div className="sidebar-search-box">
              <input
                type="text"
                value={sideQ}
                onChange={(e) => setSideQ(e.target.value)}
                placeholder="Type here to search..."
                className="sidebar-search-input"
                autoComplete="off"
              />
              <Search size={16} className="sidebar-search-icon" />
              
              {sideDropOpen && sideHits.length > 0 && (
                <div className="sidebar-search-results">
                  {sideHits.map((t) => (
                    <Link key={t.slug} href={`/tools/${t.slug}`}
                      className="sidebar-search-hit"
                      onClick={() => { setSideDropOpen(false); setSideQ(""); }}>
                      <span className="sidebar-search-hit-icon">{t.icon}</span>
                      <span className="sidebar-search-hit-name">{t.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Popular Tools Widget */}
          <div className="sidebar-widget">
            <h3 className="sidebar-widget__title">Popular Tools</h3>
            <ul className="sidebar-links-list">
              <li><Link href="/tools/ai-summarizer">AI Text Summarizer</Link></li>
              <li><Link href="/tools/ai-paraphraser">Paraphrasing Tool</Link></li>
              <li><Link href="/tools/ai-humanizer">AI Text Humanizer</Link></li>
              <li><Link href="/tools/ai-grammar-checker">Free Grammar Checker</Link></li>
              <li><Link href="/tools/image-compressor">Image Compressor</Link></li>
              <li><Link href="/tools/background-remover">Background Remover</Link></li>
              <li><Link href="/tools/merge-pdf">Merge PDF Documents</Link></li>
              <li><Link href="/tools/json-formatter">JSON Formatter</Link></li>
              <li><Link href="/tools/word-counter">Word Counter</Link></li>
              <li><Link href="/tools/age-calculator">Age Calculator</Link></li>
            </ul>
          </div>

          {/* Related Tools Widget */}
          <div className="sidebar-widget">
            <h3 className="sidebar-widget__title">Related Tools</h3>
            <ul className="sidebar-links-list">
              <li><Link href="/tools/base64-encoder-decoder">Base64 Encoder / Decoder</Link></li>
              <li><Link href="/tools/url-encoder-decoder">URL Encoder / Decoder</Link></li>
              <li><Link href="/tools/uuid-generator">UUID Generator</Link></li>
              <li><Link href="/tools/hash-generator">Hash Generator</Link></li>
              <li><Link href="/tools/keyword-density">Keyword Density Checker</Link></li>
              <li><Link href="/tools/case-converter">Case Converter</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      {/* ═══════════════════════════════════════════════
          WHY CHOOSE US
          ═══════════════════════════════════════════════ */}
      <section className="why-sec">
        <div className="wrap">
          <h2 className="why-sec__title">Why Choose Shah Insights?</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-card__icon" style={{ background: "#eef2ff", color: "#4f46e5" }}>🔒</div>
              <h3>100% Private</h3>
              <p>All processing happens in your browser. Files never leave your device.</p>
            </div>
            <div className="why-card">
              <div className="why-card__icon" style={{ background: "#fef3c7", color: "#92400e" }}>⚡</div>
              <h3>Instant &amp; Fast</h3>
              <p>No server uploads. Results generated instantly on your machine.</p>
            </div>
            <div className="why-card">
              <div className="why-card__icon" style={{ background: "#d1fae5", color: "#065f46" }}>💰</div>
              <h3>100% Free</h3>
              <p>No subscriptions, no limits, no hidden fees. Free forever.</p>
            </div>
            <div className="why-card">
              <div className="why-card__icon" style={{ background: "#fce7f3", color: "#9d174d" }}>📱</div>
              <h3>Works Everywhere</h3>
              <p>Desktop, tablet, or phone. Any browser, any operating system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════════ */}
      <section className="cta-sec">
        <div className="wrap">
          <div className="cta-box">
            <h2>Start Using Free Tools Now</h2>
            <p>No signup, no installation. Just pick a tool and go.</p>
            <a href="#ai-tools" className="cta-btn">
              Browse All Tools <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
