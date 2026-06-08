"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function SlugClient() {
  const [text, setText] = useState("");
  const [slug, setSlug] = useState("");

  const generateSlug = () => {
    const s = text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setSlug(s);
  };

  const copySlug = () => {
    navigator.clipboard.writeText(slug);
    alert("Slug copied!");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Text to Slug Converter - SEO Friendly URLs</h1>
        <p className={styles.subtitle}>Transform your article titles and headings into clean, SEO-optimized URL slugs instantly.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="text" 
            className={toolStyles.mainInput} 
            placeholder="Enter title (e.g. 10 Best SEO Tools for 2026)" 
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className={toolStyles.actionButton} onClick={generateSlug}>Generate Slug</button>
        </div>

        {slug && (
          <div className={toolStyles.resultsArea}>
            <div className={toolStyles.slugBox} style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px dashed var(--primary-color)', marginBottom: '1.5rem' }}>
               <code style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>{slug}</code>
            </div>
            <button className={toolStyles.copyButton} onClick={copySlug}>Copy Slug</button>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Your URL Slugs Matter for SEO</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is a URL Slug?</h3>
              <p>A slug is the part of a URL that identifies a particular page in a human-readable format. For example, in the URL `example.com/blog/how-to-optimize-seo`, the slug is `how-to-optimize-seo`. It's the most important part of your link for both users and search engines.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>SEO-Friendly Link Standards</h3>
              <p>Search engines like Google use your URL to understand the context of your page. A clean slug that includes your target keywords improves your ranking potential. Our <strong>Online Slug Generator</strong> removes special characters and replaces spaces with hyphens, following industry best practices.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Create the Perfect URL Slug</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Enter Title:</strong> Type or paste your article title or heading into the input box.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Click Generate:</strong> Our tool will convert the text to lowercase, remove symbols, and add hyphens.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Copy & Implement:</strong> Use the generated slug in your CMS (WordPress, Ghost, etc.) to ensure your links are professional.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Slug Optimization FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Should I use underscores or hyphens?</h4>
                <p>Google officially recommends using **hyphens (-)** instead of underscores (_). Search engines treat hyphens as word separators, whereas underscores are seen as part of the word itself.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. How long should a slug be?</h4>
                <p>Ideally, keep your slugs between 3 to 5 words. Shorter, descriptive slugs are easier for users to remember and share on social media.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Can I include stop words like 'and' or 'the'?</h4>
                <p>For better SEO, it's often recommended to remove stop words unless they are vital to the meaning of the title. This makes your URL cleaner and more keyword-focused.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
