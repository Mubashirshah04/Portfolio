"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-tag-generator/youtubeTools.module.css";

export default function TitleGeneratorClient() {
  const [keyword, setKeyword] = useState("");
  const [titles, setTitles] = useState<string[]>([]);

  const generateTitles = () => {
    if (!keyword.trim()) return;
    const base = keyword.trim();
    const templates = [
      `How to ${base} (Step by Step Guide)`,
      `10 Secret Tips for ${base} you didn't know!`,
      `Why ${base} is changing everything in 2026`,
      `The Ultimate ${base} Mastery Course`,
      `I tried ${base} for 30 days and THIS happened...`,
      `${base} Exposed: What nobody tells you`,
      `${base} vs ${base} Pro: Which is better?`,
      `Stop doing ${base} like this! (Do this instead)`,
      `Is ${base} actually worth it? (Review)`,
      `The BEST ${base} strategy for beginners`
    ];
    setTitles(templates);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Title copied!");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>YouTube Title Generator - Get More Clicks</h1>
        <p className={styles.subtitle}>Generate viral, high-CTR titles that compel viewers to click and watch your videos.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="text" 
            placeholder="Enter your video topic (e.g. Making Money Online)" 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className={toolStyles.mainInput}
          />
          <button className={toolStyles.actionButton} onClick={generateTitles}>Generate Viral Titles</button>
        </div>

        {titles.length > 0 && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.titleList}>
                {titles.map((title, index) => (
                  <div key={index} className={toolStyles.titleItem}>
                    <span>{title}</span>
                    <button onClick={() => copyToClipboard(title)}>Copy</button>
                  </div>
                ))}
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>The Power of a Viral YouTube Title</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is Click-Through Rate (CTR)?</h3>
              <p>CTR is the percentage of people who see your video title and thumbnail and actually click on it. A high CTR is the #1 signal to the YouTube algorithm that your video is worth promoting. Your title is the "Hook" that grabs the user's attention.</p>
              <p>Our <strong>Advanced Title Generator</strong> uses psychological triggers and viral patterns used by top YouTubers like MrBeast and Ali Abdaal.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>How to Choose the Best Title</h3>
              <p>Don't just pick the first title you see. Think about your target audience:</p>
              <ul>
                <li><strong>Curiosity Gap:</strong> Use titles that hint at a result but don't give it away (e.g., "I tried this and THIS happened").</li>
                <li><strong>Negative Constraint:</strong> Titles that warn users (e.g., "Stop doing this").</li>
                <li><strong>Authority:</strong> Titles that promise expertise (e.g., "The Ultimate Guide").</li>
              </ul>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>Step-by-Step: Crafting the Perfect Video Title</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Enter Your Topic:</strong> Write a basic description of your video in the box above.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Generate Ideas:</strong> Click generate to get 10 high-performance title templates.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Modify for Relevance:</strong> Take a generated title and tweak it slightly to perfectly match your video content.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div><strong>A/B Test:</strong> If your video isn't getting views after 24 hours, try switching to a different title from our list.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>YouTube Title Optimization FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. How long should a YouTube title be?</h4>
                <p>The ideal length is between 60-70 characters. Titles longer than this may get cut off in search results, especially on mobile devices.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Should I use All Caps in my title?</h4>
                <p>Using ALL CAPS for one or two important words (e.g., "Unbelievable RESULT") can help grab attention, but using it for the whole title can look like spam.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Are emojis good for titles?</h4>
                <p>Yes! Emojis like 😱, 🔥, or ✅ can increase CTR, but don't overdo it. One or two emojis are usually enough.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
