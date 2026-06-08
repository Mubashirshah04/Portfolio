"use client";
import { useState } from "react";
import JSZip from "jszip";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function BulkConverterClient() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [format, setFormat] = useState("webp");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  const processBulk = async () => {
    if (!files) return;
    setIsProcessing(true);
    setProgress(0);
    const zip = new JSZip();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const img = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0);

      const blob = await new Promise<Blob | null>((resolve) => 
        canvas.toBlob((b) => resolve(b), `image/${format}`, 0.9)
      );

      if (blob) {
        zip.file(file.name.replace(/\.[^/.]+$/, "") + `.${format}`, blob);
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }

    const content = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(content);
    link.download = `converted_images.zip`;
    link.click();
    setIsProcessing(false);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Bulk Image Converter - Process Hundreds of Photos</h1>
        <p className={styles.subtitle}>Convert multiple images to WebP, PNG, or JPG formats simultaneously and download them in a single ZIP file.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input type="file" multiple accept="image/*" onChange={handleFileChange} className={toolStyles.mainInput} />
        </div>

        <div className={toolStyles.configGrid} style={{ marginTop: '1rem' }}>
           <div className={toolStyles.configItem}>
              <label>Target Format</label>
              <select value={format} onChange={(e) => setFormat(e.target.value)} className={toolStyles.mainInput} style={{ background: 'var(--bg-color)' }}>
                <option value="webp">WebP (Recommended)</option>
                <option value="png">PNG</option>
                <option value="jpeg">JPG</option>
              </select>
           </div>
        </div>

        {files && files.length > 0 && (
          <div className={toolStyles.resultsArea} style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Selected Images ({files.length})</h3>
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
              {Array.from(files).map((img, idx) => (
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

        <button 
          className={toolStyles.actionButton} 
          onClick={processBulk} 
          disabled={!files || isProcessing}
          style={{ width: '100%', marginTop: '1.5rem' }}
        >
          {isProcessing ? `Processing ${progress}%` : "Convert & Download ZIP"}
        </button>
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Scale Your Workflow with Bulk Image Processing</h2>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>Save Hours of Manual Work</h3>
              <p>Manually converting dozens of images one by one is a tedious and time-consuming task. Our <strong>Advanced Bulk Image Converter</strong> allows you to upload hundreds of files at once. Whether you're moving your library to WebP or preparing assets for a client, our tool handles the heavy lifting in seconds.</p>
            </article>

            <article className={toolStyles.infoCard}>
              <h3>Browser-Based Speed</h3>
              <p>Unlike other bulk tools that require you to wait for uploads to a server, our tool works entirely within your browser. By utilizing the power of your own computer, we can process images much faster while ensuring that your data remains private and secure.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Use the Batch Converter</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div><strong>Upload Multiple Files:</strong> Select all the images you want to convert from your folder.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div><strong>Select Format:</strong> Choose between WebP (best for web), PNG (best for transparency), or JPG.</div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div><strong>Process & Download:</strong> Click the button, and once finished, a ZIP file containing all your converted images will download automatically.</div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Bulk Processing FAQ</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqBox}>
                <h4>1. Is there a limit on the number of files?</h4>
                <p>There is no strict limit, but processing hundreds of very large files may consume significant RAM on your computer. We recommend batches of 50-100 for the best experience.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>2. Will my file names be preserved?</h4>
                <p>Yes! Our tool keeps your original filenames and only changes the extension to match your chosen output format.</p>
              </div>
              <div className={toolStyles.faqBox}>
                <h4>3. What happens to the metadata?</h4>
                <p>Our converter focuses on image data to minimize file size. EXIF data (like GPS or camera settings) is generally stripped to ensure the resulting files are as small as possible for the web.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
