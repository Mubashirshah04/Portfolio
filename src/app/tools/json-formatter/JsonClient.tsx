"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function JsonClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const formatJson = () => {
    setError("");
    try {
      const obj = JSON.parse(input);
      setOutput(JSON.stringify(obj, null, 2));
    } catch (e: any) {
      setError("Invalid JSON: " + e.message);
      setOutput("");
    }
  };

  const minifyJson = () => {
    setError("");
    try {
      const obj = JSON.parse(input);
      setOutput(JSON.stringify(obj));
    } catch (e: any) {
      setError("Invalid JSON: " + e.message);
      setOutput("");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>JSON Formatter & Validator - Clean Data Structure</h1>
        <p className={styles.subtitle}>Format, minify, and validate your JSON data instantly for better readability and debugging.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste your raw JSON code here..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
        />
        <div className={toolStyles.actionGroup} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button className={toolStyles.actionButton} onClick={formatJson} style={{ flex: 1 }}>Beautify JSON</button>
          <button className={toolStyles.actionButton} onClick={minifyJson} style={{ flex: 1, background: 'var(--text-muted)' }}>Minify JSON</button>
        </div>

        {error && <p className={toolStyles.errorText}>{error}</p>}

        {output && (
          <div className={toolStyles.resultsArea}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Formatted Result:</label>
            <pre className={toolStyles.codePreview}>
               <code>{output}</code>
            </pre>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Professional Developers Use JSON Formatters</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Readability & Debugging</h3>
              <p>Raw JSON from APIs is often minified (all on one line), making it nearly impossible for humans to read or debug. Our <strong>Advanced JSON Formatter</strong> expands the data with proper indentation and nesting, allowing you to see the structure of your data at a glance.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>JSON Validation</h3>
              <p>One missing comma or a misplaced bracket can break your entire application. Our tool doesn't just format; it validates your data in real-time. If there is a syntax error, we provide the exact error message so you can fix it immediately.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Format Your JSON Data</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Paste Raw Code:</strong> Copy your unformatted JSON string into the input area.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Choose Mode:</strong> Click "Beautify" for readable code or "Minify" for a compact version suitable for production.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Copy & Use:</strong> Once formatted, your clean code is ready to be used in your project.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>JSON Formatting FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. What is the difference between Beautify and Minify?</h4>
                <p>Beautify adds spaces and line breaks for human readability. Minify removes all extra characters to reduce file size for faster API responses.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I use this for deep nested objects?</h4>
                <p>Yes. Our formatter handles infinite levels of nesting and arrays, maintaining proper indentation throughout the document.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is my JSON data private?</h4>
                <p>Yes. All parsing and formatting happen entirely in your browser using the built-in JSON object. Your data never leaves your computer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
