"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function UrlClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleEncode = () => {
    try {
      setOutput(encodeURIComponent(input));
    } catch (e) {
      alert("Error encoding URL.");
    }
  };

  const handleDecode = () => {
    try {
      setOutput(decodeURIComponent(input));
    } catch (e) {
      alert("Invalid encoded URL.");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>URL Encoder & Decoder - Clean Link Formatter</h1>
        <p className={styles.subtitle}>Safely encode or decode URLs for web development, marketing tracking, and secure data transmission.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste your URL or text here..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={6}
        />
        <div className={toolStyles.actionGroup} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button className={toolStyles.actionButton} onClick={handleEncode} style={{ flex: 1 }}>Encode URL</button>
          <button className={toolStyles.actionButton} onClick={handleDecode} style={{ flex: 1, background: 'var(--text-muted)' }}>Decode URL</button>
        </div>

        {output && (
          <div className={toolStyles.resultsArea}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Output:</label>
            <textarea 
              className={toolStyles.mainTextArea} 
              value={output}
              readOnly
              rows={6}
            />
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why URL Encoding is Crucial for Web Standards</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is URL Encoding (Percent-Encoding)?</h3>
              <p>URL encoding is a mechanism for encoding information in a Uniform Resource Identifier (URI). Characters that are not allowed in a URL (like spaces, symbols, and non-ASCII characters) must be replaced by a `%` followed by two hexadecimal digits. This ensures that the URL remains functional across all web servers and browsers.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Common Use Cases for Developers</h3>
              <p>Whether you're building API queries, handling form data, or creating tracking links (UTM parameters), correct encoding is vital. Our <strong>Advanced URL Tool</strong> provides a quick, visual way to format your strings without worrying about manual syntax errors.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Format Your URLs Online</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Link:</strong> Paste the full URL or specific query parameter you want to format.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Select Action:</strong> Use "Encode" for safe transmission or "Decode" to see the original, readable version.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Copy Result:</strong> Grab the formatted output for use in your code or marketing campaigns.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>URL Formatting FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Why does a space turn into %20?</h4>
                <p>URLs cannot contain actual space characters. %20 is the hexadecimal representation of a space in the ASCII character set.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Is it safe to decode tracking links?</h4>
                <p>Yes. Decoding allows you to see exactly what parameters (like source, medium, or campaign) are being sent within a complex tracking URL.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Does this tool support special symbols?</h4>
                <p>Yes, our tool handles all UTF-8 characters and special symbols like &, ?, #, and @ which often require specific encoding logic.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
