import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import React from "react";
import { getCategoryTheme } from "@/utils/categoryTheme";
import AdsterraAd from "@/components/AdsterraAd";

export default async function Home({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const resolvedParams = await searchParams;
  const currentPage = Number(resolvedParams.page) || 1;
  const pageSize = 6;
  
  const supabase = await createClient();

  // Get total count for pagination
  const { count: totalPostsCount } = await supabase
    .from("posts")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const totalCount = totalPostsCount || 0;
  const totalPages = Math.max(1, Math.ceil((totalCount - 1) / pageSize));

  // Get parent categories for sidebar and for resolving subcategory mapping
  const { data: sidebarCategories } = await supabase
    .from("categories")
    .select("id, name, slug, parent_id")
    .order("name", { ascending: true });

  // Create a map of subcategories to parent category names for proper grouping
  const categoryToParentMap: Record<string, string> = {};
  if (sidebarCategories) {
    sidebarCategories.forEach(cat => {
      let parentName = cat.name;
      if (cat.parent_id) {
        const parent = sidebarCategories.find(p => p.id === cat.parent_id);
        if (parent) {
          parentName = parent.name;
        }
      }
      categoryToParentMap[cat.name.toLowerCase()] = parentName.toLowerCase();
    });
  }

  // Featured post and list source for Bento Grid (page 1)
  let featuredPost = null;
  let allLatestPosts: any[] = [];
  if (currentPage === 1) {
    const { data } = await supabase
      .from("posts")
      .select("id, title, slug, excerpt, featured_image, category, created_at")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(150); // Increased limit to 150 to ensure we capture all older posts across all categories
    allLatestPosts = data || [];
    featuredPost = allLatestPosts[0] || null;
  }

  // Latest posts range calculation (for subpages or default fallback)
  const from = ((currentPage - 1) * pageSize) + 1;
  const to = from + pageSize - 1;

  const { data: latestPosts } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, featured_image, category, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .range(from, to);

  // Categorize posts dynamically by their parent category for up to 7 homepage sections
  const gridSourcePosts = allLatestPosts.slice(1); // Exclude the main featured post
  const trendingPosts = currentPage === 1 ? allLatestPosts.slice(1, 5) : [];

  const categoryGroups: Record<string, { id: string; name: string; slug: string; posts: any[] }> = {};

  // Initialize groups for known parent categories
  const parentCats = sidebarCategories ? sidebarCategories.filter(c => !c.parent_id) : [];
  parentCats.forEach(cat => {
    categoryGroups[cat.id] = {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      posts: []
    };
  });

  gridSourcePosts.forEach(post => {
    if (!post.category) return;
    
    // Find category in the database
    const catName = post.category.trim();
    const catRecord = sidebarCategories?.find(c => c.name.toLowerCase() === catName.toLowerCase());
    
    if (catRecord) {
      // If it's a subcategory, find its parent
      const parentId = catRecord.parent_id || catRecord.id;
      const parentRecord = sidebarCategories?.find(c => c.id === parentId) || catRecord;
      
      if (categoryGroups[parentRecord.id]) {
        categoryGroups[parentRecord.id].posts.push(post);
      } else {
        categoryGroups[parentRecord.id] = {
          id: parentRecord.id,
          name: parentRecord.name,
          slug: parentRecord.slug,
          posts: [post]
        };
      }
    } else {
      // Custom category text not in database (e.g. Cricket, Politics)
      const slug = catName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const customId = `custom-${slug}`;
      if (categoryGroups[customId]) {
        categoryGroups[customId].posts.push(post);
      } else {
        categoryGroups[customId] = {
          id: customId,
          name: catName,
          slug: slug,
          posts: [post]
        };
      }
    }
  });

  const CATEGORY_COLORS: Record<string, string> = {
    "ai-tools": "#8b5cf6", // Purple
    "creator-news": "#ff8c00", // Dark Orange
    "online-earning": "#10b981", // Green
    "scholarships-2026": "#3b82f6", // Blue
    "govt-schemes-2026": "#06b6d4", // Cyan
    "mobile-apps": "#ec4899", // Pink
    "news": "#ef4444", // Red
  };

  const getAccentColor = (slug: string) => {
    return CATEGORY_COLORS[slug.toLowerCase()] || "#3b82f6";
  };

  // Filter out groups without posts, sort them by latest post date, and limit to 7 sections
  const activeSections = Object.values(categoryGroups)
    .filter(g => g.posts.length > 0)
    .map(g => {
      const latestTime = Math.max(...g.posts.map(p => new Date(p.created_at).getTime()));
      return { 
        id: g.id,
        title: g.name,
        slug: g.slug,
        posts: g.posts,
        accent: getAccentColor(g.slug),
        latestTime 
      };
    })
    .sort((a, b) => b.latestTime - a.latestTime)
    .slice(0, 7);

  const hasBentoSections = currentPage === 1 && activeSections.length > 0;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop";

  const renderBentoSection = (title: string, posts: any[], accentColor: string, viewAllSlug: string) => {
    if (posts.length === 0) return null;
    
    return (
      <div className={styles.bentoGridSection} style={{ '--section-color': accentColor } as React.CSSProperties}>
        <div className={styles.bentoGridHeader}>
          <h2>{title}</h2>
          <Link href={`/category/${viewAllSlug}`} className={styles.viewAllLink}>
            View All &rarr;
          </Link>
        </div>
        <div className={styles.bentoGrid}>
          {posts.slice(0, 3).map((post: any, index: number) => {
            const cardTheme = getCategoryTheme(post.category);
            return (
              <Link 
                key={post.id} 
                href={`/blog/${post.slug}`} 
                className={styles.postCard}
                style={{
                  '--category-text': cardTheme.text,
                  '--category-bg': cardTheme.bg,
                  '--category-border': cardTheme.border,
                  '--category-solid': cardTheme.solid,
                  '--category-glow': cardTheme.glow,
                } as React.CSSProperties}
              >
                <div className={styles.postImageWrapper}>
                  <Image
                    src={post.featured_image || DEFAULT_IMAGE}
                    alt={post.title}
                    className={styles.postImage}
                    width={400}
                    height={250}
                  />
                </div>
                <div className={styles.postCardContent}>
                  <span className={styles.categoryText}>{post.category || "General"}</span>
                  <h3 className={styles.postTitle}>{post.title}</h3>
                  {post.excerpt && <p className={styles.postExcerpt}>{post.excerpt}</p>}
                  <span className={styles.postDate}>{formatDate(post.created_at)}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  };

  const featTheme = featuredPost ? getCategoryTheme(featuredPost.category) : null;

  return (
    <div className={styles.container}>
      {/* Hero / Featured - Only on Page 1 */}
      {currentPage === 1 && featuredPost ? (
        <section className={styles.heroSection}>
          <Link 
            href={`/blog/${featuredPost.slug}`} 
            className={styles.featuredCard}
            style={featTheme ? {
              '--category-text': featTheme.text,
              '--category-bg': featTheme.bg,
              '--category-border': featTheme.border,
              '--category-solid': featTheme.solid,
              '--category-glow': featTheme.glow,
            } as React.CSSProperties : undefined}
          >
            <div className={styles.featuredImageWrapper}>
              <Image
                src={featuredPost.featured_image || DEFAULT_IMAGE}
                alt={featuredPost.title}
                className={styles.image}
                width={800}
                height={450}
                priority
                quality={85}
              />
              <div className={styles.featuredOverlay}></div>
            </div>
            <div className={styles.featuredContent}>
              {featuredPost.category && <span className={styles.tag}>{featuredPost.category}</span>}
              <h1 className={styles.featuredTitle}>{featuredPost.title}</h1>
              {featuredPost.excerpt && <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>}
            </div>
          </Link>

          <div className={styles.trendingSidebar}>
            <h2 className={styles.sectionTitle}>Trending Now</h2>
            <div className={styles.trendingList}>
              {trendingPosts.map((post: any) => {
                const trendTheme = getCategoryTheme(post.category);
                return (
                  <div key={post.id} className={styles.trendingItem}>
                    <div className={styles.trendingImageWrapper}>
                      <Image 
                        src={post.featured_image || DEFAULT_IMAGE} 
                        alt="icon" 
                        className={styles.trendingThumb}
                        width={100}
                        height={70}
                      />
                    </div>
                    <div className={styles.trendingItemContent}>
                      <Link href={`/blog/${post.slug}`} className={styles.trendingTitle}>
                        {post.title}
                      </Link>
                      <span className={styles.trendingItemMeta}>
                        {formatDate(post.created_at)} • <span style={{ color: trendTheme.solid, fontWeight: 600 }}>{post.category || "General"}</span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : currentPage === 1 && !featuredPost ? (
        <section className={styles.emptyHero}>
          <h1>Welcome to Shah Insights</h1>
          <p>No posts yet. <Link href="/admin/posts/new">Create your first post →</Link></p>
        </section>
      ) : null}

      <AdsterraAd type="leaderboard" />

      {/* Latest Articles Grid */}
      <section className={styles.mainContent}>
        <div className={styles.postsSection}>
          {hasBentoSections ? (
            <div className={styles.bentoContainer}>
              {activeSections.map((sec) => (
                <React.Fragment key={sec.id}>
                  {renderBentoSection(sec.title, sec.posts, sec.accent, sec.slug)}
                </React.Fragment>
              ))}

              {/* Pagination (if multi-page, for SEO crawlers and deep linking) */}
              {totalPages > 1 && (
                <div className={styles.pagination}>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Link 
                      key={p} 
                      href={`/?page=${p}`} 
                      className={`${styles.pageBtn} ${currentPage === p ? styles.activePage : ""}`}
                    >
                      {p}
                    </Link>
                  ))}
                  {currentPage < totalPages && (
                    <Link href={`/?page=${currentPage + 1}`} className={styles.pageBtn}>
                      Next &rarr;
                    </Link>
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              <h2 className={styles.sectionTitle}>
                {currentPage === 1 ? "Latest Stories" : `More Stories - Page ${currentPage}`}
              </h2>
              
              {latestPosts && latestPosts.length > 0 ? (
                <>
                  <div className={styles.postsGrid}>
                    {latestPosts.map(post => {
                      const cardTheme = getCategoryTheme(post.category);
                      return (
                        <Link 
                          key={post.id} 
                          href={`/blog/${post.slug}`} 
                          className={styles.postCard}
                          style={{
                            '--category-text': cardTheme.text,
                            '--category-bg': cardTheme.bg,
                            '--category-border': cardTheme.border,
                            '--category-solid': cardTheme.solid,
                            '--category-glow': cardTheme.glow,
                          } as React.CSSProperties}
                        >
                          <div className={styles.postImageWrapper}>
                            <Image
                              src={post.featured_image || DEFAULT_IMAGE}
                              alt={post.title}
                              className={styles.postImage}
                              width={400}
                              height={250}
                            />
                          </div>
                          <div className={styles.postCardContent}>
                            <span className={styles.categoryText}>{post.category || "General"}</span>
                            <h3 className={styles.postTitle}>{post.title}</h3>
                            {post.excerpt && <p className={styles.postExcerpt}>{post.excerpt}</p>}
                            <span className={styles.postDate}>{formatDate(post.created_at)}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Pagination Buttons */}
                  {totalPages > 1 && (
                    <div className={styles.pagination}>
                      {currentPage > 1 && (
                        <Link href={`/?page=${currentPage - 1}`} className={styles.pageBtn}>
                          &larr; Prev
                        </Link>
                      )}
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <Link 
                          key={p} 
                          href={`/?page=${p}`} 
                          className={`${styles.pageBtn} ${currentPage === p ? styles.activePage : ""}`}
                        >
                          {p}
                        </Link>
                      ))}

                      {currentPage < totalPages && (
                        <Link href={`/?page=${currentPage + 1}`} className={styles.pageBtn}>
                          Next &rarr;
                        </Link>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <p className={styles.widgetText}>No more articles found on this page.</p>
              )}
            </>
          )}
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.categoriesWidget}>
            <h3 className={styles.widgetTitle}>Browse by Category</h3>
            <div className={styles.categoryTags}>
              {sidebarCategories && sidebarCategories.filter(c => !c.parent_id).map(cat => (
                <Link
                  href={`/category/${cat.slug}`}
                  key={cat.id}
                  className={styles.categoryTag}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <AdsterraAd type="sidebar" />

          <div className={styles.toolsWidget}>
            <h3 className={styles.widgetTitle}>Featured Tools</h3>
            <div className={styles.toolsList}>
              <Link href="/tools/youtube-thumbnail-downloader" className={styles.toolItem}>
                <div className={styles.toolIconWrap}>🎬</div>
                <div className={styles.toolInfo}>
                  <h4>YouTube Thumbnail Downloader</h4>
                  <p>Download high-quality thumbnails</p>
                </div>
              </Link>
              <Link href="/tools/youtube-tag-generator" className={styles.toolItem}>
                <div className={styles.toolIconWrap}>🏷️</div>
                <div className={styles.toolInfo}>
                  <h4>YouTube Tag Generator</h4>
                  <p>Generate viral SEO tags</p>
                </div>
              </Link>
              <Link href="/tools/bulk-image-converter" className={styles.toolItem}>
                <div className={styles.toolIconWrap}>🔄</div>
                <div className={styles.toolInfo}>
                  <h4>Bulk Image Converter</h4>
                  <p>Convert multiple images fast</p>
                </div>
              </Link>
              <Link href="/tools/bulk-image-resizer" className={styles.toolItem}>
                <div className={styles.toolIconWrap}>📐</div>
                <div className={styles.toolInfo}>
                  <h4>Bulk Image Resizer</h4>
                  <p>Resize images in batches</p>
                </div>
              </Link>
              <Link href="/tools/image-compressor" className={styles.toolItem}>
                <div className={styles.toolIconWrap}>🗜️</div>
                <div className={styles.toolInfo}>
                  <h4>Image Compressor</h4>
                  <p>Compress images for web</p>
                </div>
              </Link>
            </div>
            <Link href="/tools" className={styles.exploreToolsBtn}>
              Explore More Tools &rarr;
            </Link>
          </div>

          <AdsterraAd type="sidebar" />
        </aside>
      </section>
    </div>
  );
}
