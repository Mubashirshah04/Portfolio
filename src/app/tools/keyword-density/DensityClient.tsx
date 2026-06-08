"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function DensityClient() {
  const [text, setText] = useState("");
  const [density, setDensity] = useState<{ word: string; count: number; percent: string }[]>([]);

  const analyzeDensity = () => {
    if (!text.trim()) return;
    const words = text.toLowerCase().match(/\b(\w+)\b/g);
    if (!words) return;

    const totalWords = words.length;
    const freq: { [key: string]: number } = {};
    words.forEach(w => {
      if (w.length > 3) freq[w] = (freq[w] || 0) + 1;
    });

    const sorted = Object.entries(freq)
      .map(([word, count]) => ({
        word,
        count,
        percent: ((count / totalWords) * 100).toFixed(2) + "%"
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);

    setDensity(sorted);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Keyword Density Checker - SEO Content Analyzer</h1>
        <p className={styles.subtitle}>Analyze your content to find the most frequent keywords and avoid keyword stuffing.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea 
          className={toolStyles.mainTextArea} 
          placeholder="Paste your article or blog post here..." 
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
        />
        <button className={toolStyles.actionButton} onClick={analyzeDensity} style={{ marginTop: '1.5rem' }}>Analyze Keywords</button>

        {density.length > 0 && (
          <div className={toolStyles.resultsArea}>
            <table className={toolStyles.densityTable}>
               <thead>
                  <tr>
                    <th>Keyword</th>
                    <th>Count</th>
                    <th>Density</th>
                  </tr>
               </thead>
               <tbody>
                  {density.map((item, i) => (
                    <tr key={i}>
                      <td>{item.word}</td>
                      <td>{item.count}</td>
                      <td>{item.percent}</td>
                    </tr>
                  ))}
               </tbody>
            </table>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Keyword Density Matters for Google Ranking</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is Keyword Density?</h3>
              <p>Keyword density refers to the percentage of times a keyword or phrase appears on a web page compared to the total number of words. It is a fundamental concept in SEO that helps search engines understand the topic of your page.</p>
              <p>However, over-using keywords (known as <strong>Keyword Stuffing</strong>) can lead to penalties from Google. Our tool helps you find the perfect balance.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>The "Ideal" Keyword Density</h3>
              <p>While there is no "perfect" percentage, most SEO experts recommend keeping your primary keyword density between <strong>1% and 2%</strong>. This ensures that your content is relevant to the topic without sounding unnatural or spammy to readers.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the Keyword Density Analyzer</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Paste Content:</strong> Copy your blog post or article and paste it into the analyzer box.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Scan Text:</strong> Click "Analyze Keywords" to generate a detailed frequency report.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Review & Optimize:</strong> Check the table for any keywords that appear too frequently and adjust your writing accordingly.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Keyword SEO FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Does this tool filter out common words?</h4>
                <p>Yes, our analyzer ignores short "stop words" (like 'the', 'is', 'and') to focus on significant keywords that actually affect your SEO.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. What is LSI Keyword optimization?</h4>
                <p>LSI (Latent Semantic Indexing) keywords are conceptually related terms. By checking your density, you can ensure you are using a healthy variety of related terms alongside your main keyword.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is my data safe?</h4>
                <p>Absolutely. Your text stays entirely in your browser. We don't upload your articles to any database, ensuring your original content is 100% private.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
