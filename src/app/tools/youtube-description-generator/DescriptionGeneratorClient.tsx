"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-tag-generator/youtubeTools.module.css";

export default function DescriptionGeneratorClient() {
  const [keyword, setKeyword] = useState("");
  const [description, setDescription] = useState("");

  const generateDescription = () => {
    if (!keyword.trim()) return;
    const base = keyword.trim();
    const template = `👋 Welcome back to the channel!
    
In today's video, we are diving deep into ${base}. Whether you're a beginner or an expert, this video will provide you with all the insights you need to master ${base} in 2026.

📌 What you will learn in this video:
- Understanding the basics of ${base}
- Advanced strategies for ${base}
- Common mistakes to avoid when dealing with ${base}
- Expert tips for better results

⏰ Timestamps:
0:00 - Introduction
2:30 - Deep Dive into ${base}
5:45 - Live Examples
10:15 - Bonus Tips & Summary

🔗 Resources mentioned in this video:
- Our Website: https://shahinsights.com
- Related Tool: https://shahinsights.com/tools/youtube-tag-generator

📢 Don't forget to SUBSCRIBE and click the 🔔 icon to stay updated on all things ${base}.

#${base.replace(/\s+/g, '')} #YouTubeSEO #CreatorTools #ShahInsights`;
    setDescription(template);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(description);
    alert("Description copied!");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>YouTube Description Generator - Professional Templates</h1>
        <p className={styles.subtitle}>Create structured, SEO-friendly video descriptions in seconds to increase engagement and ranking.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="text" 
            placeholder="Enter your video topic (e.g. Master Python in 2026)" 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className={toolStyles.mainInput}
          />
          <button className={toolStyles.actionButton} onClick={generateDescription}>Generate Description</button>
        </div>

        {description && (
          <div className={toolStyles.resultsArea}>
            <textarea 
              className={toolStyles.descriptionBox} 
              value={description} 
              readOnly 
              rows={15}
            />
            <button className={toolStyles.copyButton} onClick={copyToClipboard}>Copy to Clipboard</button>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why a Good YouTube Description is Non-Negotiable</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>SEO Benefits of Detailed Descriptions</h3>
              <p>The first 200 characters of your description are what show up in search results. A well-written description helps the YouTube algorithm categorize your content and show it to the right viewers. It's essentially "Metadata" that tells Google exactly what's happening in your video.</p>
              <p>Our <strong>Advanced Description Generator</strong> ensures you include keywords, timestamps, and hashtags which are the pillars of video SEO.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>The Perfect Description Formula</h3>
              <p>Every professional YouTube description should have:</p>
              <ul>
                <li><strong>The Hook:</strong> A summary of the video using main keywords.</li>
                <li><strong>Timestamps:</strong> To help users (and Google) find specific parts of your video.</li>
                <li><strong>Call to Action (CTA):</strong> Links to subscribe or visit your website.</li>
                <li><strong>Hashtags:</strong> For categorization in the YouTube ecosystem.</li>
              </ul>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>Step-by-Step: Generating Your Video Metadata</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Topic:</strong> Enter your video's main title or topic.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Click Generate:</strong> Our tool will build a professional template including placeholders for timestamps and links.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Customize:</strong> Fill in the specific timestamps and add any unique resource links mentioned in your video.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div><strong>Upload:</strong> Copy the text and paste it into the "Description" box in your YouTube Studio.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Video Description FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. How many hashtags should I use?</h4>
                <p>YouTube allows up to 60 hashtags, but only the first 3 will show up above your title. We recommend using 3-5 highly relevant hashtags.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Are timestamps necessary?</h4>
                <p>Yes! Timestamps create "Chapters" in your video, which appear on the progress bar and even in Google search results, helping your video occupy more "real estate" on the screen.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Can I include affiliate links?</h4>
                <p>Yes, but make sure to disclose them. Clear descriptions with organized links look professional and build trust with your audience.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
