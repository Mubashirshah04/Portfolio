"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function Base64Client() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleEncode = () => {
    try {
      setOutput(btoa(input));
    } catch (e) {
      alert("Invalid input for Base64 encoding.");
    }
  };

  const handleDecode = () => {
    try {
      setOutput(atob(input));
    } catch (e) {
      alert("Invalid Base64 string for decoding.");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Base64 Encoder & Decoder - Secure Online Tool</h1>
        <p className={styles.subtitle}>Instantly convert text to Base64 format or decode Base64 strings back to readable text.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Enter text or Base64 string here..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
        />
        <div className={toolStyles.actionGroup} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button className={toolStyles.actionButton} onClick={handleEncode} style={{ flex: 1 }}>Encode to Base64</button>
          <button className={toolStyles.actionButton} onClick={handleDecode} style={{ flex: 1, background: 'var(--text-muted)' }}>Decode from Base64</button>
        </div>

        {output && (
          <div className={toolStyles.resultsArea}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Output:</label>
            <textarea 
              className={toolStyles.mainTextArea} 
              value={output}
              readOnly
              rows={8}
            />
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Understanding Base64 Encoding</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is Base64?</h3>
              <p>Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format. It is widely used when there is a need to encode binary data that needs to be stored and transferred over media that are designed to deal with textual data.</p>
              <p>Common use cases include embedding images in HTML/CSS or sending attachments in emails.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Why Use an Online Base64 Tool?</h3>
              <p>Developers often need to quickly check the content of an encoded string or prepare data for transmission. Our <strong>Advanced Base64 Tool</strong> provides a lightning-fast interface to handle both encoding and decoding without the need for complex command-line scripts.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the Base64 Converter</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Data:</strong> Paste the text you want to encode or the Base64 string you want to decode.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Choose Action:</strong> Click either "Encode" to transform text into Base64 or "Decode" to revert it to plain text.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Get Result:</strong> The output will appear instantly in the box below for you to copy.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Base64 Tool FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Is Base64 a form of encryption?</h4>
                <p>No. Base64 is an <strong>encoding</strong> scheme, not encryption. It is used to transform data into a safe format for transmission, but it does not provide any security or privacy.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I encode images into Base64?</h4>
                <p>Yes, though this specific tool is optimized for text. Encoding images allows you to embed them directly into your website's code to reduce HTTP requests.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is my data kept private?</h4>
                <p>Yes. All encoding and decoding are performed locally in your browser using JavaScript. No data is sent to our servers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
