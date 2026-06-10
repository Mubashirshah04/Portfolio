"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { checkConnection, fetchSearchConsoleData } from "./actions";
import styles from "./studio.module.css";
import Link from "next/link";

interface GscSummary {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

interface GscDailyTrend {
  date: string;
  clicks: number;
  impressions: number;
}

interface GscQuery {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

interface GscPage {
  page: string;
  fullUrl: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

interface GscCountry {
  country: string;
  clicks: number;
  impressions: number;
}

interface GscDevices {
  Desktop: number;
  Mobile: number;
  Tablet: number;
}

function StudioContent() {
  const searchParams = useSearchParams();
  const [daysRange, setDaysRange] = useState(30);
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    summary: GscSummary;
    dailyTrend: GscDailyTrend[];
    topQueries: GscQuery[];
    topPages: GscPage[];
    devices: GscDevices;
    topCountries: GscCountry[];
  } | null>(null);

  const [lastSync, setLastSync] = useState(new Date());

  // URL state checking
  const urlSuccess = searchParams.get("success");
  const urlError = searchParams.get("error");

  const verifyConnection = async () => {
    setLoading(true);
    const conn = await checkConnection();
    setIsConnected(conn.connected);
    if (conn.connected) {
      setConnectionError(null);
      await loadDashboardData(daysRange);
    } else {
      setConnectionError(conn.error || null);
      setLoading(false);
    }
  };

