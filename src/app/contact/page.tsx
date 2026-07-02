import styles from "./contact.module.css";
import React from "react";

export default function ContactPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Contact Us</h1>
        <h2 className={styles.subtitle} style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', marginTop: '0.5rem' }}>Get In Touch</h2>
        <p className={styles.subtitle}>Have a tool request, bug report, partnership proposal, or feedback? We&apos;d love to hear from you.</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.contactInfo}>
          <div className={styles.infoCard}>
            <span className={styles.icon}>✉️ Email</span>
            <div>
              <p>For tool support, bug reports, feature requests, or partnerships:</p>
              <p style={{ marginTop: '0.5rem' }}><strong style={{ color: 'var(--primary-color)', fontSize: '1.1rem' }}>📧 mubashirshah4112@gmail.com</strong></p>
            </div>
          </div>

          <div className={styles.infoCard} style={{ background: 'var(--bg-surface-hover)', border: '1px solid var(--border-color)' }}>
            <span className={styles.icon}>💬 Quick Response</span>
            <div>
              <p>We usually reply within <strong>24–48 hours</strong>.</p>
            </div>
          </div>

          <div className={styles.infoCard} style={{ background: 'var(--bg-surface-hover)', border: '1px solid var(--border-color)' }}>
            <span className={styles.icon}>🛠️ Tool Requests</span>
            <div>
              <p>Want a new tool added to Shah Insights? Send us your idea and we&apos;ll consider building it!</p>
            </div>
          </div>
        </div>

        <div className={styles.formContainer}>
          <h2 className={styles.formTitle}>📩 Send a Message</h2>
          <p className={styles.text} style={{ marginBottom: '2rem', opacity: 0.8 }}>You can also send us a message using the form below:</p>
          <form className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Full Name</label>
              <input type="text" id="name" className={styles.input} placeholder="Your Name" required />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input type="email" id="email" className={styles.input} placeholder="Your Email" required />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="subject" className={styles.label}>Subject</label>
              <input type="text" id="subject" className={styles.input} placeholder="e.g. Tool Bug Report, Feature Request" required />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea id="message" rows={6} className={styles.textarea} placeholder="Describe the issue, request, or feedback..." required></textarea>
            </div>

            <button type="submit" className={styles.submitBtn}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
