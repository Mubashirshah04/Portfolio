"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function ProfitCalculatorClient() {
  const [cost, setCost] = useState("");
  const [revenue, setRevenue] = useState("");
  const [result, setResult] = useState<{ profit: string; margin: string } | null>(null);

  const calculateProfit = () => {
    const c = parseFloat(cost);
    const r = parseFloat(revenue);

    if (isNaN(c) || isNaN(r)) return;

    const profit = r - c;
    const margin = ((profit / r) * 100).toFixed(2);

    setResult({
      profit: profit.toFixed(2),
      margin: margin + "%"
    });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Profit Margin Calculator - Business Growth Tool</h1>
        <p className={styles.subtitle}>Calculate your net profit and gross profit margin instantly to optimize your pricing strategy.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.configGrid}>
           <div className={toolStyles.configItem}>
              <label>Cost Price ($)</label>
              <input type="number" placeholder="Cost to produce/buy" value={cost} onChange={(e) => setCost(e.target.value)} />
           </div>
           <div className={toolStyles.configItem}>
              <label>Selling Price ($)</label>
              <input type="number" placeholder="Revenue per unit" value={revenue} onChange={(e) => setRevenue(e.target.value)} />
           </div>
        </div>
        <button className={toolStyles.actionButton} onClick={calculateProfit} style={{ width: '100%', marginTop: '1.5rem' }}>Calculate Profit</button>

        {result && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.statsGrid}>
                <div className={toolStyles.statBox}>
                  <strong>${result.profit}</strong>
                  <span>Net Profit</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong style={{ color: '#22c55e' }}>{result.margin}</strong>
                  <span>Profit Margin</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Optimize Your Pricing for Maximum Success</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Markup vs Profit Margin</h3>
              <p>Markup and margin are two different ways of looking at profit. Markup is the percentage added to the cost price to get the selling price. Profit margin is the percentage of the selling price that is profit. Our <strong>Advanced Profit Calculator</strong> focuses on margin, which is the key metric used by investors and business analysts to measure efficiency.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Improving Your Business Efficiency</h3>
              <p>A healthy profit margin ensures that your business can cover operating expenses and still have funds left for growth. By analyzing your margins, you can identify which products are most profitable and where you might need to reduce costs or increase prices.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Calculate Your Business Margin</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Cost:</strong> Enter the total cost involved in producing or acquiring the item.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Input Revenue:</strong> Enter the price at which you plan to sell the item.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Analyze Results:</strong> View your total profit in dollars and your margin as a percentage.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Business Profit FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. What is a good profit margin?</h4>
                <p>Profit margins vary by industry. For example, retail often has lower margins (5-10%), while software and services can have margins exceeding 70%.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Does this include overhead costs?</h4>
                <p>This tool calculates "Gross" profit margin based on the numbers you provide. For "Net" profit, ensure you include overheads (rent, salaries) in your cost price.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Why is margin better than markup?</h4>
                <p>Margin is a more accurate reflection of profitability relative to sales. It tells you how much of every dollar earned is actually yours to keep.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
