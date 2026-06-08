import styles from "./terms.module.css";

export default function TermsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Terms & Services</h1>
        <p className={styles.lastUpdated}>Last Updated: April 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <p className={styles.text}>
            Welcome to <strong>Shah Insights</strong> (https://shahinsights.com). By accessing and using this website, you agree to comply with the following terms and conditions. If you do not agree, please do not use this website.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📌 Use of Website</h2>
          <p className={styles.text}>
            All content provided on Shah Insights is for informational and educational purposes only.
          </p>
          <p className={styles.text}>
            By using this website, you agree not to:
          </p>
          <ul className={styles.list}>
            <li>Violate any laws or regulations</li>
            <li>Copy, reproduce, or reuse content without permission</li>
            <li>Attempt to harm, hack, or disrupt the website</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📚 Content Accuracy</h2>
          <p className={styles.text}>
            We strive to provide accurate and up-to-date information. However:
          </p>
          <ul className={styles.list}>
            <li>We do not guarantee that all content is complete or error-free</li>
            <li>Information may change over time</li>
            <li>Users should verify important details independently</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>💰 Financial & Earning Disclaimer</h2>
          <p className={styles.text}>
            Some content may include topics related to online earning, finance, or digital tools.
          </p>
          <p className={styles.text}>
            This content is for informational purposes only and should not be considered financial advice.
          </p>
          <p className={styles.text}>
            We are not responsible for any financial decisions or losses based on the information provided. Always do your own research.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔗 External Links</h2>
          <p className={styles.text}>
            Our website may contain links to third-party websites. We do not control or take responsibility for the content, policies, or practices of these external websites. Visiting them is at your own risk.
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
            All content on this website, including text, images, and design, is the property of Shah Insights unless otherwise stated. You may not copy, reproduce, or distribute any content without written permission.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>⚠️ Limitation of Liability</h2>
          <p className={styles.text}>
            We are not liable for:
          </p>
          <ul className={styles.list}>
            <li>Any losses or damages from using this website</li>
            <li>Errors or omissions in content</li>
            <li>Temporary unavailability of the website</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔄 Changes to Terms</h2>
          <p className={styles.text}>
            We may update these Terms & Services at any time without prior notice. Users are encouraged to review this page regularly.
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
