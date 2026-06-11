"use client";

import React, { useState, useEffect, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import styles from "./AdminNotifications.module.css";

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  link?: string;
  read: boolean;
  created_at: string;
}

export function AdminNotifications() {
  const supabase = createClient();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const fetchNotifications = async () => {
    const { data } = await supabase
      .from("notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);
    if (data) setNotifications(data);
  };

  useEffect(() => {
    fetchNotifications();

    // Set up polling every 2 minutes for real-time trend updates in dashboard
    const interval = setInterval(fetchNotifications, 120000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = async () => {
    const unreadIds = notifications.filter(n => !n.read).map(n => n.id);
    if (unreadIds.length === 0) return;

    // Update in local state
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));

    // Update in DB
    await supabase
      .from("notifications")
      .update({ read: true })
      .in("id", unreadIds);
  };

  const handleNotificationClick = async (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    await supabase
      .from("notifications")
      .update({ read: true })
      .eq("id", id);
    setIsOpen(false);
  };

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button 
        type="button" 
        className={styles.bellButton} 
        onClick={() => setIsOpen(!isOpen)}
        title="Trend Notifications"
      >
        <span className={styles.bellIcon}>🔔</span>
        {unreadCount > 0 && (
          <span className={styles.badge}>{unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.header}>
            <h4>Viral Trends & Alerts</h4>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} className={styles.readAllBtn}>
                Mark all read
              </button>
            )}
          </div>

          <div className={styles.list}>
            {notifications.length === 0 ? (
              <div className={styles.empty}>No trend notifications yet.</div>
            ) : (
              notifications.map((item) => (
                <div 
                  key={item.id} 
                  className={`${styles.item} ${!item.read ? styles.unread : ""}`}
                >
                  <div className={styles.itemHeader}>
                    <span className={styles.itemTitle}>{item.title}</span>
                    <span className={styles.itemTime}>
                      {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className={styles.itemMessage}>{item.message}</p>
                  
                  {item.link && (
                    <div className={styles.actions}>
                      <Link 
                        href={item.link} 
                        className={styles.actionBtn}
                        onClick={() => handleNotificationClick(item.id)}
                      >
                        ⚡ Write with AI
                      </Link>
                      {!item.read && (
                        <button 
                          className={styles.markReadBtn}
                          onClick={() => handleNotificationClick(item.id)}
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
