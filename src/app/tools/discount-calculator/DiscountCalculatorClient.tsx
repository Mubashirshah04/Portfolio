"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function DiscountCalculatorClient() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState<{ savings: number; final: number } | null>(null);

  const calculateDiscount = () => {
    const p = parseFloat(price);
    const d = parseFloat(discount);
    if (isNaN(p) || isNaN(d)) return;

    const savings = (p * d) / 100;
    const final = p - savings;
    setResult({ savings, final });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Discount Calculator - Find Your Final Price</h1>
        <p className={styles.subtitle}>Quickly calculate how much you save and what your final price will be after any discount or sale.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.configGrid}>
           <div className={toolStyles.configItem}>
              <label>Original Price</label>
              <input 
                type="number" 
                placeholder="e.g. 100" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
           </div>
           <div className={toolStyles.configItem}>
              <label>Discount Percentage (%)</label>
              <input 
                type="number" 
                placeholder="e.g. 20" 
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
              />
           </div>
        </div>
        <button className={toolStyles.actionButton} onClick={calculateDiscount} style={{ width: '100%', marginTop: '1.5rem' }}>Calculate Savings</button>

        {result && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.statsGrid}>
                <div className={toolStyles.statBox}>
                  <strong>${result.savings.toFixed(2)}</strong>
                  <span>Total Savings</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong>${result.final.toFixed(2)}</strong>
                  <span>Final Price</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Master the Art of Smart Shopping</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Why Use a Discount Calculator?</h3>
              <p>During big sales like Black Friday or seasonal clearances, stores often display percentages without showing the final price. Our <strong>Online Discount Calculator</strong> helps you make informed decisions instantly, so you know exactly how much you're spending and saving before you reach the checkout counter.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>How Discounts Impact Your Budget</h3>
              <p>Understanding the actual dollar value of a discount is key to budget management. A 50% discount on a high-ticket item might save you more than a 90% discount on a small item. Our tool provides a clear breakdown of both the savings and the final payable amount.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Calculate Sale Discounts</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Enter Price:</strong> Type in the original price of the item before any discounts.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Enter Percentage:</strong> Input the discount percentage offered by the store (e.g., 10, 25, 50).</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Get Final Price:</strong> Our calculator will show you the exact amount you save and what you'll actually pay.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Shopping Discount FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Does this include tax?</h4>
                <p>This calculator focuses on the base discount. Depending on your location, sales tax may be applied to either the original price or the discounted price.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I use this for multiple discounts?</h4>
                <p>If you have "stacking" discounts, calculate the first one, then use the result as the "Original Price" for the second calculation.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is this tool mobile friendly?</h4>
                <p>Yes! Our tool is designed to work perfectly on smartphones, making it the perfect companion for in-store shopping trips.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
