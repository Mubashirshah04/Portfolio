"use client";
import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function SplitPdfClient() {
  const [file, setFile] = useState<File | null>(null);
  const [range, setRange] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const splitPdf = async () => {
    if (!file || !range) return;
    setIsProcessing(true);

    try {
      const fileBytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(fileBytes);
      const splitPdf = await PDFDocument.create();
      
      // Parse range: e.g., "1-3, 5, 7"
      const pagesToExtract: number[] = [];
      const parts = range.split(",").map(p => p.trim());
      
      const totalPages = pdf.getPageCount();

      parts.forEach(part => {
        if (part.includes("-")) {
          const [start, end] = part.split("-").map(n => parseInt(n));
          for (let i = start; i <= end; i++) {
            if (i >= 1 && i <= totalPages) pagesToExtract.push(i - 1);
          }
        } else {
          const p = parseInt(part);
          if (p >= 1 && p <= totalPages) pagesToExtract.push(p - 1);
        }
      });

      if (pagesToExtract.length === 0) {
        alert("Invalid page range.");
        setIsProcessing(false);
        return;
      }

      const copiedPages = await splitPdf.copyPages(pdf, pagesToExtract);
      copiedPages.forEach((page) => splitPdf.addPage(page));

      const pdfBytes = await splitPdf.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `split-${file.name}`;
      link.click();
    } catch (err) {
      console.error("Error splitting PDF:", err);
      alert("An error occurred while splitting the PDF.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Split PDF - Extract Specific Pages</h1>
        <p className={styles.subtitle}>Extract individual pages or ranges from your PDF instantly and securely.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea} style={{ flexDirection: 'column', gap: '1.5rem' }}>
          <input 
            type="file" 
            accept=".pdf" 
            onChange={handleFileChange} 
            className={toolStyles.mainInput} 
          />
          
          <div className={toolStyles.configGrid} style={{ width: '100%', gridTemplateColumns: '1fr' }}>
            <div className={toolStyles.configItem}>
              <label>Page Range (e.g., 1-3, 5, 7)</label>
              <input 
                type="text" 
                placeholder="Enter page numbers..." 
                value={range}
                onChange={(e) => setRange(e.target.value)}
              />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                Total Pages: {file ? "..." : "0"} (Upload a file to see)
              </p>
            </div>
          </div>

          <button 
            className={toolStyles.actionButton} 
            onClick={splitPdf} 
            disabled={!file || !range || isProcessing}
            style={{ width: '100%' }}
          >
            {isProcessing ? "Processing..." : "Extract Pages & Download"}
          </button>
        </div>
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Precision PDF Splitting Online</h2>
            <p>Extract single pages or entire ranges from your PDF document with our secure, browser-based PDF splitter.</p>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>🎯 Selective Extraction</h3>
              <p>Easily pick the exact pages you need. Whether it's just page 5 or a range from 10 to 20, our tool handles it precisely.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>🛡️ Secure Processing</h3>
              <p>Your documents are never uploaded. All splitting happens locally in your browser's memory, keeping your confidential data safe.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>⚡ Blazing Fast</h3>
              <p>Don't wait for server uploads or downloads. Extract pages from even large PDFs in a fraction of a second.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>💎 High Resolution</h3>
              <p>We preserve the original quality of every page. Images, fonts, and layouts remain identical to the source file.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Split PDF Pages?</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div>
                  <strong>Upload PDF:</strong> Select the PDF file you want to split from your computer or mobile device.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div>
                  <strong>Define Range:</strong> Enter the page numbers or ranges (e.g., 1, 3, 5-10) in the input field above.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div>
                  <strong>Extract:</strong> Click the "Extract Pages & Download" button to start the instant process.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div>
                  <strong>Save File:</strong> Your new PDF containing only the selected pages will be saved automatically.
                </div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqItem}>
                <h3>Can I split non-consecutive pages?</h3>
                <p>Yes! You can enter specific pages separated by commas, like "1, 4, 7, 12", and we will combine them into a new PDF.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Is there a file size limit?</h3>
                <p>Since the processing happens on your device, the only limit is your browser's memory. Most standard PDFs work perfectly.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Is it safe to split confidential documents?</h3>
                <p>Absolutely. Because we don't upload your file to any server, your sensitive information never leaves your own computer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
