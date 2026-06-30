"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./AppCategoryClient.module.css";
import { AppItem } from "@/types/app";

interface AppCategoryClientProps {
  initialApps: AppItem[];
  platformName: string;
  categoryName: string;
  seoDescription: string;
}

export default function AppCategoryClient({
  initialApps,
  platformName,
  categoryName,
  seoDescription,
}: AppCategoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"downloads" | "rating" | "latest">("downloads");

  // Advanced instant search logic matching titles, devs, descriptions, and tag arrays
  const filteredAndSortedApps = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    
    let result = initialApps.filter((app) => {
      if (!query) return true;
      
      const titleMatch = app.title.toLowerCase().includes(query);
      const devMatch = app.developer.toLowerCase().includes(query);
      const descMatch = app.description.toLowerCase().includes(query);
      const tagsMatch = app.tags?.some((tag) => tag.toLowerCase().includes(query)) ?? false;
      const licenseMatch = app.license?.toLowerCase().includes(query) ?? false;
      
      return titleMatch || devMatch || descMatch || tagsMatch || licenseMatch;
    });

    // Sort operations
    if (sortBy === "downloads") {
      result.sort((a, b) => (b.downloads_count || 0) - (a.downloads_count || 0));
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "latest") {
      result.sort((a, b) => {
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return dateB - dateA;
      });
    }

    return result;
  }, [initialApps, searchQuery, sortBy]);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const renderStars = (rating: number = 5) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<span key={i} className={styles.starFull}>★</span>);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<span key={i} className={styles.starHalf}>★</span>);
      } else {
        stars.push(<span key={i} className={styles.starEmpty}>★</span>);
      }
    }
    return stars;
  };

  // Platform badges icons helper
  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "windows":
        return "🪟";
      case "android":
        return "🤖";
      case "mac":
        return "🍎";
      case "ios":
        return "📱";
      default:
        return "⚙️";
    }
  };

  return (
    <div className={styles.container}>
      {/* Category Header Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            {getPlatformIcon(platformName)} {platformName}
          </div>
          <h1 className={styles.title}>
            Free {platformName} {categoryName}
          </h1>
          <p className={styles.subtitle}>{seoDescription}</p>
        </div>
      </section>

      {/* Controls & Search Grid */}
      <div className={styles.controlsBar}>
        <div className={styles.searchWrapper}>
          <svg
            className={styles.searchIcon}
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder={`Search ${platformName} ${categoryName}... (e.g. VLC, player, tools)`}
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.sortWrapper}>
          <span className={styles.sortLabel}>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className={styles.sortSelect}
          >
            <option value="downloads">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="latest">Recently Added</option>
          </select>
        </div>
      </div>

      {/* App Grid Section */}
      {filteredAndSortedApps.length > 0 ? (
        <div className={styles.grid}>
          {filteredAndSortedApps.map((app) => (
            <Link key={app.id} href={`/apps/${app.slug}`} className={`${styles.card} glass-effect`}>
              <div className={styles.cardHeader}>
                <div className={styles.iconContainer}>
                  {app.icon_url ? (
                    <Image
                      src={app.icon_url}
                      alt={app.title}
                      width={64}
                      height={64}
                      className={styles.appIcon}
                      unoptimized
                    />
                  ) : (
                    <div className={styles.iconPlaceholder}>
                      {app.title.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className={styles.headerInfo}>
                  <h3 className={styles.appTitle}>{app.title}</h3>
                  <span className={styles.developer}>by {app.developer}</span>
                </div>
              </div>

              <p className={styles.excerpt}>{app.excerpt || "Get clean, official download for this app."}</p>

              <div className={styles.ratingRow}>
                <div className={styles.stars}>{renderStars(app.rating)}</div>
                <span className={styles.ratingText}>{app.rating?.toFixed(1) || "5.0"}</span>
              </div>

              <div className={styles.specsRow}>
                <span className={styles.licenseBadge}>{app.license || "Freeware"}</span>
                <span className={styles.sizeText}>{app.file_size}</span>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.downloadsCount}>
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    className={styles.downloadIcon}
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  <span>{formatNumber(app.downloads_count || 0)} downloads</span>
                </div>
                
                <span className={styles.downloadBtn}>Download &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3>No applications found</h3>
          <p>We couldn't find any apps matching your search. Try searching for different keywords or check spelling.</p>
        </div>
      )}
    </div>
  );
}
