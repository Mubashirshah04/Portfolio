import styles from "./terms.module.css";

export default function TermsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Terms &amp; Services</h1>
        <p className={styles.lastUpdated}>Last Updated: July 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <p className={styles.text}>
            Welcome to <strong>Shah Insights</strong> (https://shahinsights.com). By accessing and using this website and its online tools, you agree to comply with the following terms and conditions. If you do not agree, please do not use this website.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📌 Use of Website &amp; Tools</h2>
          <p className={styles.text}>
            Shah Insights provides 75+ free online tools including AI writing assistants, PDF editors, image converters, developer utilities, SEO generators, and calculators — all designed to run directly in your web browser.
          </p>
          <p className={styles.text}>
            By using this website and its tools, you agree not to:
          </p>
          <ul className={styles.list}>
            <li>Violate any applicable laws or regulations</li>
            <li>Attempt to reverse-engineer, hack, or disrupt the website or its tools</li>
            <li>Use automated bots or scrapers to abuse tool endpoints</li>
            <li>Upload malicious files or content through any tool</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔒 Privacy &amp; Data Processing</h2>
          <p className={styles.text}>
            The majority of our tools process data entirely inside your web browser (client-side). Your files, text, and images are <strong>never uploaded to our servers</strong> unless explicitly stated (e.g., AI-powered tools that require server-side processing).
          </p>
          <p className={styles.text}>
            For AI-powered tools, your input text is sent to our secure API endpoint for processing and is not stored, logged, or shared with third parties.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📚 Tool Output Accuracy</h2>
          <p className={styles.text}>
            We strive to provide accurate and reliable tool outputs. However:
          </p>
          <ul className={styles.list}>
            <li>AI-generated content may contain errors or inaccuracies</li>
            <li>PDF and image conversions depend on input file quality</li>
            <li>Calculator results are for reference purposes only</li>
            <li>Users should verify critical outputs independently</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔗 External Links</h2>
          <p className={styles.text}>
            Our website may contain links to third-party websites or services. We do not control or take responsibility for the content, policies, or practices of these external websites. Visiting them is at your own risk.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📢 Advertisements</h2>
          <p className={styles.text}>
            Shah Insights may display advertisements through third-party networks such as Google AdSense. These ads may be personalized based on user activity. We are not responsible for the content of third-party advertisements.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>©️ Intellectual Property</h2>
          <p className={styles.text}>
            All content on this website — including tool interfaces, design, code, and branding — is the property of Shah Insights unless otherwise stated. You may not copy, reproduce, or distribute the website design or tool code without written permission. Content you create using our tools belongs entirely to you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>⚠️ Limitation of Liability</h2>
          <p className={styles.text}>
            We are not liable for:
          </p>
          <ul className={styles.list}>
            <li>Any losses or damages from using this website or its tools</li>
            <li>Errors, inaccuracies, or unexpected results in tool outputs</li>
            <li>Data loss resulting from browser crashes during tool usage</li>
            <li>Temporary unavailability of the website or individual tools</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔄 Changes to Terms</h2>
          <p className={styles.text}>
            We may update these Terms &amp; Services at any time without prior notice. Users are encouraged to review this page regularly.
          </p>
        </section>

        <div className={styles.contactBox}>
          <h2 className={styles.sectionTitle} style={{ justifyContent: 'center' }}>📬 Contact Us</h2>
          <p className={styles.text}>
            If you have any questions regarding these terms, you can contact us at:
            <span className={styles.email}>mubashirshah4112@gmail.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}
