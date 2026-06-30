"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./AppScreenshots.module.css";

interface AppScreenshotsProps {
  screenshots: string[];
  appTitle: string;
}

export default function AppScreenshots({ screenshots, appTitle }: AppScreenshotsProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  if (!screenshots || screenshots.length === 0) return null;

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
    document.body.style.overflow = "hidden"; // Disable scroll when modal open
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
    document.body.style.overflow = "unset";
  };

  const navigateImage = (direction: "next" | "prev", e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid closing lightbox
    if (activeImageIndex === null) return;
    
    let newIndex = activeImageIndex;
    if (direction === "next") {
      newIndex = (activeImageIndex + 1) % screenshots.length;
    } else {
      newIndex = (activeImageIndex - 1 + screenshots.length) % screenshots.length;
    }
    setActiveImageIndex(newIndex);
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.sectionTitle}>Screenshots</h2>
      
      {/* Horizontal slider */}
      <div className={styles.slider}>
        {screenshots.map((url, idx) => (
          <div key={idx} className={styles.slideItem} onClick={() => openLightbox(idx)}>
            <Image
              src={url}
              alt={`${appTitle} Screenshot ${idx + 1}`}
              width={300}
              height={180}
              className={styles.thumbnail}
              unoptimized
            />
            <div className={styles.overlay}>
              <span className={styles.zoomIcon}>🔍 Zoom</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close Lightbox">
            ✕
          </button>
          
          <button className={styles.navBtnLeft} onClick={(e) => navigateImage("prev", e)} aria-label="Previous Image">
            ‹
          </button>
          
          <div className={styles.lightboxContent}>
            <Image
              src={screenshots[activeImageIndex]}
              alt={`${appTitle} Full Screenshot ${activeImageIndex + 1}`}
              width={1200}
              height={700}
              className={styles.largeImage}
              unoptimized
            />
            <div className={styles.imageCounter}>
              {activeImageIndex + 1} / {screenshots.length}
            </div>
          </div>
          
          <button className={styles.navBtnRight} onClick={(e) => navigateImage("next", e)} aria-label="Next Image">
            ›
          </button>
        </div>
      )}
    </div>
  );
}
