"use client";
import { useState, useRef } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function JpgToWebpClient() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const convertImage = () => {
    if (!image || !preview) return;
    setIsConverting(true);
    
    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0);
      
      const dataUrl = canvas.toDataURL("image/webp", 0.9);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = image.name.replace(/\.[^/.]+$/, "") + ".webp";
      link.click();
      setIsConverting(false);
    };
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>JPG to WebP Converter - High Speed Web Optimization</h1>
        <p className={styles.subtitle}>Convert your JPG images to the modern WebP format to improve website speed and SEO rankings.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input type="file" accept="image/jpeg" onChange={handleFileChange} className={toolStyles.mainInput} />
          <button className={toolStyles.actionButton} onClick={convertImage} disabled={!image || isConverting}>
            {isConverting ? "Converting..." : "Convert to WebP"}
          </button>
        </div>

        {preview && (
          <div className={toolStyles.mainPreviewSection}>
             <div className={toolStyles.previewContainer} style={{ gridTemplateColumns: '1fr' }}>
                <div className={toolStyles.zoomWrapper}>
                  <img src={preview} alt="JPG Preview" className={toolStyles.mainPreviewImg} />
                </div>
             </div>
          </div>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Should You Use WebP Format?</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Next-Gen Image Format</h3>
              <p>WebP is a modern image format developed by Google that provides superior lossless and lossy compression for images on the web. Using WebP, webmasters and developers can create smaller, richer images that make the web faster.</p>
              <p>WebP lossless images are <strong>26% smaller</strong> in size compared to PNGs, and lossy images are <strong>25-34% smaller</strong> than comparable JPEGs.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Boost Your Google PageSpeed Score</h3>
              <p>If you test your website on Google PageSpeed Insights, one of the most common recommendations is to "Serve images in next-gen formats" like WebP. By converting your JPGs, you directly address this issue, leading to better mobile performance scores and improved SEO.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Convert JPG to WebP Online</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Upload JPG:</strong> Select the image from your computer.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Instant Preview:</strong> Verify that the image has loaded correctly in our secure viewer.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Convert & Save:</strong> Click the convert button, and our tool will handle the heavy lifting in your browser.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>JPG to WebP FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Is WebP supported by all browsers?</h4>
                <p>Yes, all modern browsers including Chrome, Firefox, Safari, and Edge fully support WebP images.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Will the quality decrease?</h4>
                <p>Our tool uses a 90% quality setting, which is the industry standard for maintaining visual excellence while maximizing file size reduction.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is this tool free to use?</h4>
                <p>Absolutely. You can convert as many images as you want without any registration or hidden fees.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
