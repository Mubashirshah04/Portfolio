import styles from "./disclaimer.module.css";

export default function DisclaimerPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Disclaimer</h1>
        <p className={styles.lastUpdated}>Last Updated: July 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <p className={styles.text}>
            The tools and information provided by <strong>Shah Insights</strong> (https://shahinsights.com) are for general use and informational purposes only.
          </p>
          <p className={styles.text}>
            All tools are provided in good faith. However, we do not make any guarantees about the accuracy, reliability, or completeness of any tool output or result.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🛠️ Tool Output Disclaimer</h2>
          <p className={styles.text}>
            Our online tools — including PDF editors, image converters, text utilities, calculators, and AI writing assistants — are designed to assist with everyday tasks. However:
          </p>
          <ul className={styles.list}>
            <li>AI-generated text may contain inaccuracies, biases, or factual errors</li>
            <li>PDF and image processing depends on input file quality and format</li>
            <li>Calculator and converter results are for reference purposes and should be verified independently</li>
            <li>OCR text extraction accuracy depends on image clarity and resolution</li>
          </ul>
          <p className={styles.text}>
            Users should always verify critical outputs before relying on them for professional, legal, or financial decisions.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔒 Data &amp; File Processing</h2>
          <p className={styles.text}>
            Most of our tools process data entirely in your browser (client-side). Your files, images, and text are never uploaded to our servers for these tools.
          </p>
          <p className={styles.text}>
            AI-powered tools send text to our secure API endpoint for processing. This data is processed in real-time and is not stored, cached, or logged on our servers.
          </p>
          <p className={styles.text}>
            We are not responsible for data loss caused by browser crashes, tab closures, or device issues during tool usage.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔗 External Links Disclaimer</h2>
          <p className={styles.text}>
            This website may contain links to third-party websites or services. We do not control or take responsibility for the content or accuracy of these external sites.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📢 Advertisements &amp; Affiliate Disclosure</h2>
          <p className={styles.text}>
            We may display advertisements through services like Google AdSense. Some links on this website may be affiliate links, meaning we may earn a small commission at no extra cost to you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>⚠️ Use at Your Own Risk</h2>
          <p className={styles.text}>
            By using this website and its tools, you agree that you are responsible for your own decisions and outputs. We are not liable for any losses, damages, or issues that may arise from using the tools or information on this website.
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
