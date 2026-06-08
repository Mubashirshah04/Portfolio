"use client";
import { useState, useRef } from "react";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function PngToJpgClient() {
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
    if (!image) return;
    setIsConverting(true);
    
    const img = new Image();
    img.src = preview!;
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = image.name.replace(/\.[^/.]+$/, "") + ".jpg";
        link.click();
      }
      setIsConverting(false);
    };
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>PNG to JPG Converter - High Quality & Fast</h1>
        <p className={styles.subtitle}>Convert transparent PNG images to optimized JPG format instantly while maintaining original quality.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input type="file" accept="image/png" onChange={handleFileChange} className={toolStyles.mainInput} />
          <button className={toolStyles.actionButton} onClick={convertImage} disabled={!image || isConverting}>
            {isConverting ? "Converting..." : "Convert to JPG"}
          </button>
        </div>

        {preview && (
          <div className={toolStyles.mainPreviewSection}>
             <div className={toolStyles.previewContainer} style={{ gridTemplateColumns: '1fr' }}>
                <div className={toolStyles.zoomWrapper}>
                  <img src={preview} alt="PNG Preview" className={toolStyles.mainPreviewImg} />
                </div>
             </div>
          </div>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Why Convert PNG to JPG?</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>File Size vs Transparency</h3>
              <p>PNG (Portable Network Graphics) is excellent for maintaining transparency but often results in very large file sizes. If your image doesn't require a transparent background, converting it to JPG can reduce the file size by up to <strong>80%</strong> without noticeable quality loss.</p>
              <p>This is crucial for web developers and bloggers who want to improve their site's loading speed.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Our Intelligent White-Background Filling</h3>
              <p>When you convert a transparent PNG to JPG, the transparency must be replaced by a color because the JPG format does not support alpha channels. Our tool automatically fills transparent areas with a clean white background, ensuring your subject looks professional and natural.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>Step-by-Step: How to Convert Your Images</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Select Image:</strong> Choose a PNG file from your computer or mobile device.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Preview:</strong> Verify the image in our preview window to ensure it's the correct file.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Click Convert:</strong> Our browser-based engine will process the file instantly.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div><strong>Download:</strong> The high-quality JPG version will be saved to your downloads folder automatically.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>PNG to JPG Converter FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Will I lose quality during conversion?</h4>
                <p>We use a high quality factor (0.95) for the JPG output, which means you get professional-grade results with virtually zero visible artifacts.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. What happens to transparency?</h4>
                <p>As JPG doesn't support transparency, any transparent pixels will be replaced with a solid white background.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. Is it safe to upload my photos?</h4>
                <p>Yes, because you aren't actually uploading them! All processing happens locally in your browser. Your images never touch our servers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
