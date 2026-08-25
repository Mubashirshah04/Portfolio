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
        <Link href="/" className="navbar__logo" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: "36px", height: "36px", borderRadius: "10px",
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            color: "#fff", fontWeight: 900, fontSize: "1rem", letterSpacing: "-0.03em"
          }}>MS</span>
          <span style={{ fontSize: "1rem", fontWeight: 800, color: "var(--gray-900)", letterSpacing: "-0.02em" }}>Mubashir Shah</span>
        </Link>

        {/* Desktop Links */}
        <div className="navbar__nav">
          <Link href="/#projects" className="navbar__nav-link">Projects</Link>
          <Link href="/#skills" className="navbar__nav-link">Skills</Link>
          <Link href="/#services" className="navbar__nav-link">Services</Link>
          <a href="https://wa.me/923338579651" target="_blank" rel="noopener noreferrer"
            className="navbar__nav-link" style={{
              color: "#fff", fontWeight: 800,
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              padding: "8px 20px", borderRadius: "10px",
              boxShadow: "0 4px 15px rgba(79,70,229,0.3)",
              transition: "all 0.3s ease"
            }}>Hire Me</a>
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
          <Link href="/#projects" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>💼 Projects</Link>
          <Link href="/#skills" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>⚡ Skills</Link>
          <Link href="/#services" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>🛠️ Services</Link>
          <Link href="/#contact" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>📬 Contact</Link>
          <a href="https://wa.me/923338579651" target="_blank" rel="noopener noreferrer"
            className="navbar__mobile-link" style={{ color: "var(--indigo-600)", fontWeight: 800 }}
            onClick={() => setMenuOpen(false)}>💬 Hire Me on WhatsApp</a>
        </div>
      )}
    </nav>
  );
}
