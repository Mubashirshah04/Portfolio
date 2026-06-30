import Link from "next/link";
import styles from "./adminLayout.module.css";
import React from "react";
import { AdminNotifications } from "@/components/AdminNotifications";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.wpAdminContainer}>
      <aside className={styles.wpSidebar}>
        <div className={styles.wpSidebarHeader}>
          <h2 className={styles.wpSiteTitle}>Shah Insights <span className={styles.wpSiteIcon}>Dashboard</span></h2>
        </div>
        
        <nav className={styles.wpNav}>
          <Link href="/admin" className={styles.wpNavLink}>
            <span className={styles.wpIcon}>📊</span> Dashboard
          </Link>
          
          <div className={styles.wpMenuSeparator}></div>
          
          <Link href="/admin/apps" className={styles.wpNavLink}>
            <span className={styles.wpIcon}>🧰</span> Tools Catalog
          </Link>
          <div className={styles.wpSubMenu}>
            <Link href="/admin/apps" className={styles.wpSubNavLink}>All Configured Tools</Link>
            <Link href="/admin/apps" className={styles.wpSubNavLink}>Add New Tool</Link>
          </div>
          
          <div className={styles.wpMenuSeparator}></div>
          
          <Link href="/admin/settings" className={styles.wpNavLink}>
            <span className={styles.wpIcon}>⚙️</span> Settings
          </Link>
        </nav>
      </aside>
      
      <div className={styles.wpMainContainer}>
        <div className={styles.wpTopBar}>
          <div className={styles.wpTopLeft}>
            {/* Links removed as per user request */}
          </div>
          <div className={styles.wpTopRight}>
            <AdminNotifications />
            {/* User info removed as per request */}
          </div>
        </div>
        
        <main className={styles.wpMainContent}>
          {children}
        </main>
      </div>
    </div>
  );
}
