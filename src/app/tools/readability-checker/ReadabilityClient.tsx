"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function ReadabilityClient() {
  const [text, setText] = useState("");
  const [score, setScore] = useState<{ grade: string; level: string; color: string } | null>(null);

  const checkReadability = () => {
    if (!text.trim()) return;
    const words = text.trim().split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const syllables = text.toLowerCase().match(/[aeiouy]{1,2}/g)?.length || 0;

    // Flesch-Kincaid Grade Level (Simplified formula for demo)
    const grade = (0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59).toFixed(1);
    const gNum = parseFloat(grade);

    let level = "College Graduate";
    let color = "#ef4444";
    if (gNum <= 8) { level = "Easy (8th Grade)"; color = "#22c55e"; }
    else if (gNum <= 12) { level = "Average (High School)"; color = "#eab308"; }

    setScore({ grade, level, color });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Readability Checker - Improve Your Writing</h1>
        <p className={styles.subtitle}>Analyze how easy your text is to read. Perfect for SEO content, essays, and email marketing.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste your content here..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
        />
        <button className={toolStyles.actionButton} onClick={checkReadability} style={{ width: '100%', marginTop: '1.5rem' }}>Check Readability Score</button>

        {score && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.statsGrid}>
                <div className={toolStyles.statBox} style={{ borderColor: score.color }}>
                  <strong style={{ color: score.color }}>{score.grade}</strong>
                  <span>Grade Level</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong>{score.level}</strong>
                  <span>Reader Level</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Readability is a Key SEO Factor</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Lower Your Bounce Rate</h3>
              <p>If your content is too difficult to read, users will quickly leave your page. High bounce rates signal to Google that your page might not be useful, which can hurt your rankings. Using our <strong>Online Readability Checker</strong> ensures your content matches the reading level of your target audience.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Voice Search Optimization</h3>
              <p>With the rise of voice assistants like Alexa and Siri, natural and easy-to-read content is more important than ever. Most voice search results are written at a 9th-grade level. Simplifying your sentences helps you capture this growing segment of search traffic.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Analyze Your Content's Complexity</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Paste Text:</strong> Copy your article or essay and paste it into the analyzer.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Run Analysis:</strong> Our tool calculates the Flesch-Kincaid Grade Level based on sentence length and syllable count.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Refine Writing:</strong> If your score is too high, try breaking up long sentences and using simpler vocabulary.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Readability FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. What is the Flesch-Kincaid Grade Level?</h4>
                <p>It is a widely recognized formula used to measure how difficult a passage in English is to understand. A score of 8.0 means an 8th grader can easily understand the text.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Should I always aim for a low score?</h4>
                <p>Not necessarily. Aim for the level that matches your audience. For general web content, 7.0 - 9.0 is ideal. For technical whitepapers, a higher score is expected.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is my text data private?</h4>
                <p>Yes. Our analysis is performed entirely in your browser. We never see, save, or share your writing with any third parties.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
