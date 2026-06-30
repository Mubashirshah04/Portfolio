import styles from "./admin.module.css";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // 1. Fetch Counts
  const { count: appsCount } = await supabase.from("apps").select("*", { count: 'exact', head: true });

  // 2. Fetch Recently Published Apps
  const { data: recentApps } = await supabase
    .from("apps")
    .select("id, title, created_at, status, platform")
    .order("created_at", { ascending: false })
    .limit(5);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={styles.wpContainer}>
      <header className={styles.wpHeader}>
        <h1 className={styles.wpTitle}>Software Storefront Dashboard</h1>
      </header>

      <div className={styles.wpWidgetsGrid}>
        <div className={styles.wpColumn}>
          {/* At a Glance Widget */}
          <div className={styles.wpWidget}>
            <div className={styles.wpWidgetHeader}>
              <h2 className={styles.wpWidgetTitle}>At a Glance</h2>
            </div>
            <div className={styles.wpWidgetContent}>
              <ul className={styles.wpGlanceList}>
                <li>
                  <span className={styles.wpIcon}>📦</span>{" "}
                  <Link href="/admin/apps">{appsCount || 0} Apps &amp; Games</Link>
                </li>
              </ul>
              <p className={styles.wpGlanceFooter}>
                Next.js Version 16.1.6 running Shah Insights Storefront Theme.
              </p>
            </div>
          </div>

          {/* Activity Widget */}
          <div className={styles.wpWidget}>
            <div className={styles.wpWidgetHeader}>
              <h2 className={styles.wpWidgetTitle}>Activity</h2>
            </div>
            <div className={styles.wpWidgetContent}>
              <h3 className={styles.wpSubTitle}>Recently Added Apps &amp; Games</h3>
              <ul className={styles.wpActivityList}>
                {recentApps && recentApps.length > 0 ? (
                  recentApps.map((app) => (
                    <li key={app.id}>
                      <span>{formatDate(app.created_at)}</span>{" "}
                      <Link href={`/admin/apps`}>
                        {app.title} ({app.platform.toUpperCase()}) - <strong style={{ textTransform: "capitalize" }}>{app.status}</strong>
                      </Link>
                    </li>
                  ))
                ) : (
                  <li style={{ color: "#646970", fontStyle: "italic" }}>No apps or games found.</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.wpColumn}>
          {/* Quick Manager Widget */}
          <div className={styles.wpWidget}>
            <div className={styles.wpWidgetHeader}>
              <h2 className={styles.wpWidgetTitle}>App Manager Actions</h2>
            </div>
            <div className={styles.wpWidgetContent}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Link href="/admin/apps" className={styles.wpButtonPrimary} style={{ textAlign: "center", display: "block", textDecoration: "none" }}>
                  ➕ Upload New App / Game
                </Link>
                <Link href="/admin/apps" className={styles.wpButtonPrimary} style={{ textAlign: "center", display: "block", background: "#f6f7f7", color: "#007cba", border: "1px solid #007cba", textDecoration: "none" }}>
                  📁 View App Directory List
                </Link>
              </div>
            </div>
          </div>
          
          {/* SEO Overview Widget */}
          <div className={styles.wpWidget}>
            <div className={styles.wpWidgetHeader}>
              <h2 className={styles.wpWidgetTitle}>Site Health Status</h2>
            </div>
            <div className={styles.wpWidgetContent}>
              <div className={styles.wpHealthGood}>
                <span className={styles.wpHealthCircle}></span> Good
              </div>
              <p style={{ marginTop: '10px', fontSize: '13px', color: '#50575e' }}>
                Your site is running optimally. 0 critical issues found.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
