"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

const SOCIAL_PRESETS = [
  { name: "YouTube Thumbnail", w: 1280, h: 720 },
  { name: "TikTok Video", w: 1080, h: 1920 },
  { name: "Instagram Post", w: 1080, h: 1080 },
  { name: "Twitter/X Header", w: 1500, h: 500 },
  { name: "Facebook Cover", w: 820, h: 312 }
];

export default function ImageResizerClient() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [width, setWidth] = useState(1280);
  const [height, setHeight] = useState(720);
  const [format, setFormat] = useState("image/jpeg");
  const [resized, setResized] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResized(null);
    }
  };

  const applyPreset = (w: number, h: number) => {
    setWidth(w);
    setHeight(h);
  };

  const resizeImage = async () => {
    if (!image || !preview) return;
    setIsProcessing(true);
    
    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0, width, height);
      
      const dataUrl = canvas.toDataURL(format, format === "image/jpeg" ? 0.95 : undefined);
      setResized(dataUrl);
      setIsProcessing(false);
    };
  };

  const downloadImage = () => {
    if (!resized) return;
    const link = document.createElement("a");
    link.href = resized;
    const extension = format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg";
    link.download = `resized-${width}x${height}.${extension}`;
    link.click();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Online Image Resizer - Custom Dimensions Fast</h1>
        <p className={styles.subtitle}>Resize any image to specific pixel dimensions instantly without uploading to a server.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input type="file" accept="image/*" onChange={handleFileChange} className={toolStyles.mainInput} />
          <button className={toolStyles.actionButton} onClick={resizeImage} disabled={!image || isProcessing}>
            {isProcessing ? "Resizing..." : "Resize Image"}
          </button>
        </div>

        <div className={toolStyles.configGrid}>
           <div className={toolStyles.configItem} style={{ gridColumn: '1 / -1' }}>
              <label>Select Preset Size</label>
              <select 
                className={toolStyles.mainInput} 
                style={{ background: 'var(--bg-color)', width: '100%' }}
                onChange={(e) => {
                  const preset = SOCIAL_PRESETS.find(p => p.name === e.target.value);
                  if (preset) applyPreset(preset.w, preset.h);
                }}
              >
                <option value="">-- Custom Size --</option>
                {SOCIAL_PRESETS.map(p => (
                  <option key={p.name} value={p.name}>{p.name} ({p.w}x{p.h})</option>
                ))}
              </select>
           </div>
           
           <div className={toolStyles.configItem}>
              <label>Width (px)</label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
           </div>
           <div className={toolStyles.configItem}>
              <label>Height (px)</label>
              <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} />
           </div>
           <div className={toolStyles.configItem}>
              <label>Output Format</label>
              <select value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="image/jpeg">JPEG (.jpg)</option>
                <option value="image/png">PNG (.png)</option>
                <option value="image/webp">WebP (.webp)</option>
              </select>
           </div>
        </div>

        {resized && (
          <div className={toolStyles.resultsArea}>
            <div className={toolStyles.previewContainer} style={{ gridTemplateColumns: '1fr' }}>
              <div className={toolStyles.zoomWrapper}>
                <img src={resized} alt="Resized Result" className={toolStyles.mainPreviewImg} />
              </div>
            </div>
            <button className={toolStyles.copyButton} onClick={downloadImage}>Download Resized Image</button>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Professional Image Resizing for Web & Social Media</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Why Precise Dimensions Matter</h3>
              <p>Uploading an image that is larger than its display size is a waste of bandwidth and slows down your website. Our <strong>Advanced Image Resizer</strong> allows you to set exact pixel dimensions, ensuring your photos fit perfectly into your website's layout or social media requirements without any stretching or distortion.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Privacy & Security</h3>
              <p>Most online resizers require you to upload your photos to their servers. We do things differently. Our tool processes your images locally in your browser. This means your private photos never leave your device, making this the safest way to resize your media.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Resize Your Photos Online</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Select File:</strong> Upload the photo you want to resize (JPG, PNG, or WebP).</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Enter Dimensions:</strong> Input your desired width and height in pixels.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Download:</strong> Click resize and save the optimized image to your device instantly.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Image Resizer FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Will the image look stretched?</h4>
                <p>If you enter dimensions that don't match the original aspect ratio, the image will be scaled to fit those exact numbers. For best results, calculate the ratio beforehand.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. What formats are supported?</h4>
                <p>We support all common web formats including JPG, PNG, and WebP. The output is optimized as a high-quality JPEG for maximum compatibility.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is there a cost to use this?</h4>
                <p>No. Like all tools on Shah Insights, the image resizer is 100% free with no registration or watermarks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
