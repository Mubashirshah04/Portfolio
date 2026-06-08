"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function PercentageCalculatorClient() {
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const calculatePercentage = () => {
    const v1 = parseFloat(val1);
    const v2 = parseFloat(val2);
    if (isNaN(v1) || isNaN(v2)) return;
    setResult(((v1 / v2) * 100).toFixed(2) + "%");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Percentage Calculator - Quick & Easy Math</h1>
        <p className={styles.subtitle}>Calculate percentages, find portions of a whole, and solve mathematical problems instantly.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.configGrid}>
           <div className={toolStyles.configItem}>
              <label>What is...</label>
              <input type="number" placeholder="Value 1" value={val1} onChange={(e) => setVal1(e.target.value)} />
           </div>
           <div className={toolStyles.configItem}>
              <label>Of...</label>
              <input type="number" placeholder="Total Value" value={val2} onChange={(e) => setVal2(e.target.value)} />
           </div>
        </div>
        <button className={toolStyles.actionButton} onClick={calculatePercentage} style={{ width: '100%', marginTop: '1.5rem' }}>Calculate Percentage</button>

        {result && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.statBox}>
                <strong>{result}</strong>
                <span>Result</span>
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>The Importance of Percentages in Daily Life</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>For Business & Finance</h3>
              <p>Whether you're calculating interest rates, profit margins, or taxes, percentages are the universal language of finance. Our <strong>Online Percentage Calculator</strong> helps business owners and investors quickly find the data they need to make strategic decisions.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>For Academic Success</h3>
              <p>Students often struggle with percentage problems in mathematics and statistics. This tool provides a quick way to verify homework answers or understand how a score relates to a total. It's a reliable companion for anyone dealing with data sets and ratios.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the Percentage Tool</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Numbers:</strong> Enter the partial value and the total value in the respective boxes.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Process:</strong> Click the calculate button to perform the division and multiplication automatically.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Get Answer:</strong> The result will be displayed as a formatted percentage (%) instantly.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Percentage FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. How is percentage calculated?</h4>
                <p>A percentage is calculated by dividing the part by the whole and then multiplying by 100. Our tool automates this process for you.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I calculate percentage increase?</h4>
                <p>This specific tool finds what percent one number is of another. For increase/decrease, you can calculate the difference first and then use this tool.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is there a decimal limit?</h4>
                <p>We provide results rounded to two decimal places, which is the standard for financial and academic accuracy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
