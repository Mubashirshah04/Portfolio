"use client";
import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import styles from "../page.module.css";
import toolStyles from "../youtube-thumbnail-downloader/thumbnail.module.css";

import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy,
  rectSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface ImageData {
  id: string;
  file: File;
  preview: string;
}

export default function ImageToPdfClient() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        preview: URL.createObjectURL(file)
      }));
      setImages(prev => [...prev, ...newFiles]);
    }
  };

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setImages((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const convertToPdf = async () => {
    if (images.length === 0) return;
    setIsProcessing(true);

    try {
      const pdfDoc = await PDFDocument.create();
      
      // Strictly sequential loop to maintain order
      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const file = item.file;
        
        // Normalize image via Canvas
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = e.target?.result as string;
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0);
        
        const jpegUrl = canvas.toDataURL("image/jpeg", 0.95);
        const response = await fetch(jpegUrl);
        const jpegBytes = await response.arrayBuffer();
        
        const pdfImage = await pdfDoc.embedJpg(jpegBytes);
        const page = pdfDoc.addPage([pdfImage.width, pdfImage.height]);
        page.drawImage(pdfImage, {
          x: 0,
          y: 0,
          width: pdfImage.width,
          height: pdfImage.height,
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `ordered-document-${Date.now()}.pdf`;
      link.click();
    } catch (err) {
      console.error("Error creating PDF:", err);
      alert("An error occurred. Please ensure your images are valid and try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Image to PDF Converter</h1>
        <p className={styles.subtitle}>Convert your photos into a professional PDF. Drag and drop to reorder pages.</p>
      </header>

      <div className={toolStyles.toolBox}>
        <div className={toolStyles.inputArea} style={{ flexDirection: 'column', gap: '1.5rem' }}>
          <input 
            type="file" 
            accept="image/*" 
            multiple 
            onChange={handleFileChange} 
            className={toolStyles.mainInput} 
          />
          <button 
            className={toolStyles.actionButton} 
            onClick={convertToPdf} 
            disabled={images.length === 0 || isProcessing}
            style={{ width: '100%' }}
          >
            {isProcessing ? "Generating PDF..." : "Convert to PDF"}
          </button>
        </div>

        {images.length > 0 && (
          <div className={toolStyles.resultsArea} style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Selected Images ({images.length}) - Drag to Reorder</h3>
            <DndContext 
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext 
                items={images.map(i => i.id)}
                strategy={rectSortingStrategy}
              >
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', 
                  gap: '20px' 
                }}>
                  {images.map((img) => (
                    <SortableImage key={img.id} img={img} onRemove={removeImage} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}
      </div>

      <section className={toolStyles.advancedSeoSection}>
        <div className={toolStyles.seoContainer}>
          <div className={toolStyles.seoMainTitle}>
            <h2>Convert Photos to PDF in Seconds</h2>
            <p>Combine your JPG, PNG, and WebP images into a single professional PDF document. Fast, free, and completely secure.</p>
            <div className={toolStyles.divider}></div>
          </div>

          <div className={toolStyles.infoGrid}>
            <article className={toolStyles.infoCard}>
              <h3>🔄 Custom Page Order</h3>
              <p>Take full control of your document's flow. Simply drag and drop your uploaded images to arrange them in any order you like.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>🛡️ 100% Privacy</h3>
              <p>We care about your security. Your photos are never uploaded to any server. Everything happens locally in your browser.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>📱 Scanned Documents</h3>
              <p>Perfect for turning phone photos of documents, receipts, or project sketches into a single, easy-to-share PDF file.</p>
            </article>
            <article className={toolStyles.infoCard}>
              <h3>🎨 High Compatibility</h3>
              <p>Our tool automatically handles different image sizes and formats, ensuring a consistent look throughout your final PDF.</p>
            </article>
          </div>

          <div className={toolStyles.howToDetailed}>
            <h2>How to Convert Images to PDF?</h2>
            <div className={toolStyles.stepList}>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>01</span>
                <div>
                  <strong>Select Images:</strong> Click the upload area to select one or more images from your gallery or computer.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>02</span>
                <div>
                  <strong>Arrange Order:</strong> Drag and drop the image thumbnails to set the exact order you want them to appear in the PDF.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>03</span>
                <div>
                  <strong>Click Convert:</strong> Click the "Convert to PDF" button to generate your document instantly.
                </div>
              </div>
              <div className={toolStyles.stepItem}>
                <span className={toolStyles.stepNumber}>04</span>
                <div>
                  <strong>Save PDF:</strong> Your combined document will be ready and downloaded to your device automatically.
                </div>
              </div>
            </div>
          </div>

          <div className={toolStyles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            <div className={toolStyles.faqGrid}>
              <div className={toolStyles.faqItem}>
                <h3>Can I mix different image formats?</h3>
                <p>Yes, you can upload a mix of JPG, PNG, and WebP images together. Our tool will normalize them and include them in the same PDF.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Is there a limit on how many images I can add?</h3>
                <p>There is no specific limit on the number of images. You can create large documents, though your browser's memory will be the main factor.</p>
              </div>
              <div className={toolStyles.faqItem}>
                <h3>Will my images lose quality?</h3>
                <p>We preserve the original quality of your images during the conversion process to ensure a professional-looking document.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SortableImage({ img, onRemove }: { img: ImageData, onRemove: (id: string) => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: img.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 100 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={toolStyles.sortableItem}
    >
      <div 
        {...attributes} 
        {...listeners} 
        style={{ cursor: 'grab', position: 'relative', width: '100%', aspectRatio: '1/1' }}
      >
        <img 
          src={img.preview} 
          alt="Preview" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--border-color)' }} 
        />
        <div style={{ 
          position: 'absolute', 
          bottom: '5px', 
          left: '5px', 
          background: 'rgba(0,0,0,0.5)', 
          color: 'white', 
          fontSize: '10px', 
          padding: '2px 6px', 
          borderRadius: '4px' 
        }}>
          DRAG
        </div>
      </div>
      <button 
        onClick={() => onRemove(img.id)}
        style={{ 
          position: 'absolute', 
          top: '-8px', 
          right: '-8px', 
          background: 'var(--primary-color)', 
          border: 'none', 
          color: 'white', 
          borderRadius: '50%', 
          width: '24px', 
          height: '24px', 
          cursor: 'pointer',
          zIndex: 10
        }}
      >
        &times;
      </button>
    </div>
  );
}
