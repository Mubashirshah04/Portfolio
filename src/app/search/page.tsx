"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { searchTools } from "@/lib/tools";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const params = use(searchParams);
  const queryStr = params.q || "";

  const [query, setQuery] = useState(queryStr);
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    setQuery(queryStr);
    if (queryStr.trim()) {
      setResults(searchTools(queryStr));
    } else {
      setResults([]);
    }
  }, [queryStr]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setResults(searchTools(query));
    }
  };

  return (
    <div className="page-wrap" style={{ padding: "2.5rem 0" }}>
      <div className="wrap">
        
        {/* Breadcrumb */}
        <div className="tool-page__breadcrumb" style={{ marginBottom: "2rem" }}>
          <Link href="/">Home</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Search Results</span>
        </div>

        {/* Search header */}
        <header style={{ marginBottom: "3rem", textAlign: "center" }}>
          <h1 className="td-header__title" style={{ marginBottom: "1.5rem" }}>
            Search Results for <span style={{ color: "#3b82f6" }}>"{queryStr || ""}"</span>
          </h1>

          <form onSubmit={handleSearch} style={{ display: "flex", gap: "0.5rem", maxWidth: "600px", margin: "0 auto" }}>
            <input
              type="text"
              placeholder="Search other tools..."
              className="tool-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </header>

        {/* Results grid */}
        <div className="td-section">
          {results.length > 0 ? (
            <div>
              <div style={{ color: "var(--gray-500)", fontSize: "0.9rem", marginBottom: "2rem", textAlign: "left", fontWeight: 600 }}>
                Found {results.length} matching tools
              </div>
              <div className="td-grid">
                {results.map((tool) => (
                  <Link key={tool.slug} href={`/tools/${tool.slug}`} className="td-tool">
                    <span className="td-tool__icon">{tool.icon}</span>
                    <span className="td-tool__name">{tool.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ padding: "4rem 2rem", color: "var(--gray-400)" }}>
              <span style={{ fontSize: "2rem" }}>🔍</span>
              <p style={{ marginTop: "1rem", fontWeight: 600, color: "var(--gray-800)" }}>No tools found matching your query.</p>
              <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", marginTop: "0.25rem" }}>Try searching for 'compress', 'json', 'pdf' or 'ai'.</p>
              <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "1.5rem", flexWrap: "wrap" }}>
                {["pdf", "json", "ai", "image", "seo", "word"].map((tag) => (
                  <Link key={tag} href={`/search?q=${tag}`} className="btn btn-secondary btn-sm" style={{ padding: "6px 12px", fontSize: "0.8rem" }}>{tag}</Link>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
