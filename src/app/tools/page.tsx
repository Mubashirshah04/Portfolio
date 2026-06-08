import Link from "next/link";
import styles from "./page.module.css";

const toolCategories = [
  {
    title: "Image Tools",
    icon: "📸",
    tools: [
      { name: "Background Remover", slug: "remove-background", desc: "Remove background from images online for free instantly." },
      { name: "Image Compressor", slug: "image-compressor", desc: "Reduce image file size without losing quality." },
      { name: "Image Resizer", slug: "image-resizer", desc: "Change dimensions of your images easily." },
      { name: "Bulk Resizer", slug: "bulk-image-resizer", desc: "Resize multiple images at once." },
      { name: "Bulk Converter", slug: "bulk-image-converter", desc: "Convert images to WebP, PNG, JPG in bulk." },
      { name: "JPG to WebP", slug: "jpg-to-webp", desc: "Convert JPG images to modern WebP format." },
      { name: "PNG to JPG", slug: "png-to-jpg", desc: "Convert transparent PNGs to JPG format." },
    ]
  },
  {
    title: "Text & Writing Tools",
    icon: "✍️",
    tools: [
      { name: "Word Counter", slug: "word-counter", desc: "Count words, characters, and reading time." },
      { name: "Keyword Density", slug: "keyword-density", desc: "Analyze keyword frequency in your content." },
      { name: "Readability Checker", slug: "readability-checker", desc: "Check if your text is easy to read." },
      { name: "Text to Slug", slug: "text-to-slug", desc: "Convert titles into SEO-friendly URLs." },
      { name: "Paraphrasing Tool", slug: "paraphrasing-tool", desc: "Rewrite sentences while keeping the meaning." },
    ]
  },
  {
    title: "Developer Tools",
    icon: "💻",
    tools: [
      { name: "JSON Formatter", slug: "json-formatter", desc: "Clean and format messy JSON data." },
      { name: "HTML Minifier", slug: "html-minifier", desc: "Compress HTML code for faster loading." },
      { name: "CSS Beautifier", slug: "css-beautifier", desc: "Make your CSS code clean and readable." },
      { name: "Base64 Tool", slug: "base64-tool", desc: "Encode or decode strings to Base64." },
      { name: "URL Tool", slug: "url-tool", desc: "Encode or decode URLs for web use." },
    ]
  },
  {
    title: "YouTube SEO",
    icon: "🎬",
    tools: [
      { name: "YouTube Title Generator", slug: "youtube-title-generator", desc: "Generate high-CTR viral titles for your videos." },
      { name: "YouTube Tag Generator", slug: "youtube-tag-generator", desc: "Find the best SEO tags for your YouTube videos." },
      { name: "YouTube Description Generator", slug: "youtube-description-generator", desc: "Create professional video descriptions instantly." },
      { name: "YouTube Thumbnail Downloader", slug: "youtube-thumbnail-downloader", desc: "Download high-quality thumbnails in 4K & HD." },
    ]
  },
  {
    title: "PDF Tools",
    icon: "📄",
    tools: [
      { name: "Merge PDF", slug: "merge-pdf", desc: "Combine multiple PDF files into a single document." },
      { name: "Split PDF", slug: "split-pdf", desc: "Extract specific pages from your PDF file." },
      { name: "PDF to Image", slug: "pdf-to-image", desc: "Convert PDF pages into high-quality JPG/PNG images." },
      { name: "Image to PDF", slug: "image-to-pdf", desc: "Create a professional PDF from your images." },
    ]
  },
  {
    title: "Calculators",
    icon: "🧮",
    tools: [
      { name: "Percentage Calc", slug: "percentage-calculator", desc: "Calculate percentages quickly." },
      { name: "Age Calculator", slug: "age-calculator", desc: "Find your exact age in years, months, days." },
      { name: "Discount Calc", slug: "discount-calculator", desc: "Calculate savings on sale items." },
      { name: "Profit Margin", slug: "profit-margin-calculator", desc: "Find your profit margin and markup." },
      { name: "EMI Calculator", slug: "emi-calculator", desc: "Calculate monthly loan installments." },
    ]
  }
];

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
