"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function AgeCalculatorClient() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState<{ years: number; months: number; days: number } | null>(null);

  const calculateAge = () => {
    if (!birthDate) return;
    const today = new Date();
    const birth = new Date(birthDate);
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
      years--;
      months += 12;
    }
    if (days < 0) {
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }

    setAge({ years, months, days });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Online Age Calculator - Accurate & Fast</h1>
        <p className={styles.subtitle}>Find your exact age in years, months, and days instantly with our easy-to-use chronological tool.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="date" 
            className={toolStyles.mainInput} 
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
          <button className={toolStyles.actionButton} onClick={calculateAge}>Calculate My Age</button>
        </div>

        {age && (
          <div className={toolStyles.resultsArea}>
             <div className={toolStyles.statsGrid}>
                <div className={toolStyles.statBox}>
                  <strong>{age.years}</strong>
                  <span>Years</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong>{age.months}</strong>
                  <span>Months</span>
                </div>
                <div className={toolStyles.statBox}>
                  <strong>{age.days}</strong>
                  <span>Days</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Use an Online Age Calculator?</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Perfect for Job & School Applications</h3>
              <p>Many official forms require your exact age down to the day. Calculating this manually can be prone to errors, especially when accounting for leap years and different month lengths. Our <strong>Online Age Calculator</strong> ensures 100% accuracy every time.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Chronological Age vs Biological Age</h3>
              <p>While biological age depends on your health and lifestyle, your <strong>chronological age</strong> is the exact time passed from your birth to the current date. Our tool provides a precise chronological breakdown, making it ideal for medical records or birth anniversary countdowns.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Calculate Your Age Online</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Enter Birth Date:</strong> Use the date picker to select your year, month, and day of birth.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Click Calculate:</strong> Our system will compare your birth date with today's current date.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>View Results:</strong> Instantly see your age broken down into years, months, and days.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Age Calculator FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Is this age calculator accurate for leap years?</h4>
                <p>Yes, our algorithm accounts for all leap years and the specific number of days in each month to give you a precise result.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I use this for future date calculations?</h4>
                <p>Yes, you can enter any birth date and the tool will calculate the age relative to today's date.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is my birth date saved on your servers?</h4>
                <p>No. We value your privacy. All calculations happen within your browser, and no personal data is ever stored or transmitted.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
