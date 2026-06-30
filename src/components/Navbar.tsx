"use client";
import { useState } from "react";
import Link from "next/link";
import { useTheme } from "../components/ThemeProvider";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link href="/" className="navbar__logo" style={{ display: "flex", alignItems: "center" }}>
          <img src="/logo.png" alt="Shah Insights Logo" style={{ height: "36px", width: "auto", borderRadius: "4px" }} />
        </Link>

        {/* Desktop Links */}
        <div className="navbar__nav">
          <Link href="/category/ai-tools" className="navbar__nav-link">AI Tools</Link>
          <Link href="/category/image-tools" className="navbar__nav-link">Image</Link>
          <Link href="/category/pdf-tools" className="navbar__nav-link">PDF</Link>
          <Link href="/category/developer-tools" className="navbar__nav-link">Developer</Link>
          <Link href="/category/calculators" className="navbar__nav-link">Calculators</Link>
          <Link href="/tools" className="navbar__nav-link">All Tools</Link>
        </div>

        <div className="navbar__actions" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Light/Dark Toggle */}
          <div className="theme-toggle-container" onClick={toggleTheme} title="Toggle Light/Dark Mode">
            <span className="theme-toggle-icon">{theme === "dark" ? "🌙" : "☀️"}</span>
            <div className={`theme-toggle-switch ${theme === "dark" ? "theme-toggle-switch--dark" : ""}`}>
              <div className="theme-toggle-thumb"></div>
            </div>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="navbar__menu-btn"
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-menu">
          <Link href="/category/ai-tools" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>🤖 AI Tools</Link>
          <Link href="/category/image-tools" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>🖼️ Image Tools</Link>
          <Link href="/category/pdf-tools" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>📄 PDF Tools</Link>
          <Link href="/category/developer-tools" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>⌨️ Developer</Link>
          <Link href="/category/calculators" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>🧮 Calculators</Link>
          <Link href="/tools" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>🔧 All Tools</Link>
        </div>
      )}
    </nav>
  );
}
