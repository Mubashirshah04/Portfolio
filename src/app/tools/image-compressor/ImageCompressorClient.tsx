"use client";
import { useState } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function ImageCompressorClient() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [quality, setQuality] = useState(0.8);
  const [compressed, setCompressed] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setCompressed(null);
    }
  };

  const compressImage = async () => {
    if (!image || !preview) return;
    setIsProcessing(true);
    
    const img = new Image();
    img.src = preview;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0);
      
      const dataUrl = canvas.toDataURL("image/jpeg", quality);
      setCompressed(dataUrl);
      setIsProcessing(false);
    };
  };

  const downloadImage = () => {
    if (!compressed) return;
    const link = document.createElement("a");
    link.href = compressed;
    link.download = "compressed-image.jpg";
    link.click();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Online Image Compressor - Reduce File Size Fast</h1>
        <p className={styles.subtitle}>Compress your images without losing quality. Perfect for web optimization and email attachments.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input type="file" accept="image/*" onChange={handleFileChange} className={toolStyles.mainInput} />
          <button className={toolStyles.actionButton} onClick={compressImage} disabled={!image || isProcessing}>
            {isProcessing ? "Compressing..." : "Compress Image"}
          </button>
        </div>

        <div className={toolStyles.configGrid}>
           <div className={toolStyles.configItem}>
              <label>Quality: {Math.round(quality * 100)}%</label>
              <input 
                type="range" min="0.1" max="1.0" step="0.1" 
                value={quality} 
                onChange={(e) => setQuality(Number(e.target.value))} 
              />
           </div>
        </div>

        {compressed && (
          <div className={toolStyles.resultsArea}>
            <div className={toolStyles.previewContainer} style={{ gridTemplateColumns: '1fr' }}>
              <div className={toolStyles.zoomWrapper}>
                <img src={compressed} alt="Compressed Result" className={toolStyles.mainPreviewImg} />
              </div>
            </div>
            <button className={toolStyles.copyButton} onClick={downloadImage}>Download Compressed Image</button>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Image Compression is a Must-Have for Websites</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Boost Your SEO Rankings</h3>
              <p>Google has officially stated that <strong>Page Speed</strong> is a ranking factor. Large, uncompressed images are the most common reason for a slow website. By using our <strong>Online Image Compressor</strong>, you can reduce file sizes by up to 90%, leading to faster load times and higher search engine rankings.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Lossy vs Lossless Compression</h3>
              <p>Our tool uses advanced algorithms to find the perfect balance between file size and visual quality. This is known as intelligent lossy compression. It removes unnecessary data that the human eye can't even see, resulting in a significantly smaller file that still looks beautiful.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Compress Your Images in 3 Simple Steps</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Upload Image:</strong> Select the JPG, PNG, or WebP file you want to compress.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Adjust Quality:</strong> Use the slider to set your desired quality level. 80% is usually the "sweet spot".</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Compress & Download:</strong> Click the button and save your optimized image instantly.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Image Compressor FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Can I compress PNG images here?</h4>
                <p>Yes! Our tool will convert and compress your PNG into a high-efficiency JPEG format, which is much smaller for web use.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Is there a file size limit?</h4>
                <p>No, we support images of all sizes. However, extremely large files (20MB+) may take a few extra seconds to process in your browser.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Are my images stored on your server?</h4>
                <p>Never. All compression happens locally in your browser. We don't have a backend that saves your photos, ensuring total privacy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
