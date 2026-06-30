"use client";
import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { searchTools } from "@/lib/tools";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  // Unwrap searchParams using React.use()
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
    <div className="page-wrap">
      <main className="container" style={{ padding: "3rem 1.5rem" }}>
        
        {/* Breadcrumb */}
        <div className="tool-page__breadcrumb" style={{ marginBottom: "1.5rem" }}>
          <Link href="/">Home</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Search Directory</span>
        </div>

        {/* Search header */}
        <header style={{ marginBottom: "3rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 900, marginBottom: "1rem" }}>
            Search Results for <span>"{queryStr || ""}"</span>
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
        {results.length > 0 ? (
          <div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "1rem" }}>
              Found {results.length} matching tools
            </div>
            <div className="tools-grid">
              {results.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="tool-card">
                  <div className="tool-card__icon">{tool.icon}</div>
                  <h3 className="tool-card__title">{tool.title}</h3>
                  <p className="tool-card__desc">{tool.shortDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ padding: "4rem 2rem", textAlign: "center", border: "1.5px dashed var(--border-color)", borderRadius: "12px", color: "var(--text-muted)" }}>
            <span style={{ fontSize: "2rem" }}>🔍</span>
            <p style={{ marginTop: "0.5rem", fontWeight: 600 }}>No tools found matching your query.</p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>Try searching for 'compress', 'json', 'pdf' or 'ai'.</p>
            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "1.5rem", flexWrap: "wrap" }}>
              {["pdf", "json", "ai", "image", "seo", "word"].map((tag) => (
                <Link key={tag} href={`/search?q=${tag}`} className="btn btn-secondary btn-sm">{tag}</Link>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
