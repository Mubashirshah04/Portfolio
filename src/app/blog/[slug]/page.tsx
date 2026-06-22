import Link from "next/link";
import styles from "./page.module.css";
import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { CommentForm } from "@/components/CommentForm";
import { ShareButtons } from "@/components/ShareButtons";
import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { extractFAQsFromMarkdown } from "@/utils/markdownParser";
import AdsterraAd from "@/components/AdsterraAd";

import { marked } from "marked";

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("posts")
    .select("title, excerpt, featured_image, featured_image_alt, tags, created_at, seo_title, meta_description, focus_keyword")
    .eq("slug", slug)
    .single();

  if (!post) {
    return {
      title: "Blog Post Not Found - Shah Insights",
    };
  }

  const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200";
  
  // Use custom SEO Title if provided, otherwise fallback to default format
  const pageTitle = post.seo_title || `${post.title} - Shah Insights`;
  
  // Use custom Meta Description if provided, otherwise fallback to excerpt
  const desc = post.meta_description || post.excerpt || `Read the latest article about ${post.title} on Shah Insights.`;

  // Merge tags and focus keywords into meta keywords
  const keywordList = [
    ...(post.focus_keyword ? [post.focus_keyword] : []),
    ...(post.tags || [])
  ];

  return {
    title: pageTitle,
    description: desc,
    keywords: keywordList.length > 0 ? keywordList.join(", ") : undefined,
    openGraph: {
      title: pageTitle,
      description: desc,
      images: [
        {
          url: post.featured_image || DEFAULT_IMAGE,
          width: 1200,
          height: 630,
          alt: post.featured_image_alt || post.title,
        },
      ],
      type: "article",
      publishedTime: post.created_at,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: desc,
      images: [post.featured_image || DEFAULT_IMAGE],
    },
  };
}

// Enhanced renderer configuration
marked.setOptions({
  breaks: true,
  gfm: true,
});

