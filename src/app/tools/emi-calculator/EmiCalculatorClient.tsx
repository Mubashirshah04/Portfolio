"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function EmiCalculatorClient() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState<{ emi: string; interest: string; total: string } | null>(null);

  const calculateEmi = () => {
    const p = parseFloat(loanAmount);
    const r = parseFloat(interestRate) / (12 * 100);
    const n = parseFloat(tenure);

    if (isNaN(p) || isNaN(r) || isNaN(n)) return;

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - p;

    setResult({
      emi: emi.toFixed(2),
      interest: interest.toFixed(2),
      total: total.toFixed(2)
    });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Professional EMI Calculator - Plan Your Loan</h1>
        <p className={styles.subtitle}>Calculate your monthly loan payments, total interest, and complete repayment amount instantly.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.configGrid}>
           <div className={toolStyles.configItem}>
              <label>Loan Amount ($)</label>
              <input type="number" placeholder="e.g. 50000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
           </div>
           <div className={toolStyles.configItem}>
              <label>Interest Rate (% Annual)</label>
              <input type="number" placeholder="e.g. 10.5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
           </div>
           <div className={toolStyles.configItem}>
              <label>Tenure (Months)</label>
              <input type="number" placeholder="e.g. 24" value={tenure} onChange={(e) => setTenure(e.target.value)} />
           </div>
        </div>
        <button className={toolStyles.actionButton} onClick={calculateEmi} style={{ width: '100%', marginTop: '1.5rem' }}>Calculate Monthly EMI</button>

        {result && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.statsGrid}>
                <div className={toolStyles.statBox}>
                  <strong>${result.emi}</strong>
                  <span>Monthly EMI</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong>${result.interest}</strong>
                  <span>Total Interest</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong>${result.total}</strong>
                  <span>Total Repayment</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Make Informed Financial Decisions</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is EMI?</h3>
              <p>Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs are applied to both interest and principal each month, so that over a specified number of years, the loan is paid off in full.</p>
              <p>Our <strong>Advanced EMI Calculator</strong> helps you visualize the impact of interest rates and tenure on your monthly budget.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Why Plan Your Loan Repayment?</h3>
              <p>Taking a loan is a long-term commitment. Small changes in interest rates or the length of the loan can lead to thousands of dollars in extra interest payments. By using this tool, you can test different scenarios and find the repayment plan that fits your financial goals perfectly.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the Loan Calculator</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Enter Loan Amount:</strong> Input the total amount you wish to borrow.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Set Interest Rate:</strong> Enter the annual interest rate offered by your bank.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Specify Tenure:</strong> Type the number of months you will take to repay the loan.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div><strong>Analyze Results:</strong> Review your monthly commitment and the total interest you will pay over time.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>EMI Calculator FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. How is EMI calculated?</h4>
                <p>The EMI formula is: [P x R x (1+R)^N] / [(1+R)^N-1], where P is Principal, R is Rate of Interest, and N is the number of installments.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Does tenure affect the interest?</h4>
                <p>Yes. A longer tenure will result in smaller monthly payments but a much higher total interest paid over the life of the loan.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is this tool accurate for all loans?</h4>
                <p>Our calculator uses the standard reducing balance method, which is the most common method used by banks for home, car, and personal loans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
