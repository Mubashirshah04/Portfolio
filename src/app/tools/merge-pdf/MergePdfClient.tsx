"use client";
import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

export default function MergePdfClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const mergePdfs = async () => {
    if (files.length < 2) return;
    setIsProcessing(true);

    try {
      const mergedPdf = await PDFDocument.create();
      
      for (const file of files) {
        const fileBytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(fileBytes);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const pdfBytes = await mergedPdf.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "merged-document.pdf";
      link.click();
    } catch (err) {
      console.error("Error merging PDFs:", err);
      alert("An error occurred while merging PDFs. Please ensure all files are valid.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Merge PDF Online - Fast & Private</h1>
        <p className={styles.subtitle}>Combine multiple PDF files into a single high-quality document in seconds.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea}>
          <input 
            type="file" 
            accept=".pdf" 
            multiple 
            onChange={handleFileChange} 
            className={toolStyles.mainInput} 
          />
          <button 
            className={toolStyles.actionButton} 
            onClick={mergePdfs} 
            disabled={files.length < 2 || isProcessing}
          >
            {isProcessing ? "Merging..." : "Merge PDFs Now"}
          </button>
        </div>

        {files.length > 0 && (
          <div className={toolStyles.resultsArea} style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Selected Files ({files.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {files.map((file, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '0.8rem 1.2rem',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)'
                }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{file.name}</span>
                  <button 
                    onClick={() => removeFile(idx)}
                    style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            {files.length < 2 && (
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Please select at least 2 PDF files to merge.
              </p>
            )}
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Combine Multiple PDFs Securely</h2>
            <p>Our Online PDF Merger is the fastest and most secure way to join PDF documents without compromising your privacy.</p>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>🚀 Instant Processing</h3>
              <p>No waiting in queues or waiting for uploads. Since the merging happens in your browser, even large PDF files are combined in seconds.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>🔒 Privacy Guaranteed</h3>
              <p>Your documents never touch our servers. All processing is done locally on your device, ensuring your sensitive data remains 100% private.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>✨ Zero Quality Loss</h3>
              <p>Our advanced merging engine preserves all original text, images, links, and formatting. Your final document will look exactly like the originals.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>📱 Mobile Friendly</h3>
              <p>Merge PDFs on the go. Our tool is fully optimized for smartphones and tablets, working directly in any mobile browser.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Merge PDF Files Online?</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div>
                  <strong>Select Documents:</strong> Click on the upload area and select all the PDF files you wish to combine. You can select multiple files at once.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div>
                  <strong>Verify Order:</strong> Review the list of selected files. If you've added a wrong file, simply click 'Remove' next to it.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div>
                  <strong>Click Merge:</strong> Once ready, click the "Merge PDFs Now" button. The tool will process the files instantly in your browser memory.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div>
                  <strong>Download Result:</strong> Your newly merged PDF document will be automatically downloaded to your device.
                </div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqItem}>
                <h3>Is there a limit on the number of PDFs I can merge?</h3>
                <p>No, you can merge as many PDF files as you want. However, merging very large numbers of high-resolution files may depend on your device's memory.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Do you keep a copy of my files?</h3>
                <p>Absolutely not. We prioritize your privacy. This tool is client-side, meaning all operations happen on your computer. We never see, store, or upload your documents.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Will the merged PDF have watermarks?</h3>
                <p>No, our tool is completely free and does not add any watermarks or branding to your combined documents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
