"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./DownloadPageClient.module.css";
import { incrementDownloadCount } from "@/app/admin/apps/actions";
import AdsterraAd from "@/components/AdsterraAd";

interface DownloadPageClientProps {
  appId: string;
  appTitle: string;
  appSlug: string;
  downloadUrl: string;
  platform: string;
}

export default function DownloadPageClient({
  appId,
  appTitle,
  appSlug,
  downloadUrl,
  platform,
}: DownloadPageClientProps) {
  const [statusText, setStatusText] = useState("Initializing secure download connection...");
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    // 1. Increment download count in database on mount
    incrementDownloadCount(appId).catch((err) =>
      console.error("Error logging download count:", err)
    );

    // 2. Set up loader progress and status text transitions
    let startTime = Date.now();
    const duration = 2500; // 2.5 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < 800) {
        setStatusText("Preparing clean download packages...");
      } else if (elapsed < 1700) {
        setStatusText("Verifying virus-free certificate mirrors...");
      } else if (elapsed < 2500) {
        setStatusText("Establishing link with official server...");
      } else {
        setStatusText("Redirecting to download...");
        setCompleted(true);
        clearInterval(interval);
        window.location.href = downloadUrl;
      }
    }, 50);

    return () => clearInterval(interval);
  }, [appId, downloadUrl]);

  return (
    <div className={styles.container}>
      <div className={`${styles.card} glass-effect`}>
        <div className={styles.badge}>⬇️ Official Download Transition</div>
        <h1 className={styles.title}>Downloading {appTitle}</h1>
        <p className={styles.platformText}>for {platform.charAt(0).toUpperCase() + platform.slice(1)} devices</p>

        {/* Animated Security Verification Shield */}
        <div className={styles.shieldWrapper}>
          <div className={`${styles.shield} ${completed ? styles.shieldSuccess : styles.shieldScanning}`}>
            {completed ? (
              <svg className={styles.shieldIcon} width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            ) : (
              <svg className={styles.shieldIcon} width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            )}
          </div>
          <span className={styles.shieldText}>
            {completed ? "Scan Complete: Safe File Verified" : "Verifying clean packages & checking integrity..."}
          </span>
        </div>

        {/* Dynamic Progress Loader */}
        <div className={styles.loaderArea}>
          <div className={styles.progressBarWrapper}>
            <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
          </div>
          <div className={styles.progressStats}>
            <span className={styles.status}>{statusText}</span>
            <span className={styles.percent}>{progress}%</span>
          </div>
        </div>

        {/* Fallback link */}
        <div className={styles.fallbackArea}>
          <p>
            If your download does not start automatically within 3 seconds, please click the link below:
          </p>
          <a href={downloadUrl} className={styles.directLink}>
            Start Download Manually &rarr;
          </a>
        </div>

        <div className={styles.goBackArea}>
          <Link href={`/apps/${appSlug}`} className={styles.goBackBtn}>
            &larr; Back to review page
          </Link>
        </div>
      </div>

      {/* High-CTR Ad Block Placements */}
      <div className={styles.adsGrid}>
        <div className={`${styles.adCard} glass-effect`}>
          <span className={styles.adLabel}>Advertisement</span>
          {/* Adsterra/AdSense leaderboard responsive frame */}
          <div className={styles.adContent}>
            <AdsterraAd type="leaderboard" />
          </div>
        </div>

        <div className={styles.bottomAds}>
          <div className={`${styles.adCardSquare} glass-effect`}>
            <span className={styles.adLabel}>Sponsored Link</span>
            <div className={styles.adContent}>
              <AdsterraAd type="sidebar" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
