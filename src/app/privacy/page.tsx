import styles from "./privacy.module.css";

export default function PrivacyPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last Updated: July 2026</p>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <p className={styles.text}>
            At <strong>Shah Insights</strong> (https://shahinsights.com), the privacy of our visitors is one of our main priorities. This Privacy Policy explains what information is collected and how we use it when you use our website and online tools.
          </p>
          <p className={styles.text}>
            If you have any questions, feel free to contact us at <strong>mubashirshah4112@gmail.com</strong>.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔒 How Our Tools Handle Your Data</h2>
          <p className={styles.text}>
            <strong>Client-Side Tools (Majority):</strong> Most of our tools — including PDF editors, image converters, text tools, calculators, and developer utilities — process your data <strong>entirely inside your web browser</strong>. Your files and text never leave your device and are never uploaded to any server.
          </p>
          <p className={styles.text}>
            <strong>AI-Powered Tools:</strong> Tools like AI Summarizer, AI Paraphraser, AI Translator, and AI Story Generator send your input text to our secure server API for processing via Google Gemini. Your input is processed in real-time and is <strong>not stored, logged, or shared</strong> with any third party.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📊 Analytics &amp; Log Files</h2>
          <p className={styles.text}>
            Shah Insights collects basic anonymous analytics to understand how our tools are used and improve the experience. This may include:
          </p>
          <ul className={styles.list}>
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>Device type (Mobile / Desktop)</li>
            <li>Tool usage events (which tools are used most)</li>
            <li>Page visit timestamps</li>
          </ul>
          <p className={styles.text}>
            This information is anonymous and is not linked to any personally identifiable information.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🍪 Cookies and Web Beacons</h2>
          <p className={styles.text}>
            Shah Insights uses cookies to store user preferences (such as theme selection) and to serve relevant advertisements. Third-party ad networks may also use cookies. You can manage cookie preferences through your browser settings.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📢 Google AdSense</h2>
          <p className={styles.text}>
            We may use Google AdSense to display ads. Google uses cookies (DART cookies) to serve ads based on your visits to this and other websites. You can opt out of personalized advertising by visiting: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🔗 Third-Party Privacy Policies</h2>
          <p className={styles.text}>
            Shah Insights does not control cookies used by third-party advertisers or linked services. We recommend reviewing their respective privacy policies for more details.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>👶 Children&apos;s Information</h2>
          <p className={styles.text}>
            We do not knowingly collect personal information from children under the age of 13. If you believe your child has provided such information, please contact us immediately.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🌐 Online Privacy Policy Only</h2>
          <p className={styles.text}>
            This policy applies only to online activities on shahinsights.com and not to offline data collection.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>✅ Consent</h2>
          <p className={styles.text}>
            By using our website and tools, you agree to this Privacy Policy.
          </p>
        </section>
      </div>
    </div>
  );
}