// Full markdown renderer using marked library
function renderContent(content: string) {
  if (!content) return null;
  
  // Pre-process content to preserve multiple newlines/gaps
  // Handling both \n and \r\n, and ensuring triple or more newlines are preserved as gaps
  const processedContent = content.replace(/(\r\n|\n){3,}/g, '\n\n&nbsp;\n\n');

  const renderer = new marked.Renderer();
  renderer.heading = ({ text, depth }) => {
    const id = text.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-');
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  };

  const html = marked.parse(processedContent, { renderer }) as string;

  // Split HTML by top-level closing tags to insert ads in-between blocks
  const blocks = html.split(/(<\/p>|<\/h2>|<\/h3>|<\/ul>|<\/ol>|<\/blockquote>|<\/pre>)/i);
  const reconstructed: string[] = [];
  for (let i = 0; i < blocks.length; i += 2) {
    const contentBlock = blocks[i];
    const closingTag = blocks[i + 1] || '';
    if (contentBlock.trim() || closingTag) {
      reconstructed.push(contentBlock + closingTag);
    }
  }

  return (
    <div className={styles.articleProse + " prose-content"}>
      {reconstructed.map((blockHtml, index) => {
        const blockKey = `block-${index}`;
        
        // Strategic ad insertion:
        // 1. First ad (leaderboard): after the 3rd block (index === 2)
        // 2. Second ad (sidebar/rectangle): after the 6th block (index === 5) - only if article is longer
        const shouldShowFirstAd = index === 2;
        const shouldShowSecondAd = reconstructed.length > 7 && index === 5;

        return (
          <div key={blockKey}>
            <div dangerouslySetInnerHTML={{ __html: blockHtml }} />
            {shouldShowFirstAd && (
              <AdsterraAd type="leaderboard" />
            )}
            {shouldShowSecondAd && (
              <AdsterraAd type="sidebar" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!post || error) notFound();

  // 1. Fetch Trending Posts (Based on views in analytics)
  const { data: trendingViews } = await supabase
    .from("analytics")
    .select("post_id")
    .eq("event_type", "view");
  
  const viewCounts: Record<string, number> = {};
  trendingViews?.forEach(v => {
    if (v.post_id) viewCounts[v.post_id] = (viewCounts[v.post_id] || 0) + 1;
  });

  const { data: allPublished } = await supabase
    .from("posts")
    .select("id, title, slug, created_at, category, featured_image")
    .eq("status", "published")
    .limit(50);
  
  const trendingPosts = (allPublished || [])
    .map(p => ({ ...p, views: viewCounts[p.id] || 0 }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  // 2. Fetch categories for sidebar
  const { data: sidebarCats } = await supabase
    .from("categories")
    .select("name, slug")
    .is("parent_id", null)
    .limit(10);

  // 3. You May Also Like (Mixed Category + Recent)
  const categoryPosts = (allPublished || [])
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 2); // Take 2 from same category
  
  const otherRecent = (allPublished || [])
    .filter(p => p.id !== post.id && !categoryPosts.find(cp => cp.id === p.id))
    .slice(0, 4 - categoryPosts.length); // Fill the rest with recent ones
  
  const mixedPosts = [...categoryPosts, ...otherRecent];

  // 4. Fetch approved comments
  const { data: comments } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", post.id)
    .eq("is_approved", true)
    .order("created_at", { ascending: false });

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200";

  // TOC Extraction for Markdown
  const extractHeadings = (content: string) => {
    const headings: { id: string; text: string; level: number }[] = [];
    const mdHeadingRegex = /^(#{2,3})\s+(.*)$/gm;
    let match;
    while ((match = mdHeadingRegex.exec(content)) !== null) {
      const level = match[1].length;
      // Strip all HTML tags from the heading text for TOC display
      const text = match[2].trim().replace(/<[^>]*>?/gm, ''); 
      const id = text.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-');
      headings.push({ id, text, level });
    }
    return headings;
  };

  const headings = extractHeadings(post.content || "");

  // Reading Time Estimation
  const wordsPerMinute = 225;
  const noOfWords = (post.content || "").split(/\s/g).length;
  const minutes = Math.ceil(noOfWords / wordsPerMinute);
  const readingTime = `${minutes} min read`;

  // BlogPosting Schema
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://shahinsights.com/blog/${post.slug}`
    },
    "headline": post.title,
    "description": post.excerpt || post.title,
    "image": post.featured_image || DEFAULT_IMAGE,
    "datePublished": new Date(post.created_at).toISOString(),
    "dateModified": post.updated_at ? new Date(post.updated_at).toISOString() : new Date(post.created_at).toISOString(),
    "author": {
      "@type": "Person",
      "name": "Mubashir Shah"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Shah Insights",
      "logo": {
        "@type": "ImageObject",
        "url": "https://shahinsights.com/icon.png"
      }
    }
  };

  // FAQ Schema from Markdown
  const markdownFAQs = extractFAQsFromMarkdown(post.content || "");
  const faqSchema = markdownFAQs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": markdownFAQs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  } : null;

  return (
    <>
      <JsonLd schema={blogSchema} />
      {faqSchema && <JsonLd schema={faqSchema} />}
      <article className={styles.postWrapper}>
      {/* 1. Header Section */}
      <header className={styles.postHeader}>
        <div className={styles.headerContainer}>
          {post.category && (
            <span className={styles.categoryLabel}>✨ {post.category}</span>
          )}
          <h1 className={styles.mainTitle}>{post.title}</h1>
          <div className={styles.postMeta}>
            <div className={`${styles.authorGroup} ${styles.hideMobile}`}>
              <div className={styles.avatarMini}>M</div>
              <span>By Mubashir Shah</span>
            </div>
            <span className={`${styles.metaDivider} ${styles.hideMobile}`}></span>
            <span>📅 {formatDate(post.created_at)}</span>
            <span className={`${styles.metaDivider} ${styles.hideMobile}`}></span>
            <span className={styles.hideMobile}>⏱️ {readingTime}</span>
          </div>
        </div>
      </header>

      {/* 2. Featured Image */}
      <div className={styles.heroWrapper}>
        <img
          src={post.featured_image || DEFAULT_IMAGE}
          alt={post.featured_image_alt || post.title}
          className={styles.heroImg}
        />
      </div>

      <AdsterraAd type="leaderboard" />

      {/* 3. Main Content Area */}
      <div className={styles.contentGrid}>
        {/* Center: Article Body */}
        <main className={styles.mainArticle}>
          {headings.length > 0 && (
            <details className={styles.tocBox} open>
              <summary className={styles.tocSummary}>
                <span className={styles.tocTitle}>📌 In This Article</span>
                <span className={styles.tocToggleIcon}>▼</span>
              </summary>
              <ul className={styles.tocList}>
                {headings.map((h, i) => (
                  <li key={i} className={h.level === 3 ? styles.tocSubItem : styles.tocItem}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <div className={styles.articleProse}>
            {renderContent(post.content || "")}
          </div>

          <AdsterraAd type="native" />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className={styles.postTags}>
              {post.tags.map((tag: string) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className={styles.tagItem}
                >
                  # {tag}
                </Link>
              ))}
            </div>
          )}

          {/* Author Box */}
          <div className={styles.authorBox}>
            <div className={styles.authorAvatar}>
              MS
            </div>
            <div className={styles.authorDetails}>
              <h4 className={styles.authorName}>
                Mubashir Shah
              </h4>
              <p className={styles.authorTitle}>
                Founder, Shah Insights
              </p>
              <p className={styles.authorBio}>
                Mubashir Shah is a digital growth expert and tech enthusiast. He created Shah Insights to publish practical guides, real earning opportunities, and latest technology updates in simple language.
              </p>
            </div>
          </div>

          {/* Comments Section */}
          <section className={styles.commentSectionWrapper}>
            <div className={styles.commentsList}>
               <h3 className={styles.commentHeading}>
                 💬 {comments && comments.length > 0 ? `${comments.length} Comments` : "Comments"}
               </h3>
               
               {comments && comments.length > 0 ? (
                  comments.map((comment) => (
                    <div key={comment.id} className={styles.commentItem}>
                      <div className={styles.commentHeader}>
                        <div className={styles.commentAuthorAvatar}>
                          {comment.author_name.charAt(0).toUpperCase()}
                        </div>
                        <div className={styles.commentAuthorMeta}>
                          <strong>{comment.author_name}</strong>
                          <span>{formatDate(comment.created_at)}</span>
                        </div>
                      </div>
                      <div className={styles.commentBody}>
                        {comment.content}
                      </div>
                    </div>
                  ))
               ) : (
                 <p style={{ color: "var(--text-muted)", fontStyle: "italic", marginBottom: "2rem" }}>
                   No approved comments yet. Be the first to share your thoughts!
                 </p>
               )}
            </div>
            
            <CommentForm postId={post.id} />
          </section>
        </main>

        {/* Right Side: Sidebar Widgets */}
        <aside className={styles.sidebarWidgets}>
          <div className={styles.widget}>
            <h3 className={styles.widgetHeader}>🔥 Trending Now</h3>
            <div className={styles.trendingPosts}>
              {trendingPosts.length > 0 ? trendingPosts.map((rp, i) => (
                <Link key={rp.id} href={`/blog/${rp.slug}`} className={styles.trendingCard}>
                  <div className={styles.trendingImageSmall}>
                    <img 
                      src={rp.featured_image || DEFAULT_IMAGE} 
                      alt={rp.title} 
                      className={styles.trendingThumbSmall}
                    />
                  </div>
                  <div className={styles.trendingDetails}>
                    <h4>{rp.title}</h4>
                    <span>📅 {formatDate(rp.created_at)}</span>
                  </div>
                </Link>
              )) : <p>No trending posts yet.</p>}
            </div>
          </div>

          <div className={styles.widget}>
             <h3 className={styles.widgetHeader}>📩 Newsletter</h3>
             <div className={styles.newsletterBox}>
                <p>Get the best stories delivered directly to your inbox weekly.</p>
                <input type="email" placeholder="Enter your email" className={styles.newsletterInput} />
                <button className={styles.newsletterBtn}>Subscribe Now</button>
             </div>
          </div>

          <AdsterraAd type="sidebar" />

          <div className={styles.widget}>
             <h3 className={styles.widgetHeader}>📂 Categories</h3>
             <div className={styles.catGrid}>
                {sidebarCats && sidebarCats.length > 0 ? sidebarCats.map(c => (
                  <Link key={c.slug} href={`/category/${c.slug}`} className={styles.catLink}>{c.name}</Link>
                )) : ["AI Tools", "Finance", "Crypto", "Tech"].map(c => (
                  <Link key={c} href={`/category/${c.toLowerCase()}`} className={styles.catLink}>{c}</Link>
                ))}
             </div>
          </div>

          <div className={`${styles.widget} ${styles.toolsWidget}`}>
            <h3 className={styles.widgetHeader}>🛠️ Featured Tools</h3>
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
      </div>

      {/* 4. Recent Posts Section (Bottom) */}
      <section className={styles.recentPostsSection}>
        <div className={styles.recentSeparator}>
           <span>You May Also Like</span>
        </div>
        <div className={styles.recentGrid}>
           {mixedPosts.map(rp => (
             <Link key={rp.id} href={`/blog/${rp.slug}`} className={styles.recentCard}>
                <div className={styles.recentImgWrap}>
                   <img src={rp.featured_image || DEFAULT_IMAGE} alt={rp.title} />
                </div>
                <div className={styles.recentContent}>
                   <span className={styles.recentCat}>{rp.category || "General"}</span>
                   <h4>{rp.title}</h4>
                   <span className={styles.recentDate}>{formatDate(rp.created_at)}</span>
                </div>
             </Link>
           ))}
        </div>
      </section>
    </article>
    </>
  );
}
