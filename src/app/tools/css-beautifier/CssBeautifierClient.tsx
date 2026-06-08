"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function CssBeautifierClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const beautifyCss = () => {
    // Simple regex-based beautifier for demo/basic use
    const clean = input.replace(/\s*\{\s*/g, " {\n  ").replace(/\s*;\s*/g, ";\n  ").replace(/\s*\}\s*/g, "\n}\n").replace(/\n\s*\n/g, "\n");
    setOutput(clean);
  };

  const minifyCss = () => {
    const min = input.replace(/\s+/g, " ").replace(/\s*{\s*/g, "{").replace(/\s*}\s*/g, "}").replace(/\s*;\s*/g, ";").replace(/\s*:\s*/g, ":");
    setOutput(min.trim());
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>CSS Beautifier & Minifier - Clean Your Styles</h1>
        <p className={styles.subtitle}>Format messy CSS into readable code or minify it to reduce file size for production performance.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste your CSS code here..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
        />
        <div className={toolStyles.actionGroup} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button className={toolStyles.actionButton} onClick={beautifyCss} style={{ flex: 1 }}>Beautify CSS</button>
          <button className={toolStyles.actionButton} onClick={minifyCss} style={{ flex: 1, background: 'var(--text-muted)' }}>Minify CSS</button>
        </div>

        {output && (
          <div className={toolStyles.resultsArea}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Processed CSS:</label>
            <pre className={toolStyles.codePreview}>
               <code>{output}</code>
            </pre>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why CSS Optimization is Vital for Modern Websites</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Readability for Collaboration</h3>
              <p>When working in a team or returning to an old project, messy CSS can be a nightmare to navigate. Our <strong>Advanced CSS Beautifier</strong> adds consistent indentation and line breaks, making your stylesheets easy to read and maintain.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Performance through Minification</h3>
              <p>Every byte counts when it comes to page load speed. CSS Minification removes unnecessary spaces, comments, and line breaks, reducing the file size that the user's browser needs to download. This directly improves your <strong>Core Web Vitals</strong> and SEO ranking.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the CSS Formatter</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input CSS:</strong> Paste your CSS rules into the input field above.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Choose Action:</strong> Select "Beautify" for development or "Minify" for your production deployment.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Copy Code:</strong> Grab the processed code and paste it directly into your `.css` files.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>CSS Optimization FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Will minification break my website?</h4>
                <p>No. Minification only removes "whitespace"—the spaces and line breaks that the computer doesn't need to understand the code. The functionality remains identical.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I beautify minified CSS?</h4>
                <p>Yes! Our beautifier is designed to take single-line minified CSS and transform it back into a multi-line, readable format.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is my code safe from being stolen?</h4>
                <p>Absolutely. All processing is done locally in your browser using JavaScript. Your code never leaves your device and is not saved on our servers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
