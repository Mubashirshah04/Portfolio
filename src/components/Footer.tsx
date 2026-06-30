"use client";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link href="/" className="footer__brand-name" style={{ display: "inline-block" }}>
              <img src="/logo.png" alt="Shah Insights Logo" style={{ height: "36px", width: "auto", borderRadius: "4px" }} />
            </Link>
            <p className="footer__brand-desc">
              Free browser-based AI, PDF, Image &amp; Developer tools.
              No downloads, no signups, 100% private. Everything runs
              locally inside your browser.
            </p>
          </div>

          <div>
            <h3 className="footer__col-title">Popular Tools</h3>
            <ul className="footer__links">
              <li><Link href="/tools/ai-summarizer">AI Summarizer</Link></li>
              <li><Link href="/tools/image-compressor">Image Compressor</Link></li>
              <li><Link href="/tools/merge-pdf">Merge PDF</Link></li>
              <li><Link href="/tools/json-formatter">JSON Formatter</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Categories</h3>
            <ul className="footer__links">
              <li><Link href="/category/ai-tools">AI Tools</Link></li>
              <li><Link href="/category/pdf-tools">PDF Tools</Link></li>
              <li><Link href="/category/image-tools">Image Tools</Link></li>
              <li><Link href="/category/developer-tools">Dev Tools</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Company</h3>
            <ul className="footer__links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Shah Insights. All rights reserved.</span>
          <div style={{ display: "flex", gap: "12px" }}>
            <Link href="/sitemap.xml">Sitemap</Link>
            <Link href="/robots.txt">Robots</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
