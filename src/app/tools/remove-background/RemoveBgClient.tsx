"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./removeBg.module.css";
import pageStyles from "../page.module.css";

export default function RemoveBgClient() {
  // Main states
  const [image, setImage] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [previewResultUrl, setPreviewResultUrl] = useState<string | null>(null);
  const [editedUrl, setEditedUrl] = useState<string | null>(null); // url representing manual edit result
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  // Progress states
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");

  // Tabs: 'removed' | 'original'
  const [activeTab, setActiveTab] = useState<"removed" | "original">("removed");

  // Draggable slider position (0 to 100)
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [isSliding, setIsSliding] = useState(false);

  // Editor Modal open/close state
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  
  // Editor parameters
  const [editorTool, setEditorTool] = useState<"erase" | "restore" | "pan">("erase");
  const [brushSize, setBrushSize] = useState(25);
  const [editorZoom, setEditorZoom] = useState(100);
  const [editorPan, setEditorPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Editor Background states: 'transparent' | 'color' | 'gradient' | 'image'
  const [bgType, setBgType] = useState<"transparent" | "color" | "gradient" | "image">("transparent");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [bgGradient, setBgGradient] = useState("linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)");
  const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);

  // Editor Canvas Refs
  const editorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const editorOriginalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const editorMaskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Image element caches for editor
  const originalImageCache = useRef<HTMLImageElement | null>(null);
  const processedImageCache = useRef<HTMLImageElement | null>(null);

  // Drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastDrawPos, setLastDrawPos] = useState({ x: 0, y: 0 });

  // Preset Colors & Gradients
  const colorPresets = ["#ffffff", "#000000", "#f3f4f6", "#00ff00", "#3b82f6", "#ef4444", "#eab308", "#8b5cf6"];
  const gradientPresets = [
    { name: "Sunset", value: "linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)" },
    { name: "Ocean", value: "linear-gradient(135deg, #2b5876 0%, #4e4376 100%)" },
    { name: "Emerald", value: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" },
    { name: "Neon", value: "linear-gradient(135deg, #f857a6 0%, #ff5858 100%)" },
    { name: "Midnight", value: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)" },
    { name: "Purple", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }
  ];

  // Refs to hold current URLs for cleanup on unmount
  const originalUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const previewResultUrlRef = useRef<string | null>(null);
  const editedUrlRef = useRef<string | null>(null);

  useEffect(() => { originalUrlRef.current = originalUrl; }, [originalUrl]);
  useEffect(() => { resultUrlRef.current = resultUrl; }, [resultUrl]);
  useEffect(() => { previewResultUrlRef.current = previewResultUrl; }, [previewResultUrl]);
  useEffect(() => { editedUrlRef.current = editedUrl; }, [editedUrl]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
      if (previewResultUrlRef.current) URL.revokeObjectURL(previewResultUrlRef.current);
      if (editedUrlRef.current) URL.revokeObjectURL(editedUrlRef.current);
    };
  }, []);

  // Main background removal logic using @imgly/background-removal
  const processImage = async (file: File) => {
    setIsProcessing(true);
    setProgress(0);
    setProgressLabel("Initializing AI background remover...");
    setActiveTab("removed");

    // Revoke previous URLs
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    if (previewResultUrl) URL.revokeObjectURL(previewResultUrl);
    if (editedUrl) URL.revokeObjectURL(editedUrl);
    setResultUrl(null);
    setPreviewResultUrl(null);
    setEditedUrl(null);

    const origUrl = URL.createObjectURL(file);
    setOriginalUrl(origUrl);

    try {
      // Dynamic import to avoid SSR issues
      const { removeBackground } = await import("@imgly/background-removal");
      
      const config = {
        model: "isnet_fp16" as const, // High-quality 16-bit model (faster download, identical cuts)
        progress: (key: string, current: number, total: number) => {
          const pct = Math.round((current / total) * 100);
          setProgress(pct);
          if (key.includes("fetch")) {
            setProgressLabel(`Uploading & analyzing image layers: ${pct}%`);
          } else if (key.includes("compile")) {
            setProgressLabel(`Running AI edge detection: ${pct}%`);
          } else {
            setProgressLabel(`Removing background: ${pct}%`);
          }
        }
      };

      const outBlob = await removeBackground(file, config);
      const resUrl = URL.createObjectURL(outBlob);
      setResultUrl(resUrl);

      // Generate the standard resolution preview URL (max 625px) for fast UI render
      setProgressLabel("Optimizing preview...");
      const prevUrl = await resizeImageToMax(resUrl, 625);
      setPreviewResultUrl(prevUrl);
    } catch (error) {
      console.error("Background removal error:", error);
      alert("Error removing background. Please ensure your browser supports WebAssembly.");
      setIsProcessing(false);
    } finally {
      setIsProcessing(false);
    }
  };

  // Drag and drop event handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setImage(file);
      processImage(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      processImage(file);
    }
  };

  // Process sample image click
  const handleSampleClick = async (unsplashUrl: string) => {
    setIsProcessing(true);
    setProgress(10);
    setProgressLabel("Loading sample image...");

    try {
      const res = await fetch(unsplashUrl);
      const blob = await res.blob();
      const file = new File([blob], "sample.jpg", { type: "image/jpeg" });
      setImage(file);
      await processImage(file);
    } catch (err) {
      console.error("Error loading sample image:", err);
      alert("Failed to load sample image. Please check your internet connection.");
      setIsProcessing(false);
    }
  };

  // Draggable slider compare handlers
  const startSliding = () => setIsSliding(true);
  const stopSliding = () => setIsSliding(false);
  const handleSlideMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isSliding || !sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    let clientX = 0;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const offset = clientX - rect.left;
    const pos = Math.max(0, Math.min(100, (offset / rect.width) * 100));
    setSliderPos(pos);
  };

  // Background Custom Image Upload
  const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          setBgImage(img);
          setBgType("image");
        };
      };
      reader.readAsDataURL(file);
    }
  };

  // -------------------------------------------------------------
  // MANUAL EDITOR MODAL LOGIC
  // -------------------------------------------------------------
  const openEditor = () => {
    setIsEditorOpen(true);
    setEditorZoom(100);
    setEditorPan({ x: 0, y: 0 });
    setBgType("transparent");

    // Initialize cache images (loading local blob URLs, so no crossOrigin required)
    const origImg = new Image();
    origImg.src = originalUrl || "";
    origImg.onload = () => {
      originalImageCache.current = origImg;

      const procImg = new Image();
      procImg.src = resultUrl || "";
      procImg.onload = () => {
        processedImageCache.current = procImg;
        initializeEditorCanvases(origImg, procImg);
      };
      procImg.onerror = (err) => {
        console.error("Error loading processed image cache for editor:", err);
      };
    };
    origImg.onerror = (err) => {
      console.error("Error loading original image cache for editor:", err);
    };
  };

  const initializeEditorCanvases = (origImg: HTMLImageElement, procImg: HTMLImageElement) => {
    const w = origImg.naturalWidth;
    const h = origImg.naturalHeight;

    // 1. Setup Original Hidden Canvas
    const origCanvas = editorOriginalCanvasRef.current;
    if (origCanvas) {
      origCanvas.width = w;
      origCanvas.height = h;
      origCanvas.getContext("2d")?.drawImage(origImg, 0, 0);
    }

    // 2. Setup Mask Canvas (Stores the transparency mask channel)
    const maskCanvas = editorMaskCanvasRef.current;
    if (maskCanvas) {
      maskCanvas.width = w;
      maskCanvas.height = h;
      const ctx = maskCanvas.getContext("2d");
      if (ctx) {
        ctx.globalCompositeOperation = "source-over"; // Reset composite mode to draw correctly
        ctx.clearRect(0, 0, w, h);
        // Draw the processed image to capture its alpha channel
        ctx.drawImage(procImg, 0, 0);
        // Convert the colored pixels to solid white mask while preserving original alpha
        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] > 0) {
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }
    }

    // 3. Setup visible editing Canvas
    const canvas = editorCanvasRef.current;
    if (canvas) {
      canvas.width = w;
      canvas.height = h;
    }

    renderEditorComposite();
  };

  const renderEditorComposite = () => {
    const canvas = editorCanvasRef.current;
    const origCanvas = editorOriginalCanvasRef.current;
    const maskCanvas = editorMaskCanvasRef.current;

    if (!canvas || !origCanvas || !maskCanvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Clear visible editor canvas
    ctx.clearRect(0, 0, w, h);

    // 1. Draw Selected Background
    if (bgType === "color") {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);
    } else if (bgType === "gradient") {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      const matches = bgGradient.match(/#[a-fA-F0-9]{6}/g);
      if (matches && matches.length >= 2) {
        grad.addColorStop(0, matches[0]);
        grad.addColorStop(1, matches[matches.length - 1]);
      } else {
        grad.addColorStop(0, "#ff7e5f");
        grad.addColorStop(1, "#feb47b");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (bgType === "image" && bgImage) {
      const scale = Math.max(w / bgImage.width, h / bgImage.height);
      const bgW = bgImage.width * scale;
      const bgH = bgImage.height * scale;
      ctx.drawImage(bgImage, (w - bgW) / 2, (h - bgH) / 2, bgW, bgH);
    }

    // 2. Composite original with edited mask
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = w;
    tempCanvas.height = h;
    const tempCtx = tempCanvas.getContext("2d");

    if (tempCtx) {
      tempCtx.drawImage(origCanvas, 0, 0);
      tempCtx.globalCompositeOperation = "destination-in";
      tempCtx.drawImage(maskCanvas, 0, 0);

      // Draw final subject on top of background
      ctx.drawImage(tempCanvas, 0, 0);
    }
  };

  // Re-run editor composition when background presets change
  useEffect(() => {
    if (isEditorOpen) renderEditorComposite();
  }, [bgType, bgColor, bgGradient, bgImage]);

  // Translate client coordinates to workspace coordinates
  const getEditorCanvasCoords = (clientX: number, clientY: number) => {
    const canvas = editorCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };

    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);
    return { x: Math.round(x), y: Math.round(y) };
  };

  // Editor Mouse Down
  const handleEditorMouseDown = (e: React.MouseEvent) => {
    if (editorTool === "pan") {
      setIsPanning(true);
      setPanStart({ x: e.clientX - editorPan.x, y: e.clientY - editorPan.y });
      return;
    }

    const coords = getEditorCanvasCoords(e.clientX, e.clientY);
    setIsDrawing(true);
    setLastDrawPos(coords);
    drawBrushStroke(coords, coords);
  };

  // Editor Mouse Move
  const handleEditorMouseMove = (e: React.MouseEvent) => {
    if (editorTool === "pan" && isPanning) {
      setEditorPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
      return;
    }

    if (!isDrawing || (editorTool !== "erase" && editorTool !== "restore")) return;

    const coords = getEditorCanvasCoords(e.clientX, e.clientY);
    drawBrushStroke(lastDrawPos, coords);
    setLastDrawPos(coords);
  };

  const handleEditorMouseUp = () => {
    setIsDrawing(false);
    setIsPanning(false);
  };

  const drawBrushStroke = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const maskCanvas = editorMaskCanvasRef.current;
    if (!maskCanvas) return;

    const ctx = maskCanvas.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);

    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (editorTool === "erase") {
      // Paint transparency
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "rgba(0,0,0,1)";
    } else {
      // Paint opacity (restoring)
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "#ffffff";
    }

    ctx.stroke();
    renderEditorComposite();
  };

  // Save manual edits
  const handleSaveChanges = () => {
    const canvas = editorCanvasRef.current;
    if (!canvas) return;

    // Convert the modified canvas into a blob URL to display as result
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        setEditedUrl(url);
        setIsEditorOpen(false);
      }
    }, "image/png");
  };

  // Reset editor state to raw AI output
  const handleEditorReset = () => {
    if (originalImageCache.current && processedImageCache.current) {
      initializeEditorCanvases(originalImageCache.current, processedImageCache.current);
    }
  };

  // Download export helper
  const handleDownload = (fullHd = false) => {
    // Standard download rescales if not edited, or rescales the edit on the fly.
    // HD download gets the original full-resolution (editedUrl or resultUrl).
    if (fullHd) {
      const downloadUrl = editedUrl || resultUrl;
      if (!downloadUrl) return;
      
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `shahinsights-removed-bg-hd-${Date.now()}.png`;
      link.click();
    } else {
      // Standard resolution (preview) download
      if (editedUrl) {
        // Resize the edited canvas on the fly
        resizeImageToMax(editedUrl, 625).then((resizedUrl) => {
          const link = document.createElement("a");
          link.href = resizedUrl;
          link.download = `shahinsights-removed-bg-${Date.now()}.png`;
          link.click();
          URL.revokeObjectURL(resizedUrl);
        });
      } else {
        const downloadUrl = previewResultUrl || resultUrl;
        if (!downloadUrl) return;
        
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = `shahinsights-removed-bg-${Date.now()}.png`;
        link.click();
      }
    }
  };

  return (
    <div className={styles.container}>
      {/* 1. LANDING HERO STATE */}
      {!image && (
        <div className={styles.heroSplit}>
          <div className={styles.heroText}>
            <h1>
              Remove Image <span>Background</span>
            </h1>
            <p>
              100% automatically, free and offline. Experience the ultimate privacy-focused AI background remover that runs entirely in your browser.
            </p>

            {/* Trial Samples Grid */}
            <div className={styles.sampleSection}>
              <div className={styles.sampleTitle}>No image? Try one of these:</div>
              <div className={styles.sampleGrid}>
                <div 
                  className={styles.sampleItem} 
                  onClick={() => handleSampleClick("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300")}
                  title="Try Portrait"
                >
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Sample Portrait" />
                </div>
                <div 
                  className={styles.sampleItem} 
                  onClick={() => handleSampleClick("https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300")}
                  title="Try Shoe"
                >
                  <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=100" alt="Sample Shoe" />
                </div>
                <div 
                  className={styles.sampleItem} 
                  onClick={() => handleSampleClick("https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300")}
                  title="Try Dog"
                >
                  <img src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=100" alt="Sample Dog" />
                </div>
              </div>
            </div>
          </div>

          {/* Upload card */}
          <div 
            className={`${styles.uploadCard} ${dragActive ? styles.dragActive : ""}`}
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
          >
            <span className={styles.uploadIcon}>☁️</span>
            <h3 className={styles.uploadTitle}>Upload Image</h3>
            <p className={styles.uploadSub}>or drag & drop files here</p>
            <input 
              type="file" 
              id="filePicker" 
              accept="image/*" 
              className={styles.fileInput} 
              onChange={handleFileChange}
            />
            <button className={styles.selectBtn} onClick={() => document.getElementById("filePicker")?.click()}>
              Choose Image
            </button>
            <span className={styles.dropText}>Supports PNG, JPG, WebP</span>
          </div>
        </div>
      )}

      {/* 2. LOADING STATE WITH SCANNING ANIMATION */}
      {image && isProcessing && (
        <div className={styles.loadingPanel}>
          <div className={styles.loaderAnimation}>
            {/* Show local uploaded image in the scanning background if available */}
            {originalUrl ? (
              <img src={originalUrl} alt="Scanning" />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "#111" }} />
            )}
            <div className={styles.scanLine} />
          </div>

          <div className={styles.progressContainer}>
            <div className={styles.progressLabel}>{progressLabel}</div>
            <div className={styles.progressBarWrapper}>
              <div className={styles.progressBarFill} style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* 3. RESULT VIEW WORKSPACE */}
      {image && !isProcessing && resultUrl && (
        <div className={styles.resultWorkspace}>
          {/* Main Visual Display */}
          <div className={styles.previewPanel}>
            <div className={styles.previewTabs}>
              <button 
                className={`${styles.tabBtn} ${activeTab === "removed" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("removed")}
              >
                Removed Background
              </button>
              <button 
                className={`${styles.tabBtn} ${activeTab === "original" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("original")}
              >
                Original
              </button>
            </div>

            <div 
              className={`${styles.previewViewport} ${activeTab === "removed" && !editedUrl ? styles.checkerboardBg : ""}`}
            >
              {activeTab === "original" ? (
                <img src={originalUrl || ""} alt="Original" className={styles.resultImg} />
              ) : editedUrl ? (
                // Display the user edited result
                <img src={editedUrl} alt="Edited Background" className={styles.resultImg} />
              ) : (
                // Display interactive slider comparison of original and AI output
                <div 
                  ref={sliderRef}
                  className={styles.sliderWrapper}
                  onMouseMove={handleSlideMove}
                  onTouchMove={handleSlideMove}
                  onMouseDown={startSliding}
                  onMouseUp={stopSliding}
                  onMouseLeave={stopSliding}
                  onTouchStart={startSliding}
                  onTouchEnd={stopSliding}
                >
                  {/* Original image as backdrop */}
                  <img src={originalUrl || ""} alt="Compare Original" className={styles.sliderImgUnder} />
                  
                  {/* Processed image transparent on top, clipped by width */}
                  <div 
                    className={`${styles.sliderImgOverWrapper} ${styles.checkerboardBg}`}
                    style={{ width: `${sliderPos}%` }}
                  >
                    <img 
                      src={previewResultUrl || resultUrl} 
                      alt="Compare Result" 
                      className={styles.sliderImgOver} 
                      style={{ width: sliderRef.current?.getBoundingClientRect().width || "100%" }}
                    />
                  </div>

                  {/* Horizontal draggable divider bar */}
                  <div className={styles.sliderBar} style={{ left: `${sliderPos}%` }}>
                    <div className={styles.sliderHandle}>↔</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Download & Actions sidebar */}
          <div className={styles.actionsPanel}>
            <div className={styles.downloadCard}>
              <div className={styles.downloadRow}>
                <h4 className={styles.downloadTitle}>Free Image</h4>
                <p className={styles.downloadSubtext}>Standard Resolution Preview (Web quality)</p>
                <button className={styles.downloadButton} onClick={() => handleDownload(false)}>
                  Download
                </button>
              </div>

              <div className={styles.downloadRow} style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem" }}>
                <h4 className={styles.downloadTitle}>High Resolution Image</h4>
                <p className={styles.downloadSubtext}>Full HD Output (Maximum dimensions)</p>
                <button className={styles.downloadButtonHD} onClick={() => handleDownload(true)}>
                  Download HD
                </button>
              </div>

              <button className={styles.editButton} onClick={openEditor}>
                🎨 Edit / Add Background
              </button>
            </div>

            <div 
              className={styles.uploadNewLink}
              onClick={() => {
                setImage(null);
                setOriginalUrl(null);
                setResultUrl(null);
                setEditedUrl(null);
              }}
            >
              Upload another image
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL WORKSPACE EDITOR */}
      {isEditorOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            
            {/* Header */}
            <div className={styles.modalHeader}>
              <span className={styles.modalTitle}>Background Editor</span>
              <button className={styles.closeBtn} onClick={() => setIsEditorOpen(false)}>×</button>
            </div>

            {/* Editor Body */}
            <div className={styles.editorBody}>
              
              {/* Left Canvas view */}
              <div className={styles.editorCanvasArea}>
                <div 
                  className={styles.editorCanvasContainer}
                  onMouseMove={handleEditorMouseMove}
                  onMouseUp={handleEditorMouseUp}
                  onMouseLeave={handleEditorMouseUp}
                >
                  <canvas 
                    ref={editorCanvasRef} 
                    className={`${styles.editorCanvas} ${bgType === "transparent" ? styles.checkerboardBg : ""}`}
                    style={{
                      transform: `scale(${editorZoom / 100}) translate(${editorPan.x}px, ${editorPan.y}px)`,
                    }}
                    onMouseDown={handleEditorMouseDown}
                  />
                </div>

                {/* Viewport Zoom actions overlay */}
                <div className={styles.editorOverlayControls}>
                  <button className={styles.editorOverlayBtn} onClick={() => setEditorZoom(prev => Math.max(prev - 25, 25))}>-</button>
                  <span style={{ fontSize: "0.8rem", alignSelf: "center", color: "white", padding: "0 0.5rem" }}>{editorZoom}%</span>
                  <button className={styles.editorOverlayBtn} onClick={() => setEditorZoom(prev => Math.min(prev + 25, 600))}>+</button>
                  <button className={styles.editorOverlayBtn} onClick={() => { setEditorZoom(100); setEditorPan({ x: 0, y: 0 }); }} title="Reset Pan & Zoom">⟲</button>
                </div>
              </div>

              {/* Right Sidebar options */}
              <div className={styles.editorSidebar}>
                
                {/* Editing brush tools */}
                <div className={styles.controlGroup}>
                  <h3 className={styles.sectionTitle}>🛠️ Brush Tools</h3>
                  <div className={styles.editorToolGrid}>
                    <button 
                      className={`${styles.toolButton} ${editorTool === "erase" ? styles.activeTool : ""}`}
                      onClick={() => setEditorTool("erase")}
                    >
                      <span>🧹</span>
                      <span>Erase</span>
                    </button>
                    <button 
                      className={`${styles.toolButton} ${editorTool === "restore" ? styles.activeTool : ""}`}
                      onClick={() => setEditorTool("restore")}
                    >
                      <span>✨</span>
                      <span>Restore</span>
                    </button>
                    <button 
                      className={`${styles.toolButton} ${editorTool === "pan" ? styles.activeTool : ""}`}
                      onClick={() => setEditorTool("pan")}
                    >
                      <span>✋</span>
                      <span>Pan</span>
                    </button>
                  </div>
                </div>

                {/* Brush size */}
                {editorTool !== "pan" && (
                  <div className={styles.controlGroup}>
                    <label>
                      Brush Size <span>{brushSize}px</span>
                    </label>
                    <input 
                      type="range" min="1" max="100" 
                      value={brushSize} 
                      onChange={(e) => setBrushSize(Number(e.target.value))} 
                      className={styles.slider}
                    />
                  </div>
                )}

                {/* Background Swap options */}
                <div className={styles.controlGroup}>
                  <h3 className={styles.sectionTitle}>🎨 Background</h3>
                  
                  <div className={styles.bgOptionGrid}>
                    <button 
                      className={`${styles.bgOptionBtn} ${bgType === "transparent" ? styles.activeBgOption : ""}`}
                      onClick={() => setBgType("transparent")}
                    >
                      Transp
                    </button>
                    <button 
                      className={`${styles.bgOptionBtn} ${bgType === "color" ? styles.activeBgOption : ""}`}
                      onClick={() => setBgType("color")}
                    >
                      Color
                    </button>
                    <button 
                      className={`${styles.bgOptionBtn} ${bgType === "gradient" ? styles.activeBgOption : ""}`}
                      onClick={() => setBgType("gradient")}
                    >
                      Grads
                    </button>
                    <button 
                      className={`${styles.bgOptionBtn} ${bgType === "image" ? styles.activeBgOption : ""}`}
                      onClick={() => setBgType("image")}
                    >
                      Image
                    </button>
                  </div>

                  {/* Preset Colors */}
                  {bgType === "color" && (
                    <div>
                      <div className={styles.paletteList}>
                        {colorPresets.map((c) => (
                          <div 
                            key={c} 
                            className={`${styles.colorCircle} ${bgColor === c ? styles.activeCircle : ""}`}
                            style={{ backgroundColor: c }}
                            onClick={() => setBgColor(c)}
                          />
                        ))}
                      </div>
                      <div className={styles.colorPickerWrapper}>
                        <input 
                          type="color" 
                          value={bgColor} 
                          onChange={(e) => setBgColor(e.target.value)} 
                          className={styles.colorInput}
                        />
                        <span className={styles.colorPickerLabel}>Pick Color: {bgColor}</span>
                      </div>
                    </div>
                  )}

                  {/* Gradient presets */}
                  {bgType === "gradient" && (
                    <div className={styles.paletteList}>
                      {gradientPresets.map((g) => (
                        <div 
                          key={g.name} 
                          className={`${styles.gradientBox} ${bgGradient === g.value ? styles.activeGradient : ""}`}
                          style={{ background: g.value }}
                          onClick={() => setBgGradient(g.value)}
                        />
                      ))}
                    </div>
                  )}

                  {/* Backdrop custom image upload */}
                  {bgType === "image" && (
                    <div className={styles.bgImageUploadWrapper}>
                      {bgImage && (
                        <div className={styles.bgThumbContainer}>
                          <img src={bgImage.src} alt="Backdrop" className={styles.bgThumb} />
                          <span>Custom Backdrop</span>
                        </div>
                      )}
                      <input 
                        type="file" 
                        id="editorBgFile" 
                        accept="image/*" 
                        style={{ display: "none" }}
                        onChange={handleBgImageUpload}
                      />
                      <div 
                        className={styles.bgImageUploader}
                        onClick={() => document.getElementById("editorBgFile")?.click()}
                      >
                        📂 Upload Backdrop Image
                      </div>
                    </div>
                  )}
                </div>

                {/* Save and Reset controls */}
                <button className={styles.saveChangesBtn} onClick={handleSaveChanges}>
                  Apply Changes
                </button>

                <button className={`${styles.actionBtn} ${styles.resetBtn}`} onClick={handleEditorReset}>
                  Reset Edits
                </button>

              </div>

            </div>

          </div>

          {/* Hidden canvases for original reference and mask layer */}
          <canvas ref={editorOriginalCanvasRef} style={{ display: "none" }} />
          <canvas ref={editorMaskCanvasRef} style={{ display: "none" }} />
        </div>
      )}

      {/* ADVANCED SEO & ADSENSE FRIENDLY ARTICLE SECTION */}
      <section className={styles.advancedSeoSection}>
        <div className={styles.seoContainer}>
          <h2 className={styles.articleTitle}>
            AI Background Remover: The Ultimate Guide to Removing Image Backgrounds Online
          </h2>


          <article className={styles.articleSection}>
            <h3 className={styles.sectionHeading}>Why Remove Backgrounds from Images?</h3>
            <p className={styles.articleText}>
              In today's digital first economy, visual content is the primary driver of online user engagement and sales. Whether you are running an <strong>e-commerce storefront</strong>, building a personal portfolio, creating social media creatives, or designing advertisements, cluttered backdrops distract viewers. Placing your subject on a clean, <strong>transparent PNG background</strong> or swapping it for a professional backdrop highlights your subject and elevates your brand aesthetic.
            </p>
            <p className={styles.articleText}>
              Traditional editing softwares require manual selection, complex masking paths, and hours of tedious work. Our **free AI background remover** automates this process entirely inside your browser. It detects the subject instantly, cuts out clean edges, and allows you to download your transparent image in seconds.
            </p>
          </article>

          <article className={styles.articleSection}>
            <h3 className={styles.sectionHeading}>How to Use the Free Online Background Remover</h3>
            <p className={styles.articleText}>
              Using our tool is incredibly simple, requiring no software installation or registration:
            </p>
            <ol className={styles.articleText}>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Upload Your Image:</strong> Drag and drop any JPG, PNG, or WebP photo into the upload container or click "Choose Image" to select a file from your device.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Automatic Segmentation:</strong> Our client-side neural network model immediately analyzes the image, separating the foreground object from the background automatically.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Compare & Edit:</strong> Use the interactive slider to inspect the output. Click **Edit / Add Background** to open the canvas editor, where you can swap colors, add custom backdrops, or manually brush away imperfections.
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <strong>Download Full Quality:</strong> Export your image as a transparent PNG. Choose the standard download for social sharing or "Download HD" for high-resolution projects.
              </li>
            </ol>
          </article>


          <article className={styles.articleSection}>
            <h3 className={styles.sectionHeading}>Comparison: Client-Side vs. Cloud-Based BG Removal</h3>
            <p className={styles.articleText}>
              Most online tools upload your private images to foreign servers for processing, which raises data privacy concerns and incurs server costs that are passed on to you. Our tool runs **100% locally** using WebAssembly and WebGL. Here is how they compare:
            </p>

            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Our Client-Side Tool</th>
                  <th>Cloud APIs (e.g., remove.bg)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Data Privacy</strong></td>
                  <td>100% Secure. Images never leave your device.</td>
                  <td>Images are uploaded and processed on remote servers.</td>
                </tr>
                <tr>
                  <td><strong>Subscription Costs</strong></td>
                  <td>100% Free. Unlimited runs forever.</td>
                  <td>Requires purchase of credits/subscriptions.</td>
                </tr>
                <tr>
                  <td><strong>Processing Speed</strong></td>
                  <td>Instant. Works entirely in your browser.</td>
                  <td>Depends on server load and upload speeds.</td>
                </tr>
                <tr>
                  <td><strong>Full HD Resolution</strong></td>
                  <td>Free high-resolution PNG downloads.</td>
                  <td>Free tier restricted to low-resolution previews.</td>
                </tr>
                <tr>
                  <td><strong>Internet Bandwidth</strong></td>
                  <td>Inference is run offline (no upload required).</td>
                  <td>Consumes data to upload and download files.</td>
                </tr>
              </tbody>
            </table>
          </article>

          <article className={styles.articleSection}>
            <h3 className={styles.sectionHeading}>Manual Precision Editing: When AI Needs a Hand</h3>
            <p className={styles.articleText}>
              While artificial intelligence does an exceptional job on portraits, products, and animals, complex scenes with matching colors or detailed hair outlines can sometimes result in imperfect cuts. To solve this, we integrated a full-featured **canvas editor modal**.
            </p>
            <p className={styles.articleText}>
              If the AI accidentally removed a detail, toggle the **Restore Brush** to paint it back. If there are unwanted background details remaining, select the **Erase Brush** and adjust the brush size slider to make pixel-perfect touch-ups. You can also customize your backdrop using our curated solid color palettes, modern linear gradients, or by uploading a custom background image.
            </p>
          </article>


          <article className={styles.articleSection}>
            <h3 className={styles.sectionHeading}>Frequently Asked Questions (FAQ)</h3>
            <div className={styles.faqList}>
              <div className={styles.faqItem}>
                <h4 className={styles.faqQuestion}>Is this background remover free?</h4>
                <p className={styles.faqAnswer}>
                  Yes, this tool is 100% free with no hidden charges, sign-up requirements, or download limits. You can process as many images as you need.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h4 className={styles.faqQuestion}>Are my photos safe and private?</h4>
                <p className={styles.faqAnswer}>
                  Absolutely. Because our tool uses browser-based WebAssembly models, all processing takes place locally on your computer. Your photos are never uploaded to our servers, assuring complete privacy.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h4 className={styles.faqQuestion}>What image formats does the tool support?</h4>
                <p className={styles.faqAnswer}>
                  You can upload files in PNG, JPG, JPEG, and WebP formats. All exports are saved in transparent PNG format to retain transparency data.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h4 className={styles.faqQuestion}>How do I change the background to white or another color?</h4>
                <p className={styles.faqAnswer}>
                  Once your image is processed, click the "Edit / Add Background" button. In the editor modal, navigate to the "Background" section, select "Color", and click the white circle preset (or pick a custom color with the picker) to set a solid color backdrop.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h4 className={styles.faqQuestion}>Can I use this tool on my mobile phone?</h4>
                <p className={styles.faqAnswer}>
                  Yes! This tool is fully mobile-responsive and optimized for touch events. You can take a photo, upload it, edit, and download transparent PNGs directly from your phone's browser.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

// Helper to resize a blob URL image to a maximum dimension
const resizeImageToMax = (url: string, maxDim: number): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = url;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0, w, h);
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(URL.createObjectURL(blob));
        } else {
          resolve(url);
        }
      }, "image/png");
    };
    img.onerror = () => {
      resolve(url);
    };
  });
}
