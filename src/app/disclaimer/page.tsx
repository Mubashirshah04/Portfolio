import styles from "./disclaimer.module.css";

export default function DisclaimerPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Disclaimer</h1>
        <p className={styles.lastUpdated}>Last Updated: April 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <p className={styles.text}>
            The information provided by <strong>Shah Insights</strong> (https://shahinsights.com) is for general informational purposes only.
          </p>
          <p className={styles.text}>
            All information on this website is provided in good faith. However, we do not make any guarantees about the accuracy, reliability, or completeness of any information.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>💰 Professional & Financial Disclaimer</h2>
          <p className={styles.text}>
            The website does not provide financial or investment advice.
          </p>
          <p className={styles.text}>
            Any information related to online earning, crypto, or finance is for educational purposes only and should not be considered professional advice.
          </p>
          <p className={styles.text}>
            Before making any financial decisions, you should consult with a qualified professional.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📈 Earning Disclaimer</h2>
          <p className={styles.text}>
            Any earning examples mentioned on this website are not guarantees.
          </p>
          <p className={styles.text}>
            Your results may vary depending on your effort, experience, and other factors.
          </p>
          <p className={styles.text}>
            We do not promote “get rich quick” schemes or unrealistic earning claims.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔗 External Links Disclaimer</h2>
          <p className={styles.text}>
            This website may contain links to third-party websites.
          </p>
          <p className={styles.text}>
            We do not control or take responsibility for the content or accuracy of these external sites.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🤖 AI & Technology Content</h2>
          <p className={styles.text}>
            We aim to provide accurate and updated information about AI tools and mobile apps.
          </p>
          <p className={styles.text}>
            However, technology changes rapidly, and features, pricing, or availability may change over time.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📢 Advertisements & Affiliate Disclosure</h2>
          <p className={styles.text}>
            We may display advertisements through services like Google AdSense.
          </p>
          <p className={styles.text}>
            Some links on this website may be affiliate links. This means we may earn a small commission at no extra cost to you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>⚠️ Use at Your Own Risk</h2>
          <p className={styles.text}>
            By using this website, you agree that you are responsible for your own decisions.
          </p>
          <p className={styles.text}>
            We are not liable for any losses or damages that may occur from using the information on this website.
          </p>
        </section>

        <section className={styles.section} style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
          <h2 className={styles.sectionTitle}>📬 Contact</h2>
          <p className={styles.text}>
            If you have any questions about this Disclaimer, you can contact us at:
            <br />
            <strong>📧 mubashirshah4112@gmail.com</strong>
          </p>
        </section>
      </div>
    </div>
  );
}
