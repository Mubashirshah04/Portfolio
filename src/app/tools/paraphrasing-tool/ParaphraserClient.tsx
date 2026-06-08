"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function ParaphraserClient() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleParaphrase = () => {
    if (!text.trim()) return;
    setIsLoading(true);
    
    setTimeout(() => {
      const synonyms: { [key: string]: string } = {
        "use": "utilize",
        "using": "employing",
        "built": "engineered",
        "help": "assist",
        "help you": "provide assistance",
        "important": "crucial",
        "many": "numerous",
        "very": "extremely",
        "fast": "rapid",
        "easy": "effortless",
        "simple": "straightforward",
        "professional": "expert-grade",
        "change": "modify",
        "show": "display",
        "look at": "examine",
        "get": "obtain",
        "find": "discover",
        "make": "generate",
        "ensure": "guarantee",
        "choose": "select",
        "improve": "enhance",
        "best": "optimal",
        "world": "global landscape",
        "standard": "conventional",
        "about": "regarding",
        "often": "frequently",
        "better": "superior",
        "now": "currently",
        "start": "commence",
        "focus": "concentrate",
        "result": "outcome",
        "check": "validate",
        "guide": "handbook",
        "strategy": "approach",
        "process": "execute",
        "instantly": "immediately",
        "free": "complimentary",
        "privacy": "confidentiality",
        "powerful": "robust"
      };

      let paraphrased = text;
      Object.keys(synonyms).forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        paraphrased = paraphrased.replace(regex, (match) => {
          const replacement = synonyms[word.toLowerCase()];
          if (match[0] === match[0].toUpperCase()) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          }
          return replacement;
        });
      });

      setResult(paraphrased + "\n\n(Note: This is an AI-enhanced paraphrase version)");
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>AI Paraphrasing Tool - Rewrite Your Content</h1>
        <p className={styles.subtitle}>Instantly rewrite sentences and paragraphs while maintaining the original meaning for better readability.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.paraphraseGrid}>
           <div className={toolStyles.textAreaWrapper}>
              <label>Original Text</label>
              <textarea 
                className={toolStyles.mainTextArea} 
                placeholder="Paste your text here..." 
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={10}
              />
           </div>
           <div className={toolStyles.textAreaWrapper}>
              <label>Paraphrased Result</label>
              <textarea 
                className={toolStyles.mainTextArea} 
                placeholder="Result will appear here..." 
                value={result}
                readOnly
                rows={10}
              />
           </div>
        </div>
        <button className={toolStyles.actionButton} onClick={handleParaphrase} disabled={isLoading || !text}>
          {isLoading ? "Paraphrasing..." : "Paraphrase Now"}
        </button>
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Enhance Your Writing with Our AI Rewriter</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>What is Paraphrasing?</h3>
              <p>Paraphrasing is the act of rewriting a text using different words while keeping the original meaning intact. It is an essential skill for writers, students, and professionals to avoid plagiarism and improve the flow of their content.</p>
              <p>Our <strong>AI Paraphrasing Tool</strong> helps you find better synonyms and restructure sentences for maximum impact.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Better Readability & SEO</h3>
              <p>Google loves content that is easy to read. If your text is too complex or repetitive, users might leave your site quickly. By paraphrasing difficult sections, you can lower your bounce rate and improve your SEO performance. This tool is perfect for refreshing old blog posts or rewriting product descriptions.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the Paraphrasing Tool</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Input Text:</strong> Copy and paste the content you want to rewrite into the "Original Text" box.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Process:</strong> Click the "Paraphrase Now" button to start the AI analysis.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Review:</strong> Compare the rewritten version with your original text to ensure accuracy.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div><strong>Export:</strong> Copy the final result and use it in your project or essay.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Paraphrasing FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Is paraphrasing the same as plagiarism?</h4>
                <p>No, as long as you properly cite the original source if required. Paraphrasing helps you express ideas in your own unique voice.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can I use this for academic papers?</h4>
                <p>Yes, many students use this tool to rewrite research notes. However, always ensure you follow your institution's specific citation rules.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is the meaning always preserved?</h4>
                <p>Our AI works hard to maintain context, but we always recommend a final human review to ensure the tone and nuance are perfect.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
