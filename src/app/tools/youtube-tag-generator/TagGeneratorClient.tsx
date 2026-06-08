"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "./youtubeTools.module.css";

export default function TagGeneratorClient() {
  const [keyword, setKeyword] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateTags = async () => {
    if (!keyword.trim()) return;
    setIsLoading(true);
    
    try {
      const mainKeyword = keyword.trim();
      const words = mainKeyword.split(" ");
      const queries = [mainKeyword, words.slice(0, 2).join(" "), words.length > 2 ? words.slice(-2).join(" ") : mainKeyword];
      const allSuggestions: string[] = [];

      for (const q of queries) {
        const response = await fetch(`/api/youtube-tags?q=${encodeURIComponent(q)}`);
        const data = await response.json();
        if (data[1]) allSuggestions.push(...data[1]);
      }

      const coreTags: string[] = [];
      const lowKeyword = mainKeyword.toLowerCase();

      if (lowKeyword.includes("pakistan") || lowKeyword.includes("cricket") || lowKeyword.includes("psl")) {
        coreTags.push("PCB", "Pakistan Cricket", "Cricket Highlights", "Babar Azam", "Match Highlights", "Cricket News");
      }
      if (lowKeyword.includes("how to") || lowKeyword.includes("tutorial")) {
        coreTags.push("Step by step", "Learn", "Full Tutorial", "Beginners Guide", "Tips and Tricks");
      }
      if (lowKeyword.includes("gaming") || lowKeyword.includes("game")) {
        coreTags.push("Gaming Video", "Gameplay", "Live Stream", "Funny Moments", "Pro Player");
      }

      const combined = Array.from(new Set([mainKeyword, ...coreTags, ...allSuggestions, `${mainKeyword} 2026`, `${mainKeyword} latest`]));
      setTags(combined.slice(0, 30));
    } catch (error) {
      console.error("Error generating tags:", error);
      setTags([keyword.trim(), "YouTube SEO", "2026"]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyTags = () => {
    navigator.clipboard.writeText(tags.join(", "));
    alert("Tags copied (comma separated)!");
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>YouTube Tag Generator - Viral SEO Keywords</h1>
        <p className={styles.subtitle}>Find the most searched and trending tags to rank your YouTube videos on page #1.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="text" 
            placeholder="Enter your video topic (e.g. Peshawar Zalmi Highlights)" 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className={toolStyles.mainInput}
          />
          <button 
            className={toolStyles.actionButton} 
            onClick={generateTags}
            disabled={isLoading}
          >
            {isLoading ? "Finding Viral Tags..." : "Find Tags"}
          </button>
        </div>

        {tags.length > 0 && (
          <div className={toolStyles.resultsArea}>
            <div className={toolStyles.tagsGrid}>
              {tags.map((tag, index) => (
                <span key={index} className={toolStyles.tagItem}>{tag}</span>
              ))}
            </div>
            <button className={toolStyles.copyButton} onClick={copyTags}>Copy All Tags (Comma Separated)</button>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Dominate YouTube Search with Smart SEO Tags</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Why Are YouTube Tags Important?</h3>
              <p>YouTube tags (also known as "Video Tags") are words and phrases used to give YouTube context about a video. Tags are considered an important ranking factor in YouTube's search algorithm. They help YouTube understand your video's topic, category, and target audience.</p>
              <p>Using the right combination of <strong>broad</strong> and <strong>specific</strong> tags can significantly increase your video's discoverability in the "Suggested Videos" sidebar.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Our "Multi-Query" Intelligent Tag Logic</h3>
              <p>Unlike standard generators that simply add suffixes to your keyword, our <strong>Advanced Tag Generator</strong> uses a multi-query fetching system. We break your keyword into segments and query YouTube's real-time autocomplete database for each segment.</p>
              <p>This means if you search for "Pakistan Cricket Schedule", we find tags for the full phrase, plus "Pakistan Cricket" and "Cricket Schedule" separately, giving you a <strong>3x broader</strong> list of viral keywords.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>Step-by-Step: How to Generate Viral YouTube Tags</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Identify Main Keyword:</strong> Think of the primary phrase someone would type to find your video.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Paste in Generator:</strong> Enter that keyword into our tool above and click "Find Tags".</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Review Suggestions:</strong> Our AI will provide a list of up to 30 high-ranking tags based on real-time YouTube data.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div><strong>Copy & Paste:</strong> Click "Copy All Tags" and paste them directly into the "Tags" section of your YouTube Studio.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. How many tags should I use on YouTube?</h4>
                <p>YouTube allows up to 500 characters in the tags section. We recommend using 20-30 highly relevant tags to fill this space without over-stuffing with irrelevant keywords.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Can tags help me go viral?</h4>
                <p>While tags alone won't make a video viral, they are a core part of SEO. Better SEO means more visibility, which leads to more views and a higher chance of being picked up by the algorithm.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Does this tool support Urdu/Hindi keywords?</h4>
                <p>Yes! Our tool fetches data from YouTube's global suggestion engine, so it works perfectly with English, Urdu, Hindi, and many other languages.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
