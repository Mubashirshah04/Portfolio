"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import styles from "../admin.module.css"; // Reuse existing wp styles
import { AppItem } from "@/types/app";
import { trashApp, restoreApp, deleteAppPermanently } from "./actions";

interface AppListClientProps {
  initialApps: AppItem[];
}

export default function AppListClient({ initialApps }: AppListClientProps) {
  const [apps, setApps] = useState<AppItem[]>(initialApps);
  const [activeTab, setActiveTab] = useState<"all" | "published" | "draft" | "trash">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleTrash = (appId: string) => {
    if (!confirm("Are you sure you want to trash this app?")) return;
    startTransition(async () => {
      const res = await trashApp(appId);
      if (res.success) {
        setApps(prev =>
          prev.map(app => (app.id === appId ? { ...app, status: "trash" as const } : app))
        );
      } else {
        alert("Error trashing app: " + res.error);
      }
    });
  };

  const handleRestore = (appId: string) => {
    startTransition(async () => {
      const res = await restoreApp(appId);
      if (res.success) {
        setApps(prev =>
          prev.map(app => (app.id === appId ? { ...app, status: "draft" as const } : app))
        );
      } else {
        alert("Error restoring app: " + res.error);
      }
    });
  };

  const handleDelete = (appId: string) => {
    if (!confirm("Are you sure you want to DELETE this app PERMANENTLY? This cannot be undone.")) return;
    startTransition(async () => {
      const res = await deleteAppPermanently(appId);
      if (res.success) {
        setApps(prev => prev.filter(app => app.id !== appId));
      } else {
        alert("Error deleting app: " + res.error);
      }
    });
  };

  // Tab Filtering counts
  const counts = {
    all: apps.filter(a => a.status !== "trash").length,
    published: apps.filter(a => a.status === "published").length,
    draft: apps.filter(a => a.status === "draft").length,
    trash: apps.filter(a => a.status === "trash").length,
  };

  // Filtered list
  const filteredApps = apps.filter(app => {
    // 1. Filter by Tab
    if (activeTab === "all" && app.status === "trash") return false;
    if (activeTab === "published" && app.status !== "published") return false;
    if (activeTab === "draft" && app.status !== "draft") return false;
    if (activeTab === "trash" && app.status !== "trash") return false;

    // 2. Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const titleMatch = app.title.toLowerCase().includes(q);
      const developerMatch = app.developer.toLowerCase().includes(q);
      const platformMatch = app.platform.toLowerCase().includes(q);
      return titleMatch || developerMatch || platformMatch;
    }

    return true;
  });

  return (
    <div className={styles.wpWrap}>
      <div className={styles.wpPageHeader}>
        <h1 className={styles.wpPageTitle}>Applications</h1>
        <Link href="/admin/apps/new" className={styles.wpAddNew}>
          Add New App
        </Link>
      </div>

      {/* Tabs */}
      <ul className={styles.wpSubsubsub}>
        <li>
          <button
            onClick={() => setActiveTab("all")}
            className={activeTab === "all" ? styles.wpCurrent : ""}
            style={{ padding: ".2em", cursor: "pointer", background: "none", border: "none" }}
          >
            All <span className={styles.wpCount}>({counts.all})</span>
          </button>
          {" | "}
        </li>
        <li>
          <button
            onClick={() => setActiveTab("published")}
            className={activeTab === "published" ? styles.wpCurrent : ""}
            style={{ padding: ".2em", cursor: "pointer", background: "none", border: "none" }}
          >
            Published <span className={styles.wpCount}>({counts.published})</span>
          </button>
          {" | "}
        </li>
        <li>
          <button
            onClick={() => setActiveTab("draft")}
            className={activeTab === "draft" ? styles.wpCurrent : ""}
            style={{ padding: ".2em", cursor: "pointer", background: "none", border: "none" }}
          >
            Drafts <span className={styles.wpCount}>({counts.draft})</span>
          </button>
          {" | "}
        </li>
        <li>
          <button
            onClick={() => setActiveTab("trash")}
            className={activeTab === "trash" ? styles.wpCurrent : ""}
            style={{ padding: ".2em", cursor: "pointer", background: "none", border: "none" }}
          >
            Trash <span className={styles.wpCount}>({counts.trash})</span>
          </button>
        </li>
      </ul>

      {/* Search Input Bar */}
      <div className={styles.wpTablenav} style={{ height: "auto", marginBottom: "15px" }}>
        <div className={styles.wpAlignleft}>
          <input
            type="text"
            placeholder="Search apps by title, platform or developer..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className={styles.wpInput}
            style={{ width: "320px", height: "30px", fontSize: "13px" }}
          />
        </div>
      </div>

      {/* List Table */}
      <table className={styles.wpListTable}>
        <thead>
          <tr>
            <th style={{ width: "30%" }}>Title</th>
            <th>Platform</th>
            <th>Type</th>
            <th>Version</th>
            <th>Developer</th>
            <th>Downloads</th>
            <th>Rating</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredApps.length > 0 ? (
            filteredApps.map((app, index) => (
              <tr key={app.id} className={index % 2 === 1 ? styles.wpAlternateRow : ""}>
                <td>
                  <strong style={{ display: "block" }}>
                    <Link href={`/admin/apps/edit/${app.id}`} className={styles.wpRowTitle}>
                      {app.title}
                    </Link>
                  </strong>
                  <div className={styles.wpRowActions}>
                    {app.status !== "trash" ? (
                      <>
                        <Link href={`/admin/apps/edit/${app.id}`}>Edit</Link>
                        {" | "}
                        <a
                          href={`/apps/${app.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#2271b1" }}
                        >
                          View
                        </a>
                        {" | "}
                        <button
                          onClick={() => handleTrash(app.id)}
                          style={{ color: "#d63638", cursor: "pointer", background: "none", border: "none" }}
                        >
                          Trash
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleRestore(app.id)}
                          style={{ color: "#2271b1", cursor: "pointer", background: "none", border: "none" }}
                        >
                          Restore
                        </button>
                        {" | "}
                        <button
                          onClick={() => handleDelete(app.id)}
                          style={{ color: "#d63638", cursor: "pointer", background: "none", border: "none", fontWeight: "bold" }}
                        >
                          Delete Permanently
                        </button>
                      </>
                    )}
                  </div>
                </td>
                <td>{app.platform.toUpperCase()}</td>
                <td>{app.app_type.toUpperCase()}</td>
                <td>{app.version}</td>
                <td>{app.developer}</td>
                <td>{app.downloads_count || 0}</td>
                <td>★ {app.rating?.toFixed(1) || "5.0"}</td>
                <td>
                  <span
                    className={`${styles.wpStatusBadge} ${
                      app.status === "published"
                        ? styles.wpStatusPublished
                        : app.status === "draft"
                        ? styles.wpStatusDraft
                        : styles.wpStatusTrash
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} style={{ textAlign: "center", padding: "20px" }}>
                No applications found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
