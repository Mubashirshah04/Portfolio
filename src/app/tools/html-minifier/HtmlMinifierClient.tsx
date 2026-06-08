"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function HtmlMinifierClient() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const minifyHtml = () => {
    const min = input
      .replace(/<!--[\s\S]*?-->/g, "") // Remove comments
      .replace(/\s+/g, " ") // Collapse whitespace
      .replace(/>\s+</g, "><") // Remove space between tags
      .trim();
    setOutput(min);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>HTML Minifier - Compress Your Web Pages</h1>
        <p className={styles.subtitle}>Reduce HTML file size by removing unnecessary comments and whitespace for faster page loading.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste your HTML code here..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
        />
        <button className={toolStyles.actionButton} onClick={minifyHtml} style={{ width: '100%', marginTop: '1.5rem' }}>Minify HTML</button>

        {output && (
          <div className={toolStyles.resultsArea}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Minified HTML:</label>
            <pre className={toolStyles.codePreview}>
               <code>{output}</code>
            </pre>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Optimize Your Website for Speed</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is HTML Minification?</h3>
              <p>HTML minification is the process of removing redundant or unnecessary data without affecting how the browser processes the HTML. This includes code comments, formatting, and shorter variables. Our <strong>Online HTML Minifier</strong> helps you streamline your code for production use.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Benefits for Core Web Vitals</h3>
              <p>Smaller HTML files mean faster Time to First Byte (TTFB) and quicker First Contentful Paint (FCP). Google highly values these metrics as part of their **Core Web Vitals** program. Minifying your code is one of the easiest ways to squeeze extra performance out of your server.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>Step-by-Step: Minifying Your HTML</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Code:</strong> Copy your source HTML and paste it into the analyzer.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Compress:</strong> Click the minify button to strip out comments and extra spaces instantly.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Deploy:</strong> Copy the compact code and use it in your live production environment.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>HTML Minification FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Will minifying HTML break my JavaScript?</h4>
                <p>Usually, no. However, if you have inline JavaScript that relies on specific formatting or doesn't use semi-colons, it might. We recommend minifying CSS and JS separately.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Does this remove meta tags?</h4>
                <p>No. Our tool only removes "non-functional" parts of the code like comments and excessive whitespace. All your SEO meta tags remain intact.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is it worth minifying small files?</h4>
                <p>Yes. While the savings on a small file are minor, across an entire website, minifying all assets can save significant bandwidth and improve load times for mobile users.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