  const loadDashboardData = async (range: number) => {
    setLoading(true);
    const res = await fetchSearchConsoleData(range);
    if (res.success && res.summary) {
      setData({
        summary: res.summary,
        dailyTrend: res.dailyTrend || [],
        topQueries: res.topQueries || [],
        topPages: res.topPages || [],
        devices: res.devices || { Desktop: 0, Mobile: 0, Tablet: 0 },
        topCountries: res.topCountries || [],
      });
      setLastSync(new Date());
    } else if (res.error) {
      if (res.error === "GSC_NOT_CONNECTED") {
        setIsConnected(false);
      } else {
        setConnectionError(res.error);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    verifyConnection();
  }, [daysRange]);

  // Handle manual reconnect click
  const handleConnect = () => {
    window.location.href = "/api/auth/google";
  };

  if (loading && !data) {
    return (
      <div className={styles.studioWrap}>
        <div className={styles.header}>
          <h1 className={styles.title}>Google Search Analytics</h1>
          <p>Connecting to Google Search Console and retrieving live metrics...</p>
          <div style={{ padding: "40px 0", textAlign: "center" }}>
            <div style={{ fontSize: "24px", animation: "spin 2s infinite linear" }}>⏳</div>
            <p style={{ color: "#646970", marginTop: "10px" }}>Fetching latest search performance data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Render SQL Create table warning if settings table is missing in Supabase
  const isTableMissing = 
    urlError === "table_missing" || 
    urlError?.toLowerCase().includes("settings") ||
    connectionError?.toLowerCase().includes("settings");

  if (isTableMissing) {
    return (
      <div className={styles.studioWrap} style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ background: "#fef2f2", border: "1px solid #fee2e2", borderRadius: "12px", padding: "30px", boxShadow: "0 4px 6px rgba(0,0,0,0.02)" }}>
          <div style={{ fontSize: "40px", marginBottom: "15px" }}>⚠️</div>
          <h2 style={{ color: "#ef4444", fontWeight: "700", marginBottom: "10px" }}>Database Table 'settings' is Missing</h2>
          <p style={{ color: "#374151", lineHeight: 1.6, marginBottom: "20px" }}>
            Google Search Console requires a <code>settings</code> table in your Supabase database to store the authentication tokens. 
            Please open your <strong>Supabase Dashboard</strong> and run the following SQL query in the <strong>SQL Editor</strong>:
          </p>
          <pre style={{ background: "#1e293b", color: "#f8fafc", padding: "16px", borderRadius: "8px", overflowX: "auto", fontSize: "14px", fontFamily: "monospace", margin: "15px 0" }}>
{`CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);`}
          </pre>
          <p style={{ color: "#475569", fontSize: "13px", margin: "15px 0" }}>
            Once you run the query, return to this page and click the button below to retry connection.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
            <button onClick={handleConnect} className={styles.postLink} style={{ background: "#2271b1", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "600", textDecoration: "none" }}>
              Retry Connecting Google Search Console
            </button>
            <Link href="/admin" style={{ padding: "10px 20px", borderRadius: "6px", background: "#e2e8f0", color: "#475569", textDecoration: "none" }}>
              Back to Admin Panel
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Not Connected State: Render OAuth redirect link
  if (isConnected === false) {
    return (
      <div className={styles.studioWrap} style={{ padding: "40px 20px", maxWidth: "700px", margin: "0 auto" }}>
        <div style={{ background: "white", border: "1px solid #c3c4c7", borderRadius: "12px", padding: "40px 30px", textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "50px", marginBottom: "15px" }}>📊</div>
          <h2 style={{ fontSize: "24px", fontWeight: "700", color: "#1d2327", marginBottom: "12px" }}>
            Connect Google Search Console
          </h2>
          <p style={{ color: "#475569", lineHeight: 1.6, marginBottom: "25px", fontSize: "15px" }}>
            Retrieve live organic traffic metrics including **clicks, impressions, search CTR, and search queries positioning** directly from Google Search Console.
          </p>
          
          {urlError && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", padding: "12px", borderRadius: "8px", color: "#ef4444", marginBottom: "20px", fontSize: "14px" }}>
              Connection failed: {urlError}
            </div>
          )}

          <div style={{ background: "#f8fafc", padding: "16px 20px", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "25px", fontSize: "13px", textAlign: "left", color: "#64748b" }}>
            <strong>Configured Property URL:</strong> {process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL || "https://shahinsights.com/"}<br />
            <span style={{ fontSize: "11px", color: "#94a3b8" }}>Make sure your Google account is verified as an owner or user of this Search Console property.</span>
          </div>

          <button
            onClick={handleConnect}
            style={{ display: "inline-block", padding: "12px 28px", borderRadius: "8px", background: "#2271b1", color: "white", border: "none", cursor: "pointer", fontWeight: "700", fontSize: "15px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", transition: "background 0.2s" }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#135e96")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#2271b1")}
          >
            🔌 Link Google Search Console
          </button>
        </div>
      </div>
    );
  }

  // Dashboard Data Rendering (Connected State)
  const summary = data?.summary || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const dailyTrend = data?.dailyTrend || [];
  const topQueries = data?.topQueries || [];
  const topPages = data?.topPages || [];
  const devices = data?.devices || { Desktop: 0, Mobile: 0, Tablet: 0 };
  const topCountries = data?.topCountries || [];

  const totalClicks = summary.clicks;
  const totalImps = summary.impressions;

  // Render SVG Line Chart representation
  const maxClicks = Math.max(...dailyTrend.map((d) => d.clicks)) || 1;
  const maxImps = Math.max(...dailyTrend.map((d) => d.impressions)) || 1;
  const chartWidth = 900;
  const chartHeight = 180;
  const paddingX = 40;
  const paddingY = 20;

  const pointsClicks = dailyTrend.map((d, index) => {
    const x = paddingX + (index / (dailyTrend.length - 1 || 1)) * (chartWidth - paddingX * 2);
    const y = chartHeight - paddingY - (d.clicks / maxClicks) * (chartHeight - paddingY * 2);
    return `${x},${y}`;
  }).join(" ");

  const pointsImps = dailyTrend.map((d, index) => {
    const x = paddingX + (index / (dailyTrend.length - 1 || 1)) * (chartWidth - paddingX * 2);
    const y = chartHeight - paddingY - (d.impressions / maxImps) * (chartHeight - paddingY * 2);
    return `${x},${y}`;
  }).join(" ");

  // Format Date label helper
  const formatDateLabel = (dateStr: string) => {
    if (!dateStr) return "";
    // format YYYY-MM-DD to MMM DD (e.g. Jun 08)
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch (e) {
      return dateStr;
    }
  };

  const startDateLabel = dailyTrend.length > 0 ? formatDateLabel(dailyTrend[0].date) : "";
  const endDateLabel = dailyTrend.length > 0 ? formatDateLabel(dailyTrend[dailyTrend.length - 1].date) : "";
  const midDateLabel = dailyTrend.length > 2 ? formatDateLabel(dailyTrend[Math.floor(dailyTrend.length / 2)].date) : "";

  return (
    <div className={styles.studioWrap}>
      {/* Banner message after linking */}
      {urlSuccess === "gsc_connected" && (
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", padding: "16px 20px", borderRadius: "8px", color: "#059669", marginBottom: "25px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>🎉 <strong>Google Search Console connected successfully!</strong> Live statistics are now loaded.</span>
          <Link href="/admin/studio" style={{ color: "#059669", fontWeight: "bold", textDecoration: "underline", fontSize: "13px" }}>Dismiss</Link>
        </div>
      )}

      {/* Header section */}
      <div className={styles.header}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h1 className={styles.title}>Google Search Analytics</h1>
            <p>Live organic queries, clicks, impressions, and performance from Google Search.</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div style={{ textAlign: "right", fontSize: "12px", color: "#646970" }}>
              Last Synced: {lastSync.toLocaleTimeString()}<br />
              <span style={{ color: "#22c55e" }}>● Live GSC Connected</span>
            </div>
            
            <select
              value={daysRange}
              onChange={(e) => setDaysRange(Number(e.target.value))}
              style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #c3c4c7", background: "white", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}
            >
              <option value="7">Last 7 Days</option>
              <option value="14">Last 14 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
            </select>
            
            <button
              onClick={handleConnect}
              style={{ fontSize: "12px", color: "#d63638", background: "none", border: "1px solid #d63638", borderRadius: "6px", padding: "6px 12px", cursor: "pointer" }}
            >
              Reconnect
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Search Clicks</span>
            <span className={styles.statIcon} style={{ color: "#2271b1" }}>🖱️</span>
          </div>
          <div className={styles.statValue}>{summary.clicks.toLocaleString()}</div>
          <div className={styles.statTrend} style={{ color: "#64748b" }}>User visits from Google</div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Search Impressions</span>
            <span className={styles.statIcon} style={{ color: "#72aee6" }}>👁️</span>
          </div>
          <div className={styles.statValue}>{summary.impressions.toLocaleString()}</div>
          <div className={styles.statTrend} style={{ color: "#64748b" }}>Times URLs appeared in search</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Average CTR</span>
            <span className={styles.statIcon} style={{ color: "#4f46e5" }}>📊</span>
          </div>
          <div className={styles.statValue}>{summary.ctr}%</div>
          <div className={styles.statTrend} style={{ color: "#64748b" }}>Click-through percentage</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Average Position</span>
            <span className={styles.statIcon} style={{ color: "#10b981" }}>🎯</span>
          </div>
          <div className={styles.statValue}>{summary.position}</div>
          <div className={styles.statTrend} style={{ color: "#64748b" }}>Overall keywords ranking</div>
        </div>
      </div>

      {/* SVG Growth Trend Chart */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Organic Search Growth Trend</h2>
          <div style={{ display: "flex", gap: "15px", fontSize: "12px", color: "#646970" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ width: "12px", height: "3px", background: "#2271b1", display: "inline-block" }}></span> Clicks
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ width: "12px", height: "3px", background: "#72aee6", display: "inline-block" }}></span> Impressions
            </span>
          </div>
        </div>
        <div style={{ padding: "24px 20px" }}>
          {dailyTrend.length === 0 ? (
            <p className={styles.empty}>No trend data available for this range</p>
          ) : (
            <div>
              <div style={{ position: "relative", width: "100%" }}>
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
                  {/* Grid Lines */}
                  <line x1={paddingX} y1={paddingY} x2={chartWidth - paddingX} y2={paddingY} stroke="#f1f5f9" strokeWidth="1" />
                  <line x1={paddingX} y1={chartHeight / 2} x2={chartWidth - paddingX} y2={chartHeight / 2} stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1={paddingX} y1={chartHeight - paddingY} x2={chartWidth - paddingX} y2={chartHeight - paddingY} stroke="#e2e8f0" strokeWidth="1" />
                  
                  {/* Impressions Polyline */}
                  <polyline fill="none" stroke="#93c5fd" strokeWidth="2.5" strokeDasharray="3 3" points={pointsImps} />
                  
                  {/* Clicks Polyline */}
                  <polyline fill="none" stroke="#2563eb" strokeWidth="3" points={pointsClicks} />
                </svg>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 40px 0 40px", color: "#64748b", fontSize: "12px" }}>
                <span>{startDateLabel}</span>
                <span>{midDateLabel}</span>
                <span>{endDateLabel}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.secondaryGrid}>
        {/* Top Search Queries (Keywords) */}
        <div className={styles.section} style={{ marginBottom: 0 }}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Top Google Search Queries</h2>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ paddingLeft: "20px" }}>Query Keyword</th>
                  <th style={{ width: 80, textAlign: "right" }}>Clicks</th>
                  <th style={{ width: 100, textAlign: "right" }}>Impressions</th>
                  <th style={{ width: 80, textAlign: "right" }}>Pos</th>
                </tr>
              </thead>
              <tbody>
                {topQueries.length === 0 ? (
                  <tr><td colSpan={4} className={styles.empty}>No query data yet.</td></tr>
                ) : (
                  topQueries.map((q, idx) => (
                    <tr key={idx}>
                      <td style={{ paddingLeft: "20px", fontWeight: "500", color: "#0f172a" }}>{q.query}</td>
                      <td style={{ textAlign: "right" }} className={styles.viewCount}>{q.clicks}</td>
                      <td style={{ textAlign: "right", color: "#64748b" }}>{q.impressions.toLocaleString()}</td>
                      <td style={{ textAlign: "right", color: "#10b981", fontWeight: "600" }}>{q.position}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Visited Pages on Search */}
        <div className={styles.section} style={{ marginBottom: 0 }}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Search Performance by Content</h2>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ paddingLeft: "20px" }}>URL Path</th>
                  <th style={{ width: 80, textAlign: "right" }}>Clicks</th>
                  <th style={{ width: 100, textAlign: "right" }}>Impressions</th>
                  <th style={{ width: 80, textAlign: "right" }}>Pos</th>
                </tr>
              </thead>
              <tbody>
                {topPages.length === 0 ? (
                  <tr><td colSpan={4} className={styles.empty}>No pages data yet.</td></tr>
                ) : (
                  topPages.map((p, idx) => (
                    <tr key={idx}>
                      <td style={{ paddingLeft: "20px", fontSize: "13px" }}>
                        <a href={p.fullUrl} target="_blank" rel="noopener noreferrer" className={styles.postLink} style={{ color: "#2271b1" }}>
                          {p.page === "/" ? "Home Page" : p.page}
                        </a>
                      </td>
                      <td style={{ textAlign: "right" }} className={styles.viewCount}>{p.clicks}</td>
                      <td style={{ textAlign: "right", color: "#64748b" }}>{p.impressions.toLocaleString()}</td>
                      <td style={{ textAlign: "right", color: "#10b981", fontWeight: "600" }}>{p.position}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className={styles.secondaryGrid} style={{ marginTop: "20px" }}>
        {/* Device Breakdown */}
        <div className={styles.section} style={{ marginBottom: 0 }}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Device Breakdown</h2>
          </div>
          <div style={{ padding: "20px 24px" }}>
            {/* Desktop */}
            <div className={styles.sourceItem}>
              <div className={styles.sourceInfo}>
                <div className={styles.sourceLabel}>💻 Desktop</div>
                <span className={styles.sourceCount}>{devices.Desktop} clicks</span>
              </div>
              <div className={styles.progressContainer}>
                <div className={styles.progressBar} style={{ width: `${totalClicks > 0 ? (devices.Desktop / totalClicks) * 100 : 0}%`, background: "#2563eb" }} />
              </div>
            </div>

            {/* Mobile */}
            <div className={styles.sourceItem}>
              <div className={styles.sourceInfo}>
                <div className={styles.sourceLabel}>📱 Mobile</div>
                <span className={styles.sourceCount}>{devices.Mobile} clicks</span>
              </div>
              <div className={styles.progressContainer}>
                <div className={styles.progressBar} style={{ width: `${totalClicks > 0 ? (devices.Mobile / totalClicks) * 100 : 0}%`, background: "#10b981" }} />
              </div>
            </div>

            {/* Tablet */}
            <div className={styles.sourceItem}>
              <div className={styles.sourceInfo}>
                <div className={styles.sourceLabel}>📟 Tablet</div>
                <span className={styles.sourceCount}>{devices.Tablet} clicks</span>
              </div>
              <div className={styles.progressContainer}>
                <div className={styles.progressBar} style={{ width: `${totalClicks > 0 ? (devices.Tablet / totalClicks) * 100 : 0}%`, background: "#f59e0b" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Top Countries by clicks */}
        <div className={styles.section} style={{ marginBottom: 0 }}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Top Countries (Search Traffic)</h2>
          </div>
          <div style={{ padding: "20px 24px" }}>
            {topCountries.length === 0 ? (
              <p className={styles.empty}>No country stats available yet.</p>
            ) : (
              topCountries.map((c) => {
                const totalCountryClicks = topCountries[0]?.clicks || 1;
                return (
                  <div key={c.country} className={styles.sourceItem}>
                    <div className={styles.sourceInfo}>
                      <div className={styles.sourceLabel}>🌍 {c.country}</div>
                      <span className={styles.sourceCount}>{c.clicks} clicks ({c.impressions.toLocaleString()} imps)</span>
                    </div>
                    <div className={styles.progressContainer}>
                      <div className={styles.progressBar} style={{ width: `${(c.clicks / totalCountryClicks) * 100}%`, background: "#6366f1" }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminStudio() {
  return (
    <Suspense fallback={<div className={styles.studioWrap}><div className={styles.header}><h1 className={styles.title}>Google Search Analytics</h1><p>Building analytics client...</p></div></div>}>
      <StudioContent />
    </Suspense>
  );
}
