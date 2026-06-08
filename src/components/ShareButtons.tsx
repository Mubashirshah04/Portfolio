"use client";

import { useState } from "react";
import styles from "@/app/blog/[slug]/page.module.css";

interface ShareProps {
  title: string;
  slug: string;
}

export function ShareButtons({ title, slug }: ShareProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" ? window.location.href : `https://shahinsights.com/blog/${slug}`;

  const shareOnX = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`, "_blank");
  };

  const shareOnFB = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank");
  };

  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, "_blank");
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.socialSticky}>
      <button className={styles.socialIcon} onClick={shareOnX} title="Share on X">𝕏</button>
      <button className={styles.socialIcon} onClick={shareOnFB} title="Share on Facebook">f</button>
      <button className={styles.socialIcon} onClick={shareOnLinkedIn} title="Share on LinkedIn">in</button>
      <button className={styles.socialIcon} onClick={copyLink} title="Copy Link">
        {copied ? "✓" : "🔗"}
      </button>
    </div>
  );
}
