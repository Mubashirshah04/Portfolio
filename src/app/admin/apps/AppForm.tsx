"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import styles from "../admin.module.css"; // Reuse wp styles
import { AppItem, AppVersion } from "@/types/app";
import { createApp, updateApp, addAppVersion, deleteAppVersion } from "./actions";

interface AppFormProps {
  app?: AppItem;
  versions?: AppVersion[];
  isEditMode?: boolean;
}

export default function AppForm({ app, versions = [], isEditMode = false }: AppFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Core App Form States
  const [title, setTitle] = useState(app?.title || "");
  const [slug, setSlug] = useState(app?.slug || "");
  const [appType, setAppType] = useState<"app" | "game" | "software">(app?.app_type || "software");
  const [platform, setPlatform] = useState<"windows" | "android" | "mac" | "ios">(app?.platform || "windows");
  const [license, setLicense] = useState(app?.license || "Freeware");
  const [version, setVersion] = useState(app?.version || "");
  const [fileSize, setFileSize] = useState(app?.file_size || "");
  const [developer, setDeveloper] = useState(app?.developer || "");
  const [developerSlug, setDeveloperSlug] = useState(app?.developer_slug || "");
  const [downloadUrl, setDownloadUrl] = useState(app?.download_url || "");
  const [officialWebsite, setOfficialWebsite] = useState(app?.official_website || "");
  const [iconUrl, setIconUrl] = useState(app?.icon_url || "");
  
  // Array string inputs
  const [screenshots, setScreenshots] = useState(app?.screenshots?.join("\n") || "");
  const [tags, setTags] = useState(app?.tags?.join(", ") || "");
  const [alternativeSlugs, setAlternativeSlugs] = useState(app?.alternative_slugs?.join(", ") || "");
  
  // Text descriptions
  const [excerpt, setExcerpt] = useState(app?.excerpt || "");
  const [changelog, setChangelog] = useState(app?.changelog || "");
  const [description, setDescription] = useState(app?.description || "");
  const [status, setStatus] = useState<"draft" | "published" | "trash">(app?.status || "draft");
  const [rating, setRating] = useState<number>(app?.rating || 5.0);

  // Sub-Form State: New Version
  const [newVersion, setNewVersion] = useState("");
  const [newDownloadUrl, setNewDownloadUrl] = useState("");
  const [newFileSize, setNewFileSize] = useState("");
  const [newChangelog, setNewChangelog] = useState("");
  const [isAddingVersion, startAddingTransition] = useTransition();

  // Auto-slugify on title blur
  const handleTitleBlur = () => {
    if (!slug && title) {
      const generated = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/[\s-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setSlug(generated);
    }
  };

  // Auto-slugify on developer blur
  const handleDeveloperBlur = () => {
    if (!developerSlug && developer) {
      const generated = developer
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/[\s-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setDeveloperSlug(generated);
    }
  };

  // Submit App
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !version || !developer || !downloadUrl || !description) {
      alert("Please fill in all required fields (Title, Version, Developer, Download URL, Description).");
      return;
    }

    // Process array formats
    const screenshotArray = screenshots
      .split("\n")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const tagArray = tags
      .split(",")
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const altArray = alternativeSlugs
      .split(",")
      .map(a => a.trim())
      .filter(a => a.length > 0);

    const appData = {
      title,
      slug,
      app_type: appType,
      platform,
      license,
      version,
      file_size: fileSize || "0 MB",
      developer,
      developer_slug: developerSlug,
      download_url: downloadUrl,
      official_website: officialWebsite,
      icon_url: iconUrl,
      screenshots: screenshotArray,
      tags: tagArray,
      alternative_slugs: altArray,
      excerpt,
      changelog,
      description,
      status,
      rating: Number(rating) || 5.0,
    };

    startTransition(async () => {
      let res;
      if (isEditMode && app?.id) {
        res = await updateApp(app.id, appData);
      } else {
        res = await createApp(appData);
      }

      if (res.success) {
        alert(isEditMode ? "App updated successfully!" : "App created successfully!");
        router.push("/admin/apps");
        router.refresh();
      } else {
        alert("Operation failed: " + res.error);
      }
    });
  };

  // Add historical release version
  const handleAddVersion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVersion || !newDownloadUrl) {
      alert("Please specify version string and download mirror link.");
      return;
    }

    if (!app?.id) return;

    startAddingTransition(async () => {
      const res = await addAppVersion({
        app_id: app.id,
        version: newVersion,
        download_url: newDownloadUrl,
        file_size: newFileSize || undefined,
        changelog: newChangelog || undefined,
      });

      if (res.success) {
        setNewVersion("");
        setNewDownloadUrl("");
        setNewFileSize("");
        setNewChangelog("");
        alert("Version added to history!");
        router.refresh();
      } else {
        alert("Error adding version: " + res.error);
      }
    });
  };

  // Delete version release
  const handleDeleteVersion = (versionId: string) => {
    if (!confirm("Are you sure you want to delete this version release?")) return;
    startTransition(async () => {
      const res = await deleteAppVersion(versionId);
      if (res.success) {
        alert("Version deleted!");
        router.refresh();
      } else {
        alert("Error deleting version: " + res.error);
      }
    });
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: isEditMode ? "7fr 3fr" : "1fr", gap: "2rem" }}>
      {/* Left panel: Core Form */}
      <div>
        <form onSubmit={handleSubmit} className={styles.wpDraftForm} style={{ background: "#fff", border: "1px solid #c3c4c7", padding: "20px", borderRadius: "3px" }}>
          <h2 style={{ fontSize: "16px", fontWeight: "600", borderBottom: "1px solid #e0e0e0", paddingBottom: "10px", marginBottom: "15px" }}>
            {isEditMode ? `Edit Application: ${app?.title}` : "Add New Application Details"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
            {/* Title */}
            <div>
              <label className={styles.wpLabel2}>App/Software Title *</label>
              <input
                type="text"
                placeholder="e.g. VLC Media Player"
                value={title}
                onChange={e => setTitle(e.target.value)}
                onBlur={handleTitleBlur}
                className={styles.wpInput2}
                required
              />
            </div>

            {/* Slug */}
            <div>
              <label className={styles.wpLabel2}>SEO Slug (Unique) *</label>
              <input
                type="text"
                placeholder="e.g. vlc-media-player"
                value={slug}
                onChange={e => setSlug(e.target.value)}
                className={styles.wpInput2}
                required
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "15px", marginTop: "15px" }}>
            {/* Platform */}
            <div>
              <label className={styles.wpLabel2}>Platform *</label>
              <select
                value={platform}
                onChange={e => setPlatform(e.target.value as any)}
                className={styles.wpSelect2}
              >
                <option value="windows">Windows</option>
                <option value="android">Android (APK)</option>
                <option value="mac">Mac (macOS)</option>
                <option value="ios">iOS (Apple)</option>
              </select>
            </div>

            {/* App Type */}
            <div>
              <label className={styles.wpLabel2}>Category Type *</label>
              <select
                value={appType}
                onChange={e => setAppType(e.target.value as any)}
                className={styles.wpSelect2}
              >
                <option value="software">Software / App</option>
                <option value="app">Mobile App</option>
                <option value="game">Game</option>
              </select>
            </div>

            {/* License */}
            <div>
              <label className={styles.wpLabel2}>License</label>
              <input
                type="text"
                placeholder="e.g. Freeware, Open Source"
                value={license}
                onChange={e => setLicense(e.target.value)}
                className={styles.wpInput2}
              />
            </div>

            {/* Rating */}
            <div>
              <label className={styles.wpLabel2}>Rating (1.0 - 5.0)</label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={rating}
                onChange={e => setRating(Number(e.target.value))}
                className={styles.wpInput2}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", marginTop: "15px" }}>
            {/* Version */}
            <div>
              <label className={styles.wpLabel2}>Current Version *</label>
              <input
                type="text"
                placeholder="e.g. v3.0.20"
                value={version}
                onChange={e => setVersion(e.target.value)}
                className={styles.wpInput2}
                required
              />
            </div>

            {/* File Size */}
            <div>
              <label className={styles.wpLabel2}>File Size *</label>
              <input
                type="text"
                placeholder="e.g. 42 MB, 1.2 GB"
                value={fileSize}
                onChange={e => setFileSize(e.target.value)}
                className={styles.wpInput2}
                required
              />
            </div>

            {/* Developer */}
            <div>
              <label className={styles.wpLabel2}>Developer Name *</label>
              <input
                type="text"
                placeholder="e.g. VideoLAN"
                value={developer}
                onChange={e => setDeveloper(e.target.value)}
                onBlur={handleDeveloperBlur}
                className={styles.wpInput2}
                required
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "15px", marginTop: "15px" }}>
            {/* Developer Slug */}
            <div>
              <label className={styles.wpLabel2}>Developer Slug</label>
              <input
                type="text"
                placeholder="e.g. videolan"
                value={developerSlug}
                onChange={e => setDeveloperSlug(e.target.value)}
                className={styles.wpInput2}
              />
            </div>

            {/* Download Link */}
            <div>
              <label className={styles.wpLabel2}>Mirror Download URL *</label>
              <input
                type="url"
                placeholder="e.g. https://github.com/videolan/vlc/releases/download/..."
                value={downloadUrl}
                onChange={e => setDownloadUrl(e.target.value)}
                className={styles.wpInput2}
                required
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginTop: "15px" }}>
            {/* Official Website */}
            <div>
              <label className={styles.wpLabel2}>Official Developer Website</label>
              <input
                type="url"
                placeholder="e.g. https://www.videolan.org"
                value={officialWebsite}
                onChange={e => setOfficialWebsite(e.target.value)}
                className={styles.wpInput2}
              />
            </div>

            {/* App Icon URL */}
            <div>
              <label className={styles.wpLabel2}>App Icon Image URL</label>
              <input
                type="text"
                placeholder="e.g. https://images.unsplash.com/..."
                value={iconUrl}
                onChange={e => setIconUrl(e.target.value)}
                className={styles.wpInput2}
              />
            </div>
          </div>

          {/* Screenshots text area */}
          <div style={{ marginTop: "15px" }}>
            <label className={styles.wpLabel2}>Screenshots Image URLs (One URL per line)</label>
            <textarea
              placeholder="e.g.&#10;https://example.com/screenshot1.png&#10;https://example.com/screenshot2.png"
              rows={3}
              value={screenshots}
              onChange={e => setScreenshots(e.target.value)}
              className={styles.wpTextarea2}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginTop: "15px" }}>
            {/* Search Tags */}
            <div>
              <label className={styles.wpLabel2}>Search Keywords (Comma-separated)</label>
              <input
                type="text"
                placeholder="e.g. video, player, media, avi, mp4"
                value={tags}
                onChange={e => setTags(e.target.value)}
                className={styles.wpInput2}
              />
            </div>

            {/* Alternative app slugs */}
            <div>
              <label className={styles.wpLabel2}>Alternative App Slugs (Comma-separated)</label>
              <input
                type="text"
                placeholder="e.g. mpc-hc, potplayer, kmplayer"
                value={alternativeSlugs}
                onChange={e => setAlternativeSlugs(e.target.value)}
                className={styles.wpInput2}
              />
            </div>
          </div>

          {/* Excerpt */}
          <div style={{ marginTop: "15px" }}>
            <label className={styles.wpLabel2}>Short Summary / Excerpt *</label>
            <input
              type="text"
              placeholder="e.g. VLC Media Player is a free and open-source cross-platform multimedia player."
              value={excerpt}
              onChange={e => setExcerpt(e.target.value)}
              className={styles.wpInput2}
              required
            />
          </div>

          {/* What's New */}
          <div style={{ marginTop: "15px" }}>
            <label className={styles.wpLabel2}>What's New in this Release (Changelog)</label>
            <textarea
              placeholder="e.g. - Fixed hardware decoding crash&#10;- Performance improvements for Android 16"
              rows={3}
              value={changelog}
              onChange={e => setChangelog(e.target.value)}
              className={styles.wpTextarea2}
            />
          </div>

          {/* Detailed Review (Markdown) */}
          <div style={{ marginTop: "15px" }}>
            <label className={styles.wpLabel2}>Detailed Review / Installation Guide (Markdown supported) *</label>
            <textarea
              placeholder="Write your review here. Supports complete Markdown styling."
              rows={12}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className={styles.wpTextarea2}
              required
            />
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px", borderTop: "1px solid #e0e0e0", paddingTop: "15px" }}>
            <div>
              <label className={styles.wpLabel2} style={{ display: "inline-block", marginRight: "10px" }}>Status:</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as any)}
                className={styles.wpSelect}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div>
              <button
                type="button"
                onClick={() => router.push("/admin/apps")}
                className={styles.wpButton}
                style={{ marginRight: "10px" }}
              >
                Cancel
              </button>
              <button type="submit" className={styles.wpButtonPrimary} disabled={isPending}>
                {isPending ? "Saving..." : isEditMode ? "Update App" : "Create App"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Right panel: Version History Manager (Edit Mode Only) */}
      {isEditMode && app && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Add Version Form */}
          <div className={styles.wpCatForm} style={{ background: "#fff", border: "1px solid #c3c4c7", padding: "15px", borderRadius: "3px" }}>
            <h3 style={{ fontSize: "14px", fontWeight: "600", borderBottom: "1px solid #e0e0e0", paddingBottom: "8px", marginBottom: "12px" }}>
              Add Historical Version
            </h3>
            <form onSubmit={handleAddVersion} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div>
                <label className={styles.wpLabel2}>Version String *</label>
                <input
                  type="text"
                  placeholder="e.g. v3.0.18"
                  value={newVersion}
                  onChange={e => setNewVersion(e.target.value)}
                  className={styles.wpInput2}
                  required
                />
              </div>

              <div>
                <label className={styles.wpLabel2}>File Size</label>
                <input
                  type="text"
                  placeholder="e.g. 40.5 MB"
                  value={newFileSize}
                  onChange={e => setNewFileSize(e.target.value)}
                  className={styles.wpInput2}
                />
              </div>

              <div>
                <label className={styles.wpLabel2}>Download URL *</label>
                <input
                  type="url"
                  placeholder="e.g. https://github.com/..."
                  value={newDownloadUrl}
                  onChange={e => setNewDownloadUrl(e.target.value)}
                  className={styles.wpInput2}
                  required
                />
              </div>

              <div>
                <label className={styles.wpLabel2}>Release Changelog</label>
                <textarea
                  placeholder="Bug fixes and updates..."
                  rows={2}
                  value={newChangelog}
                  onChange={e => setNewChangelog(e.target.value)}
                  className={styles.wpTextarea2}
                />
              </div>

              <button type="submit" className={styles.wpButtonPrimary} disabled={isAddingVersion} style={{ marginTop: "5px" }}>
                {isAddingVersion ? "Adding..." : "Add Version"}
              </button>
            </form>
          </div>

          {/* Current list of historical versions */}
          <div style={{ background: "#fff", border: "1px solid #c3c4c7", padding: "15px", borderRadius: "3px" }}>
            <h3 style={{ fontSize: "14px", fontWeight: "600", borderBottom: "1px solid #e0e0e0", paddingBottom: "8px", marginBottom: "12px" }}>
              Historical Releases
            </h3>
            {versions.length > 0 ? (
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {versions.map(ver => (
                  <li key={ver.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f0f0f1", paddingBottom: "8px", fontSize: "13px" }}>
                    <div>
                      <strong style={{ color: "#1d2327" }}>{ver.version}</strong>
                      <span style={{ color: "#8c8f94", marginLeft: "8px" }}>({ver.file_size || app.file_size})</span>
                    </div>
                    <button
                      onClick={() => handleDeleteVersion(ver.id)}
                      style={{ color: "#d63638", fontSize: "12px", cursor: "pointer", background: "none", border: "none" }}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontStyle: "italic", fontSize: "12px", color: "#8c8f94", margin: 0 }}>
                No historical versions uploaded.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
