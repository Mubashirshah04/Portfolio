"use client";
import { useState, useRef } from "react";
import styles from "../page.module.css";
import toolStyles from "./thumbnail.module.css";

export default function ThumbnailClient() {
  const [url, setUrl] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const extractId = (input: string) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = input.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  const handleProcess = () => {
    const id = extractId(url);
    if (id) {
      setVideoId(id);
      setError("");
    } else {
      setError("Please enter a valid YouTube URL");
      setVideoId(null);
    }
  };

  const downloadProcessed = async (imgUrl: string, format: "webp" | "png" | "jpeg") => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imgUrl;
    
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      
      const dataUrl = canvas.toDataURL(`image/${format}`, 1.0);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `yt-thumbnail-${videoId}.${format}`;
      link.click();
    };
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>YouTube Thumbnail Downloader - Download 4K & HD</h1>
        <p className={styles.subtitle}>The fastest and most advanced tool to extract YouTube thumbnails in WebP, PNG, and JPG formats.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="text" 
            placeholder="Paste YouTube Video Link here..." 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className={toolStyles.mainInput}
          />
          <button className={toolStyles.actionButton} onClick={handleProcess}>Get High Quality Thumbnails</button>
        </div>
        {error && <p className={toolStyles.errorText}>{error}</p>}

        {videoId && (
          <div className={toolStyles.mainPreviewSection}>
             <div className={toolStyles.previewContainer}>
                <div className={toolStyles.zoomWrapper}>
                  <img 
                    src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} 
                    alt="YouTube Video Thumbnail Preview" 
                    className={toolStyles.mainPreviewImg}
                    onClick={() => setActivePreview(`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`)}
                  />
                  <div className={toolStyles.zoomHint}>Click for HD Preview / Hover to Zoom</div>
                </div>
                <div className={toolStyles.previewSidebar}>
                   <h3>Advanced Export Tools</h3>
                   <p>Select your preferred quality and format to download the thumbnail instantly.</p>
                   
                   <div className={toolStyles.exportActions}>
                     <div className={toolStyles.configItem}>
                        <label>Thumbnail Quality</label>
                        <select 
                          className={toolStyles.miniSelect} 
                          id="res-select"
                          style={{ padding: '0.8rem', fontSize: '1rem' }}
                        >
                          <option value="maxresdefault">Max Resolution (1280x720)</option>
                          <option value="sddefault">Standard Quality (640x480)</option>
                          <option value="hqdefault">High Quality (480x360)</option>
                          <option value="mqdefault">Medium Quality (320x180)</option>
                        </select>
                     </div>

                     <div className={toolStyles.configItem}>
                        <label>Image Format</label>
                        <select 
                          className={toolStyles.miniSelect} 
                          id="fmt-select"
                          style={{ padding: '0.8rem', fontSize: '1rem' }}
                        >
                          <option value="jpeg">JPG (Standard)</option>
                          <option value="webp">WebP (Optimized)</option>
                          <option value="png">PNG (Lossless)</option>
                        </select>
                     </div>

                     <button 
                       className={toolStyles.actionButton} 
                       style={{ marginTop: '1rem' }}
                       onClick={() => {
                         const res = (document.getElementById('res-select') as HTMLSelectElement).value;
                         const fmt = (document.getElementById('fmt-select') as HTMLSelectElement).value as any;
                         downloadProcessed(`https://img.youtube.com/vi/${videoId}/${res}.jpg`, fmt);
                       }}
                     >
                       Download Thumbnail
                     </button>
                   </div>
                   <canvas ref={canvasRef} style={{ display: "none" }} />
                </div>
             </div>
          </div>
        )}
      </div>

      {activePreview && (
        <div className={toolStyles.modal} onClick={() => setActivePreview(null)}>
          <div className={toolStyles.modalContent}>
            <img src={activePreview} alt="Full Resolution Preview" />
            <button className={toolStyles.closeModal}>&times;</button>
          </div>
        </div>
      )}

      {/* MASSIVELY EXPANDED SEO CONTENT SECTION */}
      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>The Ultimate Guide to YouTube Thumbnail Downloading & Optimization</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Why High-Quality Thumbnails are Critical for YouTube Success</h3>
              <p>In the world of digital content, your thumbnail is the "First Impression" of your brand. Statistics show that videos with custom, high-definition thumbnails receive over <strong>30% more clicks</strong> compared to those that use auto-generated ones. A high-quality thumbnail (1280x720) ensures that your video looks professional on all devices—from 4K televisions to small smartphone screens.</p>
              <p>Our tool helps you bridge the gap by providing the exact assets you need to analyze competitors, create response videos, or archive your own channel's history with 100% fidelity.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Understanding YouTube Thumbnail Resolutions: 4K, HD & SD</h3>
              <p>YouTube generates multiple versions of a thumbnail when a video is uploaded. Understanding these is key for any digital marketer:</p>
              <ul>
                <li><strong>MaxResDefault (1280x720):</strong> This is the gold standard. It is the highest quality and is required for a video to be considered "HD Optimized".</li>
                <li><strong>SDDefault (640x480):</strong> A medium resolution version often used as a fallback for older devices.</li>
                <li><strong>HQDefault (480x360):</strong> The standard resolution used in search result sidebars.</li>
                <li><strong>MQDefault (320x180):</strong> A low-resolution thumbnail for fast loading on mobile networks.</li>
              </ul>
              <p>Our downloader automatically prioritizes the <strong>MaxResDefault</strong> so you never settle for less than the best.</p>
            </article>
          </div>

          <div className={toolStyles.featureDetailedSection}>
            <h2>Why Our Tool is Different from Basic Downloaders?</h2>
            <div className={toolStyles.featureGrid}>
              <div className={toolStyles.featureItem}>
                <h4>🚀 Instant WebP Conversion</h4>
                <p>WebP is the future of the web. It offers the same quality as JPEG but at 30% smaller file sizes. Our tool converts thumbnails to WebP in real-time, helping you boost your website speed and improve Google PageSpeed insights scores.</p>
              </div>
              <div className={toolStyles.featureItem}>
                <h4>🔒 100% Privacy & Security</h4>
                <p>Unlike other websites that process your images on their servers, our "Advanced Export" happens entirely on <strong>your browser</strong> using the Canvas API. Your data never leaves your computer, making it the safest choice for creators.</p>
              </div>
              <div className={toolStyles.featureItem}>
                <h4>📱 Cross-Platform Compatibility</h4>
                <p>Whether you are on a high-end Windows PC, a MacBook, or an Android/iOS device, our tool adapts to your screen size, providing a seamless experience without intrusive ads or pop-ups.</p>
              </div>
            </div>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>Step-by-Step: How to Use the Advanced YouTube Thumbnail Extractor</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div>
                  <strong>Locate Your Video:</strong> Open the YouTube video you are interested in. This can be a standard video, a live stream archive, or even a YouTube Short.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div>
                  <strong>Copy the Link:</strong> Click on the "Share" button and copy the URL. It can be in the format of <code>youtube.com/watch?v=...</code> or <code>youtu.be/...</code>.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div>
                  <strong>Paste & Fetch:</strong> Return to Shah Insights Tools Hub, paste the link in our downloader, and click "Fetch Data".
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div>
                  <strong>Preview & Zoom:</strong> Use our hover-zoom feature to inspect the details. If you're happy, click the thumbnail for a fullscreen 4K view.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>05</span>
                <div>
                  <strong>Download in Your Format:</strong> Choose between JPG (Standard), PNG (High Fidelity), or WebP (SEO Optimized) and save it instantly.
                </div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Master FAQ: Everything You Need to Know</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>Is it illegal to download YouTube thumbnails?</h4>
                <p>Downloading for personal use, education, or "Fair Use" (like commentary/news) is typically allowed. However, using someone else's thumbnail for your own video without modification might lead to a copyright strike. Always use these assets responsibly.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>Can I download thumbnails from private videos?</h4>
                <p>No, for security and privacy reasons, our tool only works with public or unlisted videos. Private videos are protected by YouTube's authentication and cannot be accessed by external tools.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>Why do some thumbnails look blurry?</h4>
                <p>This happens if the original video was uploaded in a low resolution (e.g., 360p or 480p). YouTube only generates a high-resolution "MaxRes" thumbnail if the source video is at least 720p (HD).</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>Do I need to install any software or extensions?</h4>
                <p>Absolutely not! Our YouTube Thumbnail Downloader is 100% web-based. It works directly in your Chrome, Firefox, Safari, or Edge browser without requiring any plugins.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>How often can I use this tool?</h4>
                <p>There are zero limits. You can download 1 or 1,000 thumbnails per day. We believe in providing free tools to help the creator community grow.</p>
              </div>
            </div>
          </div>

          <div className={toolStyles.finalWords}>
            <p>At <strong>Shah Insights Tools Hub</strong>, we are committed to building professional-grade tools for modern creators. Our YouTube SEO Suite, including this Thumbnail Downloader, is just the beginning. Stay tuned for more updates as we continue to innovate in the digital space.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

