"use client";

import React, { useState, useEffect, Suspense } from "react";
import styles from "./ai-writer.module.css";
import { fetchTrendingTopics, generateTrendingArticle } from "./actions";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface TrendItem {
  title: string;
  traffic: string;
  description: string;
  pubDate: string;
  news: {
    title: string;
    snippet: string;
    url: string;
    source: string;
  }[];
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

function AiWriterContent() {
  const supabase = createClient();
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");

  const [country, setCountry] = useState("PK");
  const [timeRange, setTimeRange] = useState("all");
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<TrendItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("General");
  const [customTopic, setCustomTopic] = useState("");
  
  // Loading states
  const [loadingTrends, setLoadingTrends] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const [writeStatus, setWriteStatus] = useState("");
  
  // Handle pre-filling trend topic from URL search parameters
  useEffect(() => {
    if (topicParam) {
      const matched = trends.find(t => t.title.toLowerCase() === topicParam.toLowerCase());
      if (matched) {
        setSelectedTopic(matched);
      } else {
        setSelectedTopic({
          title: topicParam,
          traffic: "Trending Topic",
          description: "Topic selected from trend alert",
          pubDate: new Date().toUTCString(),
          news: []
        });
        setCustomTopic(topicParam);
      }
    }
  }, [topicParam, trends]);

  // Results
  const [result, setResult] = useState<{ success: boolean; postId?: string; error?: string; title?: string } | null>(null);

  // Filter trends based on selected timeRange
  const getFilteredTrends = () => {
    if (!trends || trends.length === 0) return [];
    if (timeRange === "all" || timeRange === "7d") {
      return trends;
    }

    // Determine the reference time from the latest item in the feed to avoid system clock skew
    const times = trends
      .map(item => item.pubDate ? new Date(item.pubDate).getTime() : 0)
      .filter(t => t > 0);
    const referenceTime = times.length > 0 ? Math.max(...times) : Date.now();

    let limitMs = 24 * 60 * 60 * 1000; // default 24h

    if (timeRange === "4h") {
      limitMs = 4 * 60 * 60 * 1000;
    } else if (timeRange === "48h") {
      limitMs = 48 * 60 * 60 * 1000;
    }

    return trends.filter(item => {
      if (!item.pubDate) return true;
      const pubTime = new Date(item.pubDate).getTime();
      return (referenceTime - pubTime) <= limitMs;
    });
  };

  const filteredTrends = getFilteredTrends();

  const countries = [
    { code: "PK", name: "Pakistan 🇵🇰" },
    { code: "IN", name: "India 🇮🇳" },
    { code: "US", name: "United States 🇺🇸" },
    { code: "GB", name: "United Kingdom 🇬🇧" },
  ];

  // Fetch categories on load
  useEffect(() => {
    async function loadCategories() {
      const { data } = await supabase
        .from("categories")
        .select("id, name, slug")
        .order("sort_order", { ascending: true });
      if (data) {
        setCategories(data);
        if (data.length > 0) {
          setSelectedCategory(data[0].name);
        }
      }
    }
    loadCategories();
  }, []);

  // Fetch trends when country changes
  useEffect(() => {
    async function loadTrends() {
      setLoadingTrends(true);
      setSelectedTopic(null);
      setResult(null);
      const res = await fetchTrendingTopics(country);
      if (res.success && res.data) {
        setTrends(res.data);
        if (res.data.length > 0) {
          setSelectedTopic(res.data[0]);
        }
      } else {
        alert("Failed to load trends: " + res.error);
      }
      setLoadingTrends(false);
    }
    loadTrends();
  }, [country]);

  const handleAutoWrite = async () => {
    if (!selectedTopic) return;
    setIsWriting(true);
    setResult(null);
    setWriteStatus("🔍 Researching trending search query & current news...");

    // Format news snippets for context
    const newsContext = selectedTopic.news
      .map((n, idx) => `[Source: ${n.source}] Title: ${n.title} - Snippet: ${n.snippet} (Link: ${n.url})`)
      .join("\n\n");

    try {
      setWriteStatus("✍️ Writing SEO-optimized human-like blog headers...");
      setTimeout(() => setWriteStatus("📝 Drafting detailed article content (no AI jargon)..."), 2000);
      setTimeout(() => setWriteStatus("📸 Embedding relevant media content & references..."), 5000);
      setTimeout(() => setWriteStatus("🚀 Publishing draft post into your database..."), 8000);

      const res = await generateTrendingArticle(
        selectedTopic.title,
        selectedTopic.traffic,
        newsContext,
        selectedCategory
      );

      setResult(res);
    } catch (err: any) {
      setResult({ success: false, error: err.message });
    } finally {
      setIsWriting(false);
      setWriteStatus("");
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Auto Trends AI Writer</h1>
        <p className={styles.subtitle}>
          Discover what is trending in Pakistan, India, US, or UK and write fully human-style, SEO-optimized blog drafts instantly.
        </p>
      </header>

      <div className={styles.mainGrid}>
        {/* Left Column: Topics Panel */}
        <div className={styles.card}>
          <h3>📈 Google Trends</h3>
          
          <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Select Region</label>
              <select
                className={styles.input}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                disabled={loadingTrends || isWriting}
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Time Filter</label>
              <select
                className={styles.input}
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                disabled={loadingTrends || isWriting}
              >
                <option value="all">Started Trending</option>
                <option value="4h">Past 4 hours</option>
                <option value="24h">Past 24 hours</option>
                <option value="48h">Past 48 hours</option>
                <option value="7d">Past 7 days</option>
              </select>
            </div>
          </div>

          <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "15px", marginBottom: "15px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#475569", display: "block", marginBottom: "6px" }}>
              Or, Enter Custom Topic / Keyword
            </label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="text"
                className={styles.input}
                placeholder="e.g., How to Make Money with AI in 2026"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                disabled={isWriting}
                style={{ flex: 1 }}
              />
              <button
                className={styles.btnPrimary}
                style={{ padding: "8px 16px", fontSize: "13px" }}
                disabled={!customTopic.trim() || isWriting}
                onClick={() => {
                  setSelectedTopic({
                    title: customTopic.trim(),
                    traffic: "Manual Input",
                    description: "Custom user-generated topic",
                    pubDate: new Date().toUTCString(),
                    news: []
                  });
                  setResult(null);
                }}
              >
                Select
              </button>
            </div>
          </div>

          {loadingTrends ? (
            <div style={{ textAlign: "center", padding: "40px 0", color: "#64748b" }}>
              <div className={styles.aiIcon}>⌛</div>
              <div>Fetching hot trends from Google...</div>
            </div>
          ) : (
            <div className={styles.topicList}>
              {filteredTrends.length > 0 ? filteredTrends.map((item, idx) => (
                <div
                  key={idx}
                  className={`${styles.topicCard} ${selectedTopic?.title === item.title ? styles.selected : ""}`}
                  onClick={() => !isWriting && setSelectedTopic(item)}
                >
                  <h4>{item.title}</h4>
                  <div className={styles.tags}>
                    <span className={styles.tag}>🔥 {item.traffic} searches</span>
                    {item.news.length > 0 && (
                      <span className={styles.tag} style={{ background: "#ecfdf5", color: "#10b981" }}>
                        📰 {item.news[0].source}
                      </span>
                    )}
                  </div>
                </div>
              )) : (
                <div style={{ textAlign: "center", padding: "30px", color: "#64748b", fontSize: "13px" }}>
                  No trends found for this time filter. Try a broader setting like "Past 24 hours" or "Started Trending".
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: AI Writer Dashboard */}
        <div className={styles.card} style={{ display: "flex", flexDirection: "column" }}>
          {selectedTopic ? (
            <div className={styles.previewSection}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 style={{ margin: 0 }}>Write about: "{selectedTopic.title}"</h3>
                  <span style={{ fontSize: "13px", color: "#64748b" }}>Volume: {selectedTopic.traffic} searches</span>
                </div>
                {!isWriting && !result && (
                  <button
                    className={styles.btnPrimary}
                    onClick={handleAutoWrite}
                    disabled={isWriting}
                  >
                    ⚡ Auto-Write Article
                  </button>
                )}
              </div>

              {/* Configuration panel */}
              {!isWriting && !result && (
                <div style={{ display: "flex", gap: "20px", background: "#f8fafc", padding: "16px", borderRadius: "12px", marginBottom: "20px", border: "1px solid #e2e8f0" }}>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569" }}>Assign Category</label>
                    <select
                      className={styles.input}
                      style={{ padding: "8px 12px" }}
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569" }}>Publish Target</label>
                    <input
                      className={styles.input}
                      style={{ padding: "8px 12px", background: "#e2e8f0", cursor: "not-allowed" }}
                      value="Draft Post (Supabase)"
                      disabled
                    />
                  </div>
                </div>
              )}

              {/* Content Panel */}
              <div className={styles.previewContent}>
                {isWriting ? (
                  <div className={styles.writingLoader}>
                    <div className={styles.aiIcon}>🤖</div>
                    <h4 style={{ color: "#1e293b", fontSize: "18px", fontWeight: "700" }}>AI Writer Is Writing...</h4>
                    <p style={{ color: "#64748b", marginTop: "10px" }}>{writeStatus}</p>
                    <div style={{ width: "200px", height: "6px", background: "#e2e8f0", borderRadius: "10px", margin: "20px auto", overflow: "hidden" }}>
                      <div style={{ height: "100%", background: "#4f46e5", width: "50%", animation: "loadingBar 2s infinite ease-in-out" }} />
                    </div>
                    <style jsx>{`
                      @keyframes loadingBar {
                        0% { transform: translateX(-100%); }
                        100% { transform: translateX(200%); }
                      }
                    `}</style>
                  </div>
                ) : result ? (
                  result.success ? (
                    <div style={{ textAlign: "center", padding: "40px 20px" }}>
                      <div style={{ fontSize: "50px", marginBottom: "20px" }}>🎉</div>
                      <h3 style={{ color: "#10b981", fontSize: "24px", fontWeight: "800", marginBottom: "10px" }}>
                        Draft Created Successfully!
                      </h3>
                      <p style={{ color: "#475569", marginBottom: "25px" }}>
                        Your fully human-written SEO-optimized article <strong>"{result.title}"</strong> has been saved directly to your posts database as a Draft.
                      </p>
                      <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
                        <Link href={`/admin/posts/edit/${result.postId}`} className={styles.btnSuccess}>
                          ✏️ Edit Post in Editor
                        </Link>
                        <button
                          className={styles.btnPrimary}
                          style={{ background: "#64748b" }}
                          onClick={() => setResult(null)}
                        >
                          Write Another Article
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ color: "#ef4444", textAlign: "center", padding: "40px" }}>
                      <div style={{ fontSize: "40px" }}>❌</div>
                      <h4 style={{ fontWeight: "700", marginTop: "10px" }}>AI Writer Error</h4>
                      <p style={{ marginTop: "10px" }}>{result.error}</p>
                      <button className={styles.btnPrimary} onClick={() => setResult(null)} style={{ marginTop: "20px" }}>
                        Try Again
                      </button>
                    </div>
                  )
                ) : (
                  <div>
                    {selectedTopic.news.length > 0 ? (
                      <div>
                        <h4 style={{ margin: "0 0 15px 0", color: "#1e293b" }}>Recent Search References:</h4>
                        {selectedTopic.news.map((item, idx) => (
                          <div key={idx} style={{ background: "white", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0", marginBottom: "15px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                              <span style={{ fontSize: "11px", fontWeight: "700", color: "#4f46e5" }}>{item.source}</span>
                              <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "11px", color: "#64748b", textDecoration: "underline" }}>
                                View Original &rarr;
                              </a>
                            </div>
                            <h5 style={{ margin: "5px 0", fontSize: "14px", fontWeight: "700" }}>{item.title}</h5>
                            <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>{item.snippet}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className={styles.emptyPreview}>
                        No search references available for this keyword. Press "Auto-Write Article" to generate content based on standard models.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.emptyPreview}>
              Select a trending topic from the left panel to begin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AiWriterPage() {
  return (
    <Suspense fallback={
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "400px", color: "#64748b" }}>
        <div style={{ fontSize: "32px", marginBottom: "16px" }}>⌛</div>
        <div>Loading Auto Trends AI Writer...</div>
      </div>
    }>
      <AiWriterContent />
    </Suspense>
  );
}
