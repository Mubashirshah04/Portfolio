import styles from "./about.module.css";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>Welcome to Shah Insights</span>
        <h1 className={styles.title}>
          Your All-in-One <span className={styles.gradientText}>Free Online Tools</span> Platform
        </h1>
        <p className={styles.subtitle}>
          Built by <strong>Mubashir Shah</strong>, founder of <strong>Shah Insights</strong>.
        </p>
        <p className={styles.subtitle} style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '1.5rem auto 1rem auto', lineHeight: '1.6' }}>
          Shah Insights provides free, browser-based online tools for AI writing, PDF editing, image conversion, developer utilities, SEO optimization, and everyday calculations — all without signup, downloads, or hidden fees.
        </p>
        <p className={styles.subtitle} style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '1rem auto', lineHeight: '1.6' }}>
          Every tool is designed to be fast, private, and mobile-responsive. Most tools process your data entirely in your browser — your files never leave your device.
        </p>
      </section>

      {/* Mission Section */}
      <section className={styles.grid}>
        <div className={styles.imageWrapper}>
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200" 
            alt="Online Tools Platform" 
            className={styles.image} 
          />
          <div className={styles.imageDecoration}></div>
        </div>
        
        <div className={styles.textWrapper}>
          <h2 className={styles.sectionTitle}>🎯 Our Mission</h2>
          <p className={styles.text}>
            Our mission is to make powerful online tools accessible to everyone — for free. In 2026, you shouldn&apos;t need expensive software subscriptions or technical knowledge to edit a PDF, compress an image, or format your code.
          </p>
          <p className={styles.text}>
            Whether you&apos;re a student, developer, content creator, or business professional — Shah Insights gives you the tools to get things done quickly, privately, and without barriers.
          </p>
          
          <div className={styles.trustBox}>
            <h3 className={styles.valueTitle}>✅ Why Trust Shah Insights?</h3>
            <ul className={styles.trustList} style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}>✔️ Large suite of online tools — all free, no signup required</li>
              <li style={{ marginBottom: '8px' }}>✔️ Client-side processing — your files stay on your device</li>
              <li style={{ marginBottom: '8px' }}>✔️ Mobile-responsive — works on any device or browser</li>
              <li style={{ marginBottom: '8px' }}>✔️ No hidden costs, watermarks, or usage limits</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tool Categories Section */}
      <section className={styles.valuesHero}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '3rem' }}>🛠️ What Tools We Offer</h2>
        <div className={styles.valuesGrid}>
          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>🤖</span>
            <h3 className={styles.valueTitle}>AI Writing Tools</h3>
            <p className={styles.valueText}>
              Summarize, paraphrase, check grammar, translate, and humanize text using Gemini AI.
            </p>
          </div>
          
          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>📄</span>
            <h3 className={styles.valueTitle}>PDF Tools</h3>
            <p className={styles.valueText}>
              Merge, split, compress, rotate, extract pages, and convert PDFs — all in your browser.
            </p>
          </div>
          
          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>🖼️</span>
            <h3 className={styles.valueTitle}>Image Tools</h3>
            <p className={styles.valueText}>
              Compress, resize, crop, convert formats, remove backgrounds, and strip EXIF data.
            </p>
          </div>

          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>💻</span>
            <h3 className={styles.valueTitle}>Developer Tools</h3>
            <p className={styles.valueText}>
              JSON formatter, Base64 encoder, regex tester, code minifiers, color picker, and more.
            </p>
          </div>

          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>📝</span>
            <h3 className={styles.valueTitle}>Text Tools</h3>
            <p className={styles.valueText}>
              Word counter, case converter, Morse code, speech-to-text, notepad, and text generators.
            </p>
          </div>

          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>🔍</span>
            <h3 className={styles.valueTitle}>SEO &amp; Calculators</h3>
            <p className={styles.valueText}>
              Meta tag generators, sitemap builder, keyword tools, EMI, VAT, and unit converters.
            </p>
          </div>
        </div>
      </section>

      {/* Policy & Commitment */}
      <section className={styles.textBlock} style={{ marginTop: '4rem', padding: '3rem', background: 'var(--bg-surface)', borderRadius: '24px', border: '1px solid var(--border-color)' }}>
        <h2 className={styles.sectionTitle}>🔒 Our Privacy Commitment</h2>
        <p className={styles.text}>
          Privacy is at the core of Shah Insights. Unlike other tool websites, the vast majority of our tools process your data entirely inside your browser using client-side JavaScript. Your PDFs, images, and text never leave your device.
        </p>
        <p className={styles.text}>
          For AI-powered tools, your text is sent to our secure API for processing and is never stored, logged, or shared.
        </p>
        
        <h2 className={styles.sectionTitle} style={{ marginTop: '2rem' }}>🤝 Our Commitment</h2>
        <p className={styles.text}>
          We are committed to keeping all tools free, fast, and accessible. We continuously add new tools, improve existing ones, and ensure everything works seamlessly across all devices and browsers.
        </p>
      </section>

      {/* Contact Section */}
      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>📬 Get In Touch</h2>
        <p className={styles.text} style={{ marginBottom: '1.5rem' }}>
          Have a tool request, bug report, or partnership inquiry?
        </p>
        <p className={styles.text} style={{ fontWeight: 700, color: 'var(--primary-color)' }}>
          📧 mubashirshah4112@gmail.com
        </p>
        <div style={{ marginTop: '2rem' }}>
          <Link href="/tools" className={styles.ctaButton}>
            Explore All Tools
          </Link>
        </div>
      </section>
    </div>
  );
}
