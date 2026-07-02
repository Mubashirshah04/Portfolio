"use client";

import React, { useState, useEffect } from "react";

interface NoteTab {
  id: string;
  title: string;
  content: string;
}

export default function OnlineNotepad() {
  const [tabs, setTabs] = useState<NoteTab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>("");

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("shah_notepad_tabs");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) {
          setTabs(parsed);
          setActiveTabId(parsed[0].id);
          return;
        }
      } catch (e) {
        console.error(e);
      }
    }
    // Default Tab
    const defaultTab = { id: "1", title: "Note 1", content: "" };
    setTabs([defaultTab]);
    setActiveTabId("1");
  }, []);

  // Save to localStorage when tabs edit
  const saveTabs = (updated: NoteTab[]) => {
    setTabs(updated);
    localStorage.setItem("shah_notepad_tabs", JSON.stringify(updated));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const updated = tabs.map((t) => {
      if (t.id === activeTabId) {
        return { ...t, content: e.target.value };
      }
      return t;
    });
    saveTabs(updated);
  };

  const handleTabTitleChange = (id: string, newTitle: string) => {
    const updated = tabs.map((t) => {
      if (t.id === id) {
        return { ...t, title: newTitle || "Untitled" };
      }
      return t;
    });
    saveTabs(updated);
  };

  const handleAddTab = () => {
    const newId = Date.now().toString();
    const newTab: NoteTab = {
      id: newId,
      title: `Note ${tabs.length + 1}`,
      content: "",
    };
    const updated = [...tabs, newTab];
    saveTabs(updated);
    setActiveTabId(newId);
  };

  const handleDeleteTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) {
      alert("You must keep at least one tab!");
      return;
    }
    const updated = tabs.filter((t) => t.id !== id);
    saveTabs(updated);
    if (activeTabId === id) {
      setActiveTabId(updated[0].id);
    }
  };

  const activeTab = tabs.find((t) => t.id === activeTabId);
  const words = activeTab?.content ? activeTab.content.trim().split(/\s+/).filter(Boolean).length : 0;
  const chars = activeTab?.content ? activeTab.content.length : 0;

  const handleDownload = () => {
    if (!activeTab) return;
    const element = document.createElement("a");
    const file = new Blob([activeTab.content], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${activeTab.title.toLowerCase().replace(/\s+/g, "-")}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="tool-box">
      {/* Tab bar header */}
      <div style={{ display: "flex", gap: "8px", borderBottom: "2px solid var(--gray-200)", paddingBottom: "8px", overflowX: "auto", flexWrap: "nowrap", marginBottom: "1rem" }}>
        {tabs.map((t) => {
          const isActive = t.id === activeTabId;
          return (
            <div
              key={t.id}
              onClick={() => setActiveTabId(t.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 12px",
                background: isActive ? "var(--indigo-50)" : "var(--gray-50)",
                border: isActive ? "1px solid var(--indigo-500)" : "1px solid var(--gray-200)",
                borderRadius: "6px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: isActive ? "var(--indigo-600)" : "var(--gray-700)"
              }}
            >
              <input
                type="text"
                value={t.title}
                onChange={(e) => handleTabTitleChange(t.id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: "none",
                  border: "none",
                  outline: "none",
                  width: "70px",
                  fontSize: "inherit",
                  fontWeight: "inherit",
                  color: "inherit"
                }}
              />
              <button
                onClick={(e) => handleDeleteTab(t.id, e)}
                style={{ background: "none", border: "none", color: "var(--gray-400)", cursor: "pointer", fontSize: "0.8rem", padding: "0 2px" }}
              >
                ×
              </button>
            </div>
          );
        })}
        <button
          className="btn btn-secondary"
          onClick={handleAddTab}
          style={{ padding: "4px 10px", fontSize: "1.1rem", lineHeight: 1, height: "auto" }}
          title="Add Tab"
        >
          +
        </button>
      </div>

      {activeTab && (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <textarea
            className="tool-textarea"
            value={activeTab.content}
            onChange={handleTextChange}
            placeholder="Start typing your notes here. They will automatically save to your browser's local memory..."
            style={{ minHeight: "300px", fontSize: "1rem", fontFamily: "inherit" }}
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginTop: "4px" }}>
            <div style={{ fontSize: "0.825rem", color: "var(--gray-500)", fontWeight: 600 }}>
              Words: <strong>{words}</strong> | Characters: <strong>{chars}</strong>
            </div>
            <button className="btn btn-primary" onClick={handleDownload} disabled={!activeTab.content}>
              📥 Download note as .txt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
