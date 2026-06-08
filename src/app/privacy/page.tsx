import styles from "./privacy.module.css";

export default function PrivacyPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last Updated: April 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <p className={styles.text}>
            At <strong>Shah Insights</strong> (https://shahinsights.com), the privacy of our visitors is one of our main priorities. This Privacy Policy document explains what information is collected and how we use it.
          </p>
          <p className={styles.text}>
            If you have any questions, feel free to contact us at <strong>mubashirshah4112@gmail.com</strong>.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Log Files</h2>
          <p className={styles.text}>
            Shah Insights follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes:
          </p>
          <ul className={styles.list}>
            <li>IP address</li>
            <li>Browser type</li>
            <li>Internet Service Provider (ISP)</li>
            <li>Date and time stamp</li>
            <li>Referring/exit pages</li>
          </ul>
          <p className={styles.text}>
            This information is not linked to anything personally identifiable.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Cookies and Web Beacons</h2>
          <p className={styles.text}>
            Like most websites, Shah Insights uses cookies to store information about visitors’ preferences and pages visited. This helps us improve user experience and optimize content.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Google AdSense</h2>
          <p className={styles.text}>
            We may use Google AdSense to display ads. Google uses cookies (DART cookies) to serve ads based on your visits to this and other websites. You can opt out of personalized advertising by visiting: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Third-Party Privacy Policies</h2>
          <p className={styles.text}>
            Shah Insights does not control cookies used by third-party advertisers. We recommend reviewing their privacy policies for more details.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Affiliate Disclosure</h2>
          <p className={styles.text}>
            Some links on this website may be affiliate links. This means we may earn a small commission if you make a purchase through those links — at no extra cost to you. We only recommend tools and platforms that are useful and relevant.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Children's Information</h2>
          <p className={styles.text}>
            We do not knowingly collect personal information from children under the age of 13. If you believe your child has provided such information, please contact us immediately.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Online Privacy Policy Only</h2>
          <p className={styles.text}>
            This policy applies only to online activities and not to offline data collection.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Consent</h2>
          <p className={styles.text}>
            By using our website, you agree to this Privacy Policy.
          </p>
        </section>
      </div>
    </div>
  );
}
