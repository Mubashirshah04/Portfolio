"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import styles from "./media.module.css";
import Image from "next/image";

interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  created_at: string;
}

interface PostItem {
  id: string;
  title: string;
  content: string;
  featured_image: string | null;
}

export default function MediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const supabase = createClient();

  useEffect(() => {
    fetchMedia();
    fetchPosts();
  }, []);

  const fetchMedia = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("media")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setMedia(data);
    }
    setLoading(false);
  };

  const fetchPosts = async () => {
    const { data } = await supabase
      .from("posts")
      .select("id, title, content, featured_image");
    if (data) setPosts(data);
  };

  const getExtension = (url: string) => {
    return url.split('.').pop()?.toLowerCase() || "unknown";
  };

  const getFilePathFromUrl = (url: string) => {
    // Expected format: .../storage/v1/object/public/blog-media/filename.ext
    const parts = url.split("/");
    return parts[parts.length - 1];
  };

  const handleDelete = async (item: MediaItem) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${item.name}"? This cannot be undone.`);
    if (!confirmed) return;

    setDeletingId(item.id);
    await deleteSingleItem(item);
    setDeletingId(null);
  };

  const deleteSingleItem = async (item: MediaItem) => {
    try {
      const fileName = getFilePathFromUrl(item.url);

      // 1. Delete from Storage
      const { error: storageError } = await supabase.storage
        .from("blog-media")
        .remove([fileName]);

      // Note: We continue even if storage delete fails (maybe file was already gone)
      if (storageError) {
        console.warn("Storage delete warning (might already be deleted):", storageError.message);
      }

      // 2. Delete from Database
      const { error: dbError } = await supabase
        .from("media")
        .delete()
        .eq("id", item.id);

      if (dbError) {
        console.error("Database delete error:", dbError.message);
        alert(`Database error: ${dbError.message}`);
        return false;
      }

      // Update local state immediately
      setMedia(prev => prev.filter(m => m.id !== item.id));
      return true;
    } catch (err) {
      console.error("Unexpected error during delete:", err);
      return false;
    }
  };

  const handleBulkDelete = async () => {
    const count = filteredMedia.length;
    if (count === 0) return;

    const confirmed = window.confirm(`Are you sure you want to delete ALL ${count} items in the current view? This cannot be undone.`);
    if (!confirmed) return;

    setLoading(true);
    let successCount = 0;
    
    // Process one by one to ensure each is handled
    for (const item of filteredMedia) {
      const success = await deleteSingleItem(item);
      if (success) successCount++;
    }

    alert(`Operation complete. Deleted ${successCount} out of ${count} items.`);
    
    // Final refresh to be absolutely sure
    fetchMedia();
    setLoading(false);
  };

  const getUsage = (url: string) => {
    return posts.filter(post => 
      post.featured_image === url || 
      (post.content && post.content.includes(url))
    );
  };

  const filteredMedia = media.filter(item => {
    if (filter === "all") return true;
    if (filter === "webp") return getExtension(item.url) === "webp";
    if (filter === "old") return ["jpg", "jpeg", "png"].includes(getExtension(item.url));
    return true;
  });

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Media Library</h1>
          <p className={styles.subtitle}>Manage your website images and files</p>
        </div>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Total Items</span>
            <span className={styles.statValue}>{media.length}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Selected View</span>
            <span className={styles.statValue}>{filteredMedia.length}</span>
          </div>
        </div>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <button 
            className={`${styles.filterBtn} ${filter === 'all' ? styles.activeFilter : ''}`}
            onClick={() => setFilter('all')}
          >
            All Media
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'webp' ? styles.activeFilter : ''}`}
            onClick={() => setFilter('webp')}
          >
            WebP (Optimized)
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'old' ? styles.activeFilter : ''}`}
            onClick={() => setFilter('old')}
          >
            Old Formats (JPG/PNG)
          </button>
        </div>
        <div className={styles.toolbarActions}>
          {filter !== 'all' && filteredMedia.length > 0 && (
            <button className={styles.bulkDeleteBtn} onClick={handleBulkDelete} disabled={loading}>
              🗑️ Delete All {filter === 'old' ? 'Old' : 'Filtered'}
            </button>
          )}
          <button className={styles.refreshBtn} onClick={fetchMedia} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className={styles.loadingState}>
          <div className={styles.spinner}></div>
          <p>Loading your media gallery...</p>
        </div>
      ) : filteredMedia.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🖼️</div>
          <h3>No images found</h3>
          <p>Try changing your filter or upload some new media.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredMedia.map((item) => {
            const ext = getExtension(item.url);
            const isOld = ["jpg", "jpeg", "png"].includes(ext);
            
            return (
              <div key={item.id} className={`${styles.card} ${isOld ? styles.oldFormatCard : ''}`}>
                <div className={styles.imageWrapper}>
                  <img src={item.url} alt={item.name} className={styles.image} />
                  <div className={styles.badge}>
                    {ext.toUpperCase()}
                  </div>
                  {isOld && <div className={styles.warningBadge}>Old Format</div>}
                </div>
                <div className={styles.details}>
                  <h3 className={styles.itemName} title={item.name}>{item.name}</h3>
                  <div className={styles.meta}>
                    <span>{formatSize(item.size)}</span>
                    <span>•</span>
                    <span>{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className={styles.usageSection}>
                    <h4 className={styles.usageTitle}>Used In:</h4>
                    {getUsage(item.url).length > 0 ? (
                      <ul className={styles.usageList}>
                        {getUsage(item.url).map(post => (
                          <li key={post.id}>
                            <a href={`/admin/posts/edit/${post.id}`} target="_blank" className={styles.postLink}>
                              📄 {post.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={styles.noUsage}>Not used in any posts</p>
                    )}
                  </div>

                  <div className={styles.actions}>
                    <button 
                      className={styles.deleteBtn}
                      onClick={() => handleDelete(item)}
                      disabled={deletingId === item.id}
                    >
                      {deletingId === item.id ? "..." : "🗑️ Delete"}
                    </button>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.viewLink}>
                      👁️ View
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
