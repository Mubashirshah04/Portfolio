import Link from "next/link";
import styles from "./page.module.css";
import { toolCategories } from "@/utils/toolsConfig";

export const metadata = {
  title: "Free Online SEO & Developer Tools Hub - Shah Insights",
  description: "A comprehensive hub of free online tools including image optimizers, text analyzers, developer utilities, and financial calculators. Fast, secure, and client-side.",
};

export default function ToolsHub() {
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>All-in-One Tools Hub</h1>
        <p className={styles.subtitle}>
          Powerful, free, and privacy-focused online tools for developers, writers, and marketers.
        </p>
      </header>

      {toolCategories.map((cat) => (
        <section key={cat.title} className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>{cat.icon}</span> {cat.title}
          </h2>
          <div className={styles.grid}>
            {cat.tools.map((tool) => (
              <Link href={`/tools/${tool.slug}`} key={tool.slug} className={styles.toolCard}>
                <div className={styles.cardHeader}>
                   <span className={styles.tag}>{cat.title.split(' ')[0]}</span>
                </div>
                <h3 className={styles.toolName}>{tool.name}</h3>
                <p className={styles.toolDesc}>{tool.desc}</p>
                <div className={styles.toolAction}>Open Tool &rarr;</div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
