"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function WordCounterClient() {
  const [text, setText] = useState("");

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Advanced Word Counter - Professional Writing Tool</h1>
        <p className={styles.subtitle}>Track word count, character count, and estimated reading time for your articles and essays.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.statsGrid}>
           <div className={toolStyles.statBox}>
              <strong>{wordCount}</strong>
              <span>Words</span>
           </div>
           <div className={toolStyles.statBox}>
              <strong>{charCount}</strong>
              <span>Characters</span>
           </div>
           <div className={toolStyles.statBox}>
              <strong>{readingTime} min</strong>
              <span>Reading Time</span>
           </div>
        </div>

        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste or type your text here..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
        />
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Use a Professional Word Counter?</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>For Bloggers & SEO Writers</h3>
              <p>Search engines like Google often prioritize long-form content. Most top-ranking articles have a word count between 1,500 and 2,500 words. Using our <strong>Advanced Word Counter</strong> helps you ensure your blog posts are long enough to cover a topic comprehensively while maintaining optimal keyword density.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>For Students & Researchers</h3>
              <p>Academic essays and research papers always come with strict word or character limits. Our tool provides a precise count that includes spaces and punctuation, helping you stay within your university's guidelines without any guesswork.</p>
            </article>
          </div>

          <div className={toolStyles.featureDetailedSection}>
             <h2>Detailed Text Analysis Features</h2>
             <div className={toolStyles.featureGrid}>
                <div className={toolStyles.featureItem}>
                  <h4>⏱️ Reading Time Estimate</h4>
                  <p>Understand how long it will take for an average reader to consume your content. This is great for email newsletters and blog introductions.</p>
                </div>
                <div className={toolStyles.featureItem}>
                  <h4>📊 Real-time Counting</h4>
                  <p>Our tool updates instantly as you type. No need to click "Calculate"—get feedback at the speed of thought.</p>
                </div>
                <div className={toolStyles.featureItem}>
                  <h4>🛡️ Data Privacy</h4>
                  <p>Your writing is your property. We don't save or transmit your text to any server. All counting happens within your browser session.</p>
                </div>
             </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Word Counter FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Does the counter include spaces?</h4>
                <p>The character counter includes all spaces and symbols. The word counter uses smart logic to count only actual words separated by spaces.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Is there a limit on text length?</h4>
                <p>You can paste thousands of words into our tool. It is designed to handle large manuscripts and long-form articles efficiently.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. What is the average reading speed?</h4>
                <p>We use an industry-standard estimate of 200 words per minute for silent reading to calculate your content's duration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
