import styles from "./about.module.css";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>Welcome to Shah Insights</span>
        <h1 className={styles.title}>
          Trusted Source for <span className={styles.gradientText}>Online Growth</span>
        </h1>
        <p className={styles.subtitle}>
          Welcome to Shah Insights — your trusted source for simple and practical information about Online Earning, AI Tools, and Mobile Apps.
        </p>
        <p className={styles.subtitle} style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '1rem auto' }}>
          This website is created and managed by an individual passionate about digital growth and real online opportunities. The goal is to share clear, easy-to-understand, and useful content based on research and real-world testing.
        </p>
      </section>

      {/* Mission Section */}
      <section className={styles.grid}>
        <div className={styles.imageWrapper}>
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200" 
            alt="Digital Growth" 
            className={styles.image} 
          />
          <div className={styles.imageDecoration}></div>
        </div>
        
        <div className={styles.textWrapper}>
          <h2 className={styles.sectionTitle}>🎯 Our Mission</h2>
          <p className={styles.text}>
            Our mission is to make information simple and accessible for everyone. In 2026, learning new skills and earning online should not be complicated.
          </p>
          <p className={styles.text}>
            Whether it’s learning AI tools, exploring real earning methods, or discovering useful mobile apps — the focus is always on providing content that is easy to follow and genuinely helpful.
          </p>
          
          <div className={styles.trustBox}>
            <h3 className={styles.valueTitle}>✅ Why Trust This Website?</h3>
            <ul className={styles.trustList} style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '8px' }}>✔️ Content is written in simple and clear language</li>
              <li style={{ marginBottom: '8px' }}>✔️ Focus on real, tested, and practical information</li>
              <li style={{ marginBottom: '8px' }}>✔️ No promotion of scams or unrealistic earning claims</li>
              <li style={{ marginBottom: '8px' }}>✔️ Guides are updated regularly for accuracy</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Focus Categories Section */}
      <section className={styles.valuesHero}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '3rem' }}>🌍 What We Cover</h2>
        <div className={styles.valuesGrid}>
          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>📈</span>
            <h3 className={styles.valueTitle}>Online Earning</h3>
            <p className={styles.valueText}>
              Real methods, skills, and platforms to help you earn online.
            </p>
          </div>
          
          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>🤖</span>
            <h3 className={styles.valueTitle}>AI Tools</h3>
            <p className={styles.valueText}>
              Latest tools and guides to improve productivity and skills.
            </p>
          </div>
          
          <div className={styles.valueCard}>
            <span className={styles.valueIcon}>📱</span>
            <h3 className={styles.valueTitle}>Mobile Apps</h3>
            <p className={styles.valueText}>
              Useful apps that make daily tasks easier and more efficient.
            </p>
          </div>
        </div>
      </section>

      {/* Policy & Commitment */}
      <section className={styles.textBlock} style={{ marginTop: '4rem', padding: '3rem', background: 'var(--bg-surface)', borderRadius: '24px', border: '1px solid var(--border-color)' }}>
        <h2 className={styles.sectionTitle}>📌 Content Policy</h2>
        <p className={styles.text}>
          All content is published for informational purposes only. Readers are advised to verify important information independently, especially related to earnings and tools.
        </p>
        <p className={styles.text}>
          We strictly avoid promoting scams, fake earning apps, or misleading content.
        </p>
        
        <h2 className={styles.sectionTitle} style={{ marginTop: '2rem' }}>🤝 Commitment</h2>
        <p className={styles.text}>
          The goal is to build a reliable platform where users can learn and grow in the digital world. Content quality and user experience will continue to improve over time.
        </p>
      </section>

      {/* Contact Section */}
      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>📬 Contact</h2>
        <p className={styles.text} style={{ marginBottom: '1.5rem' }}>
          For any questions or collaboration:
        </p>
        <p className={styles.text} style={{ fontWeight: 700, color: 'var(--primary-color)' }}>
          📧 mubashirshah4112@gmail.com
        </p>
        <div style={{ marginTop: '2rem' }}>
          <Link href="/" className={styles.ctaButton}>
            Explore Insights
          </Link>
        </div>
      </section>
    </div>
  );
}
