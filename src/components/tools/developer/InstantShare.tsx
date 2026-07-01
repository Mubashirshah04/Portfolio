"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";

interface SharedItem {
  id: string;
  title: string; // matches IP address
  message: string; // text body or description
  type: string; // "share"
  link: string; // "text" or "file:[base64]"
  created_at: string;
}

export default function InstantShare() {
  const [ip, setIp] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"text" | "file">("text");
  
  // Form states
  const [textInput, setTextInput] = useState("");
  const [fileInput, setFileInput] = useState<File | null>(null);
  const [fileDataUrl, setFileDataUrl] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // List states
  const [items, setItems] = useState<SharedItem[]>([]);
  const supabase = createClient();

  // 1. Fetch public IP address on load
  useEffect(() => {
    const fetchIp = async () => {
      try {
        const res = await fetch("https://api.ipify.org?format=json");
        const data = await res.json();
        if (data && data.ip) {
          setIp(data.ip);
        }
      } catch (err) {
        console.error("IP lookup failed:", err);
        setIp("unknown-network-ip");
      }
    };
    fetchIp();
  }, []);

  // 2. Fetch shared items from database
  const fetchSharedItems = async () => {
    if (!ip) return;
    setIsLoading(true);
    try {
      // Exclude items older than 30 minutes
      const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000).toISOString();
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("type", "share")
        .eq("title", ip)
        .gte("created_at", thirtyMinutesAgo)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setItems((data as SharedItem[]) || []);
    } catch (err) {
      console.error("Fetch shares failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Poll for new items every 8 seconds
  useEffect(() => {
    if (ip) {
      fetchSharedItems();
      const interval = setInterval(fetchSharedItems, 8000);
      return () => clearInterval(interval);
    }
  }, [ip]);

  // 3. Handle text sharing (Single Board document logic)
  const handleShareText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || !ip) return;
    setIsSubmitting(true);
    try {
      const existingTextItem = items.find((item) => item.link === "text");
      if (existingTextItem) {
        // Update existing text board row for this IP
        const { error } = await supabase
          .from("notifications")
          .update({ 
            message: textInput, 
            created_at: new Date().toISOString() 
          })
          .eq("id", existingTextItem.id);
        if (error) throw error;
      } else {
        // Insert new text board row
        const { error } = await supabase.from("notifications").insert({
          title: ip,
          message: textInput,
          type: "share",
          link: "text",
        });
        if (error) throw error;
      }
      setTextInput("");
      fetchSharedItems();
    } catch (err) {
      console.error("Text sharing failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Populate text area with current shared text to make editing seamless
  useEffect(() => {
    const textItem = items.find((item) => item.link === "text");
    if (textItem && activeTab === "text" && !textInput) {
      setTextInput(textItem.message);
    }
  }, [items, activeTab]);

  // 4. Handle file change & convert to Base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Limit to 2.5MB to fit database column safely
    if (file.size > 2.5 * 1024 * 1024) {
      alert("File size exceeds 2.5MB limit. Please compress or upload smaller files.");
      return;
    }

    setFileInput(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // 5. Handle file sharing
  const handleShareFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileInput || !fileDataUrl || !ip) return;
    setIsSubmitting(true);
    try {
      const fileSizeStr = (fileInput.size / 1024).toFixed(1) + " KB";
      const { error } = await supabase.from("notifications").insert({
        title: ip,
        message: `${fileInput.name} (${fileSizeStr})`,
        type: "share",
        link: `file:${fileDataUrl}`,
      });
      if (error) throw error;
      setFileInput(null);
      setFileDataUrl("");
      fetchSharedItems();
    } catch (err) {
      console.error("File sharing failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 6. Delete a shared item
  const handleDeleteItem = async (id: string) => {
    try {
      const { error } = await supabase.from("notifications").delete().eq("id", id);
      if (error) throw error;
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Deletion failed:", err);
    }
  };

  // Copy helper
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  // Format date helper
  const formatTime = (dateStr: string) => {
    const elapsed = Date.now() - new Date(dateStr).getTime();
    const minutes = Math.floor(elapsed / 60000);
    if (minutes <= 0) return "Just now";
    return `${minutes} min${minutes > 1 ? "s" : ""} ago`;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {/* Network Info Bar */}
      <div style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", padding: "12px 16px", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ fontSize: "0.85rem", color: "var(--gray-500)", fontWeight: 600 }}>
          📡 Network IP: <span style={{ color: "#3b82f6" }}>{ip || "Loading network address..."}</span>
        </div>
        <button className="btn btn-secondary" onClick={fetchSharedItems} disabled={isLoading} style={{ padding: "6px 12px", fontSize: "0.8rem", height: "auto" }}>
          {isLoading ? "Refreshing..." : "🔄 Refresh"}
        </button>
      </div>

      {/* Sharing Panel Tabs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        <button
          onClick={() => setActiveTab("text")}
          className={`btn ${activeTab === "text" ? "btn-primary" : "btn-secondary"}`}
          style={{ height: "42px" }}
        >
          📝 Shared Text Board
        </button>
        <button
          onClick={() => setActiveTab("file")}
          className={`btn ${activeTab === "file" ? "btn-primary" : "btn-secondary"}`}
          style={{ height: "42px" }}
        >
          📂 Share File
        </button>
      </div>

      {/* Share Forms */}
      <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "24px", borderRadius: "8px" }}>
        {activeTab === "text" ? (
          <form onSubmit={handleShareText}>
            <label className="tool-box__label">Edit the shared text board below</label>
            <textarea
              className="tool-textarea"
              placeholder="Type or paste here to share with other devices on your Wi-Fi..."
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              style={{ minHeight: "140px", marginBottom: "1rem" }}
            />
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={isSubmitting || !textInput.trim()}>
              {isSubmitting ? "Updating..." : "💾 Update Shared Text Board"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleShareFile}>
            <label className="tool-box__label">Choose file to share (max 2.5MB)</label>
            <div
              className="upload-zone"
              onClick={() => document.getElementById("share-file-input")?.click()}
              style={{ padding: "30px 15px", marginBottom: "1rem" }}
            >
              <div className="upload-zone__icon">📤</div>
              <div className="upload-zone__title">
                {fileInput ? fileInput.name : "Click to select a file"}
              </div>
              <div className="upload-zone__hint">
                {fileInput ? `${(fileInput.size / 1024).toFixed(1)} KB` : "Supports PDFs, images, documents, text files"}
              </div>
              <input
                id="share-file-input"
                type="file"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={isSubmitting || !fileInput}>
              {isSubmitting ? "Sharing file..." : "🚀 Share file on Network"}
            </button>
          </form>
        )}
      </div>

      {/* Shared Items Directory List */}
      <div>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1rem" }}>
          Shared Items on this Wi-Fi Router
        </h3>
        
        {items.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {items.map((item) => {
              const isText = item.link === "text";
              const isFile = item.link.startsWith("file:");
              const fileBase64 = isFile ? item.link.replace("file:", "") : "";
              const isImage = isFile && (fileBase64.startsWith("data:image/") || /\.(jpg|jpeg|png|webp|gif)/i.test(item.message));
              
              return (
                <div key={item.id} style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "16px", borderRadius: "8px", position: "relative", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.75rem", color: "var(--gray-400)", fontWeight: 600 }}>
                      🕒 {formatTime(item.created_at)} {isText && "(Text Board)"}
                    </span>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      style={{ background: "none", border: "none", color: "#ef4444", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer" }}
                      title="Remove immediately"
                    >
                      Delete ×
                    </button>
                  </div>

                  {/* Body Content */}
                  {isText ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <pre style={{ margin: 0, padding: "10px", background: "var(--gray-50)", border: "1px solid var(--gray-200)", borderRadius: "6px", fontSize: "0.85rem", color: "var(--gray-800)", whiteSpace: "pre-wrap", wordBreak: "break-all", fontFamily: "inherit" }}>
                        {item.message}
                      </pre>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button className="btn btn-secondary" onClick={() => handleCopy(item.message)} style={{ padding: "6px 12px", fontSize: "0.8rem", height: "auto" }}>
                          📋 Copy Text
                        </button>
                        {item.message.startsWith("http") && (
                          <a href={item.message} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: "inline-flex", alignItems: "center", padding: "6px 12px", fontSize: "0.8rem", height: "auto" }}>
                            🔗 Open URL Link
                          </a>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px", background: "var(--gray-50)", border: "1px solid var(--gray-200)", borderRadius: "6px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--gray-800)", fontWeight: 600 }}>
                          <span>📂</span>
                          <span style={{ wordBreak: "break-all" }}>{item.message}</span>
                        </div>
                        <a
                          href={fileBase64}
                          download={item.message.split(" (")[0]}
                          className="btn btn-primary"
                          style={{ display: "inline-flex", alignItems: "center", padding: "6px 12px", fontSize: "0.8rem", height: "auto", whiteSpace: "nowrap" }}
                        >
                          💾 Download
                        </a>
                      </div>

                      {/* Image Preview Block */}
                      {isImage && (
                        <div style={{ border: "1px solid var(--gray-200)", borderRadius: "6px", overflow: "hidden", maxWidth: "240px", marginTop: "4px", backgroundColor: "#fff" }}>
                          <img 
                            src={fileBase64} 
                            alt="Shared Image Preview" 
                            style={{ width: "100%", height: "auto", maxHeight: "150px", objectFit: "contain", display: "block" }} 
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: "3rem", border: "1.5px dashed var(--gray-200)", borderRadius: "8px", textAlign: "center", color: "var(--gray-400)" }}>
            <span style={{ fontSize: "2rem" }}>📋</span>
            <p style={{ marginTop: "0.75rem", fontSize: "0.9rem", fontWeight: 600 }}>Clipboard is empty.</p>
            <p style={{ fontSize: "0.8rem", color: "var(--gray-400)", marginTop: "0.25rem" }}>
              Share text or files above to see them appear on your other devices instantly!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
