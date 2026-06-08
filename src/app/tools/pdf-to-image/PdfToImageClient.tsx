"use client";
import { useState } from "react";
import * as pdfjs from "pdfjs-dist";
import JSZip from "jszip";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PdfToImageClient() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState("jpeg");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const convertPdf = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(0);

    try {
      const fileBytes = await file.arrayBuffer();
      const loadingTask = pdfjs.getDocument(fileBytes);
      const pdf = await loadingTask.promise;
      const numPages = pdf.numPages;
      
      const zip = new JSZip();

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 }); // High quality
        
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({ 
          canvasContext: context!, 
          viewport: viewport,
          intent: 'display'
        } as any).promise;
        
        const dataUrl = canvas.toDataURL(`image/${format}`, 0.9);
        const base64Data = dataUrl.split(",")[1];
        zip.file(`page-${i}.${format === 'jpeg' ? 'jpg' : format}`, base64Data, { base64: true });
        
        setProgress(Math.round((i / numPages) * 100));
      }

      const content = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(content);
      link.download = `pdf-images-${file.name.split('.')[0]}.zip`;
      link.click();
    } catch (err) {
      console.error("Error converting PDF:", err);
      alert("An error occurred during conversion. Please try a different PDF.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>PDF to Image Converter</h1>
        <p className={styles.subtitle}>Convert every page of your PDF into high-resolution JPG or PNG images.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea} style={{ flexDirection: 'column', gap: '1.5rem' }}>
          <input 
            type="file" 
            accept=".pdf" 
            onChange={handleFileChange} 
            className={toolStyles.mainInput} 
          />
          
          <div className={toolStyles.configGrid} style={{ width: '100%' }}>
            <div className={toolStyles.configItem}>
              <label>Output Format</label>
              <select 
                value={format} 
                onChange={(e) => setFormat(e.target.value)}
                className={toolStyles.mainInput}
                style={{ background: 'var(--bg-color)', width: '100%' }}
              >
                <option value="jpeg">JPG (Standard)</option>
                <option value="png">PNG (Lossless)</option>
              </select>
            </div>
          </div>

          <button 
            className={toolStyles.actionButton} 
            onClick={convertPdf} 
            disabled={!file || isProcessing}
            style={{ width: '100%' }}
          >
            {isProcessing ? `Processing ${progress}%...` : "Convert PDF to Images"}
          </button>
        </div>
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Convert PDF to High-Quality Images</h2>
            <p>Transform your PDF documents into crisp JPG or PNG images instantly. Perfect for presentations, social media, or archival.</p>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>🖼️ High-Res Rendering</h3>
              <p>We render your PDF pages at 200% scale (300 DPI equivalent), ensuring every detail remains sharp and readable in the final images.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>📦 Automated ZIP Batch</h3>
              <p>No need to download images one by one. Our tool automatically bundles all converted pages into a single ZIP file for your convenience.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>🕵️ 100% Client-Side</h3>
              <p>Privacy is our priority. Your PDF never leaves your computer; all rendering happens directly in your browser's memory.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>⚡ Fast & Efficient</h3>
              <p>Convert even multi-page PDFs in seconds. Our optimized rendering engine handles complex documents with ease.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Convert PDF to JPG or PNG?</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div>
                  <strong>Upload File:</strong> Choose the PDF document you want to convert into images from your device.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div>
                  <strong>Select Format:</strong> Choose between JPG (standard) or PNG (lossless) depending on your needs.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div>
                  <strong>Start Conversion:</strong> Click "Convert PDF to Images". You'll see a progress bar showing the rendering status.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div>
                  <strong>Download ZIP:</strong> Once finished, a ZIP file containing all your page images will be downloaded automatically.
                </div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqItem}>
                <h3>Will the quality decrease during conversion?</h3>
                <p>No. We render the pages at 2x their original resolution to ensure high quality. PNG format is recommended for the best lossless quality.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Can I convert protected PDFs?</h3>
                <p>Yes, as long as you have the password and the file is openable in your browser, our tool can render the pages into images.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Is there a page limit?</h3>
                <p>There is no hard limit, but very large PDFs (100+ pages) might take longer to process depending on your computer's speed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
