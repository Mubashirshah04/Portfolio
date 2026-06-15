"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import { createClient } from "@/utils/supabase/client";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: string;
  category: string;
};

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const performSearch = async () => {
      if (!query) {
        setResults([]);
        return;
      }
      
      setLoading(true);
      const supabase = createClient();
      
      // Real Supabase search logic
      const { data, error } = await supabase
        .from("posts")
        .select("id, title, slug, excerpt, featured_image, category")
        .eq("status", "published")
        .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,category.ilike.%${query}%,tags.cs.{"${query}"}`)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Search error:", error);
      } else {
        setResults(data || []);
      }
      setLoading(false);
    };

    performSearch();
  }, [query]);

  const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600";

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Search Results</h1>
        <p className={styles.subtitle}>
          {query ? `Showing results for "${query}"` : "Enter a search term to find articles"}
        </p>
        
        <form className={styles.searchBar} action="/search">
          <input 
            type="text" 
            name="q" 
            defaultValue={query} 
            placeholder="Search articles, categories, topics..." 
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchBtn}>Search</button>
        </form>
      </header>

      {loading ? (
        <div className={styles.loading}>Searching...</div>
      ) : query && results.length > 0 ? (
        <div className={styles.resultsGrid}>
          {results.map(post => (
            <Link href={`/blog/${post.slug}`} key={post.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={post.featured_image || DEFAULT_IMAGE} alt={post.title} className={styles.image} />
              </div>
              <div className={styles.content}>
                <span className={styles.categoryBadge}>{post.category || "General"}</span>
                <h2 className={styles.postTitle}>{post.title}</h2>
                <p className={styles.postExcerpt}>{post.excerpt}</p>
                <span className={styles.readMore}>Read Article &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      ) : query ? (
        <div className={styles.noResults}>
          <div className={styles.noResultsIcon}>🔍</div>
          <h2>No matching articles found</h2>
          <p>Try refining your search terms or exploring our popular categories.</p>
        </div>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
