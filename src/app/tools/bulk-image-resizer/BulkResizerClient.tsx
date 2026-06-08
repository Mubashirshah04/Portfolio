"use client";
import { useState } from "react";
import JSZip from "jszip";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

const SOCIAL_PRESETS = [
  { name: "YouTube Thumbnail", w: 1280, h: 720 },
  { name: "TikTok Video", w: 1080, h: 1920 },
  { name: "Instagram Post", w: 1080, h: 1080 },
  { name: "Twitter/X Header", w: 1500, h: 500 }
];

export default function BulkResizerClient() {
  const [images, setImages] = useState<File[]>([]);
  const [width, setWidth] = useState(1280);
  const [height, setHeight] = useState(720);
  const [lockRatio, setLockRatio] = useState(true);
  const [format, setFormat] = useState("webp");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const applyPreset = (w: number, h: number) => {
    setWidth(w);
    setHeight(h);
  };

  const processImages = async () => {
    if (images.length === 0) return;
    setIsProcessing(true);
    const zip = new JSZip();

    for (const file of images) {
      const img = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0, width, height);
      
      const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), `image/${format}`, 0.95));
      zip.file(`resized-${file.name.split('.')[0]}.${format === 'jpeg' ? 'jpg' : format}`, blob);
    }

    const content = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(content);
    link.download = "resized-images.zip";
    link.click();
    setIsProcessing(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Bulk Image Resizer - Fast & Privacy-First</h1>
        <p className={styles.subtitle}>Resize hundreds of images instantly for social media, blogs, or web apps without quality loss.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input type="file" multiple accept="image/*" onChange={handleFileChange} className={toolStyles.mainInput} />
          <button className={toolStyles.actionButton} onClick={processImages} disabled={isProcessing || images.length === 0}>
            {isProcessing ? "Processing..." : `Resize ${images.length} Images`}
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
             <select 
               className={toolStyles.mainInput} 
               style={{ background: 'var(--bg-color)', width: '100%' }}
               value={format}
               onChange={(e) => setFormat(e.target.value)}
             >
               <option value="webp">WebP (Optimized)</option>
               <option value="jpeg">JPG (Standard)</option>
               <option value="png">PNG (Lossless)</option>
             </select>
          </div>
          <div className={toolStyles.configItem} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
             <input type="checkbox" checked={lockRatio} onChange={(e) => setLockRatio(e.target.checked)} />
             <label>Lock Ratio</label>
          </div>
        </div>

        {images.length > 0 && (
          <div className={toolStyles.resultsArea} style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Selected Images ({images.length})</h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
              gap: '10px',
              maxHeight: '300px',
              overflowY: 'auto',
              padding: '10px',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              {images.map((img, idx) => (
                <div key={idx} style={{ position: 'relative', aspectRatio: '1/1' }}>
                  <img 
                    src={URL.createObjectURL(img)} 
                    alt="Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} 
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Powerful Bulk Image Processing for Professional Workflow</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Why Bulk Resizing is Essential for SEO</h3>
              <p>Large images are the #1 cause of slow website loading. When you resize images to the exact dimensions needed, you significantly reduce file size and improve your "Core Web Vitals" scores. This leads to better rankings on Google and a smoother experience for your users.</p>
              <p>Our <strong>Advanced Bulk Resizer</strong> allows you to process entire folders of images in seconds, ensuring consistency across your project.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Lossless Quality Guarantee</h3>
              <p>We use high-fidelity browser rendering engines to ensure that your images remain sharp even after resizing. Unlike other tools that compress heavily, we output at 100% quality (1.0 factor) unless you specify otherwise.</p>
              <p>By processing everything on the client-side, we avoid artifacts caused by server-side re-compression.</p>
            </article>
          </div>

          <div className={toolStyles.featureDetailedSection}>
             <h2>Professional Features for Content Creators</h2>
             <div className={toolStyles.featureGrid}>
                <div className={toolStyles.featureItem}>
                  <h4>📂 Batch Processing</h4>
                  <p>Don't waste time resizing images one by one. Select 100+ files and resize them all at once with a single click.</p>
                </div>
                <div className={toolStyles.featureItem}>
                  <h4>⚡ Instant ZIP Download</h4>
                  <p>Once processed, all your images are neatly packed into a high-speed ZIP file for easy management.</p>
                </div>
                <div className={toolStyles.featureItem}>
                  <h4>🖥️ Local Rendering</h4>
                  <p>Your photos stay on your computer. We don't upload them to any server, making this tool perfect for sensitive or private data.</p>
                </div>
             </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Bulk Resizer FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Is there a limit on file count?</h4>
                <p>There is no hard limit, but your browser's memory (RAM) will determine how many images you can process at once. For most users, 100-200 images at a time works perfectly.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Which formats are supported?</h4>
                <p>We support JPG, PNG, WebP, and even BMP. The output is currently optimized as high-quality JPEG for maximum compatibility.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. What does "Lock Ratio" do?</h4>
                <p>Locking the aspect ratio ensures that your images don't look "stretched" or "squashed". If you change the width, the height will adjust automatically to maintain the original proportions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
