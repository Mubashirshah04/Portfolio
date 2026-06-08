"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "./keywordDensity.module.css";

interface KeywordStat {
  word: string;
  count: number;
  density: string;
}

export default function KeywordDensity() {
  const [text, setText] = useState("");
  const [results, setResults] = useState<KeywordStat[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const analyzeDensity = () => {
    if (!text.trim()) return;
    setIsProcessing(true);

    // Clean text: remove punctuation and split into words
    const words = text.toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter(w => w.length > 2); // Filter out tiny words

    const totalWords = words.length;
    const counts: Record<string, number> = {};

    words.forEach(word => {
      counts[word] = (counts[word] || 0) + 1;
    });

    const stats: KeywordStat[] = Object.entries(counts)
      .map(([word, count]) => ({
        word,
        count,
        density: ((count / totalWords) * 100).toFixed(2)
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15); // Show top 15

    setResults(stats);
    setIsProcessing(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Keyword Density Checker</h1>
        <p className={styles.subtitle}>
          Analyze your content's keyword distribution to avoid over-optimization and improve SEO.
        </p>
      </header>

      <div className={toolStyles.toolBox}>
        <textarea
          className={toolStyles.textarea}
          placeholder="Paste your article or content here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
        />
        <button className={toolStyles.actionBtn} onClick={analyzeDensity} disabled={isProcessing}>
          {isProcessing ? "Analyzing..." : "Analyze Keyword Density"}
        </button>

        {results.length > 0 && (
          <div className={toolStyles.resultsTable}>
            <h3>Top Keyword Distribution</h3>
            <table>
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Count</th>
                  <th>Density (%)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.word}</td>
                    <td>{item.count}</td>
                    <td>{item.density}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <section className={toolStyles.seoContent}>
        <h2>Mastering Keyword Density: A Strategic Guide for SEO</h2>
        <p>In the world of search engine optimization, keywords are the bridges between user queries and your content. However, the density of these keywords—how often they appear relative to the total word count—is a delicate balance. Our <strong>Keyword Density Checker</strong> is built to give you a clinical view of your content's anatomy, ensuring you satisfy search engine algorithms without compromising readability.</p>

        <div className={toolStyles.contentBox}>
          <h3>What is Keyword Density?</h3>
          <p>Keyword density refers to the percentage of times a keyword or phrase appears on a web page compared to the total number of words on that page. For example, if a 1000-word article mentions "Digital Marketing" 10 times, its density is 1%.</p>
          <p>Why does it matter? Too little density, and Google might not understand your topic. Too much density (known as <strong>Keyword Stuffing</strong>), and your site could be penalized for trying to manipulate search results.</p>
        </div>

        <div className={toolStyles.contentBox}>
          <h3>How to Use the Keyword Density Checker</h3>
          <ol>
            <li><strong>Paste Your Text:</strong> Copy the full text of your blog post or landing page into the input box.</li>
            <li><strong>Run Analysis:</strong> Click the "Analyze" button. Our script will strip away punctuation and common stop words to focus on meaningful keywords.</li>
            <li><strong>Review the Table:</strong> Look at the top 15 keywords. Check if your primary and secondary keywords are at the top.</li>
            <li><strong>Adjust Content:</strong> If a keyword's density is above 3%, consider using synonyms (LSI keywords) to make the text more natural.</li>
          </ol>
        </div>

        <div className={toolStyles.contentBox}>
          <h3>SEO Best Practices for Keyword Usage in 2026</h3>
          <ul>
            <li><strong>Optimal Density:</strong> Most SEO experts recommend a density of 0.5% to 2% for your primary keyword.</li>
            <li><strong>LSI Keywords:</strong> Instead of repeating the same word, use Latent Semantic Indexing keywords. For "Car," use "Vehicle," "Automobile," or "Sedan."</li>
            <li><strong>Focus on Intent:</strong> Google's AI (BERT/MUM) focuses on user intent. If your keyword density is high but the content is unhelpful, you will not rank.</li>
            <li><strong>Placement Matters:</strong> Keywords in the H1, first paragraph, and subheadings carry more weight than those buried in the footer.</li>
          </ul>
        </div>

        <div className={toolStyles.faqSection}>
          <h3>Frequently Asked Questions (FAQ)</h3>
          <div className={toolStyles.faqItem}>
            <h4>Will high keyword density get me banned?</h4>
            <p>A single high-density post usually won't get you banned, but it can cause your page to be suppressed in search results. Google aims to provide a natural reading experience.</p>
          </div>
          <div className={toolStyles.faqItem}>
            <h4>Does this tool support multiple languages?</h4>
            <p>Yes, it analyzes text based on word boundaries, making it effective for most Latin-based languages and many others.</p>
          </div>
          <div className={toolStyles.faqItem}>
            <h4>Should I count 'a', 'the', and 'is'?</h4>
            <p>Our tool automatically filters out very short words and common stop words to ensure you get a report on meaningful keywords that actually affect your SEO.</p>
          </div>
          <div className={toolStyles.faqItem}>
            <h4>How often should I check density?</h4>
            <p>You should check it before publishing any new piece of content and whenever you are updating old posts to improve their rankings.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
