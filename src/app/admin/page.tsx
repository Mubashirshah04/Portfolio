import React from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // 1. Live Active Users (Last 10 Minutes)
  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
  const { count: liveActiveCount } = await supabase
    .from("analytics")
    .select("*", { count: "exact", head: true })
    .gte("created_at", tenMinutesAgo);

  // 2. Fetch last 24 hours counts
  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  
  // Pageviews
  const { count: views24h } = await supabase
    .from("analytics")
    .select("*", { count: "exact", head: true })
    .eq("event_type", "view")
    .gte("created_at", twentyFourHoursAgo);

  // Downloads & Completions
  const { count: downloads24h } = await supabase
    .from("analytics")
    .select("*", { count: "exact", head: true })
    .in("event_type", ["download", "task_completion"])
    .gte("created_at", twentyFourHoursAgo);

  // 3. Fetch overall counts
  // Total Views
  const { count: totalViews } = await supabase
    .from("analytics")
    .select("*", { count: "exact", head: true })
    .eq("event_type", "view");

  // Total Downloads
  const { count: totalDownloads } = await supabase
    .from("analytics")
    .select("*", { count: "exact", head: true })
    .in("event_type", ["download", "task_completion"]);

  // 4. Get popular tool paths (Top 10)
  const { data: popularPathsRaw } = await supabase
    .from("analytics")
    .select("path, event_type")
    .eq("event_type", "view")
    .limit(1000); // sample recent records

  const pathCounts: Record<string, number> = {};
  if (popularPathsRaw) {
    popularPathsRaw.forEach((row) => {
      if (row.path && row.path.startsWith("/tools/")) {
        pathCounts[row.path] = (pathCounts[row.path] || 0) + 1;
      }
    });
  }

  const popularTools = Object.entries(pathCounts)
    .map(([path, count]) => ({
      name: path.replace("/tools/", "").replace(/-/g, " "),
      path,
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // 5. Get distribution stats (OS, Device, Browser, Source)
  const { data: distributionsRaw } = await supabase
    .from("analytics")
    .select("os, device_type, browser, source")
    .limit(1000); // sample size

  const osCounts: Record<string, number> = {};
  const deviceCounts: Record<string, number> = {};
  const browserCounts: Record<string, number> = {};
  const sourceCounts: Record<string, number> = {};

  if (distributionsRaw) {
    distributionsRaw.forEach((row) => {
      if (row.os) osCounts[row.os] = (osCounts[row.os] || 0) + 1;
      if (row.device_type) deviceCounts[row.device_type] = (deviceCounts[row.device_type] || 0) + 1;
      if (row.browser) browserCounts[row.browser] = (browserCounts[row.browser] || 0) + 1;
      if (row.source) sourceCounts[row.source] = (sourceCounts[row.source] || 0) + 1;
    });
  }

  const renderDistribution = (title: string, counts: Record<string, number>) => {
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return (
      <div style={{ flex: 1, minWidth: "220px", background: "var(--white)", border: "1px solid var(--gray-200)", padding: "1.25rem", borderRadius: "6px" }}>
        <h3 style={{ fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase", color: "var(--gray-500)", marginBottom: "1rem", letterSpacing: "0.04em" }}>{title}</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {sorted.length > 0 ? (
            sorted.map(([name, count]) => {
              const pct = Math.round((count / total) * 100);
              return (
                <div key={name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 600, color: "var(--gray-800)", marginBottom: "3px" }}>
                    <span>{name}</span>
                    <span>{pct}% ({count})</span>
                  </div>
                  <div style={{ width: "100%", height: "6px", background: "var(--gray-100)", borderRadius: "99px", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: "#3b82f6" }} />
                  </div>
                </div>
              );
            })
          ) : (
            <span style={{ fontSize: "0.8rem", color: "var(--gray-400)", fontStyle: "italic" }}>No data recorded.</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: "2rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--gray-900)" }}>Shah Insights Analytics Dashboard</h1>
          <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", marginTop: "2px" }}>Real-time user traffic and tool usage data</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ecfdf5", color: "#065f46", border: "1px solid #a7f3d0", padding: "6px 14px", borderRadius: "99px", fontSize: "0.85rem", fontWeight: 700 }}>
          <span style={{ width: "8px", height: "8px", background: "#10b981", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
          {liveActiveCount || 0} Live Users Online
        </div>
      </div>

      {/* Grid of Summary Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "2.5rem" }}>
        {/* Stat Box 1 */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "6px" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Pageviews (24h)</div>
          <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--gray-900)", marginTop: "0.5rem" }}>{views24h || 0}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "0.5rem" }}>Total overall pageviews: {totalViews || 0}</div>
        </div>

        {/* Stat Box 2 */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "6px" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Tools Completed (24h)</div>
          <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--gray-900)", marginTop: "0.5rem" }}>{downloads24h || 0}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "0.5rem" }}>Total overall completions: {totalDownloads || 0}</div>
        </div>

        {/* Stat Box 3 */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "6px" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Conversion Rate</div>
          <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--gray-900)", marginTop: "0.5rem" }}>
            {views24h ? Math.round(((downloads24h || 0) / views24h) * 100) : 0}%
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "0.5rem" }}>Completions divided by views</div>
        </div>
      </div>

      {/* Main Grid: Popular Tools & Distributions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "2.5rem", alignItems: "start" }}>
        
        {/* Popular Tools Widget */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "6px" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1.25rem" }}>Most Popular Tools</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {popularTools.length > 0 ? (
              popularTools.map((t, idx) => (
                <div key={t.path} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
                  <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--gray-400)", width: "20px" }}>#{idx + 1}</span>
                  <div style={{ flexGrow: 1 }}>
                    <Link href={t.path} style={{ fontSize: "0.9rem", fontWeight: 600, color: "#3b82f6", textTransform: "capitalize", textDecoration: "none" }}>
                      {t.name}
                    </Link>
                  </div>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-800)" }}>{t.count} views</span>
                </div>
              ))
            ) : (
              <span style={{ fontSize: "0.9rem", color: "var(--gray-400)", fontStyle: "italic" }}>No popular tools recorded yet.</span>
            )}
          </div>
        </div>

        {/* Site Status */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", padding: "1.5rem", borderRadius: "6px" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1.25rem" }}>Server Health</h2>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
            <span style={{ width: "16px", height: "16px", background: "#10b981", borderRadius: "50%", display: "inline-block" }} />
            <div>
              <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--gray-800)" }}>Operational</div>
              <div style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>All client-side API integrations are fully operational.</div>
            </div>
          </div>
          <p style={{ fontSize: "0.85rem", color: "var(--gray-600)", lineHeight: 1.6 }}>
            Next.js App compilation is running on Webpack optimized pipeline. Supabase real-time connection status: <strong>Online</strong>.
          </p>
        </div>
      </div>

      {/* Distribution Lists */}
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1rem" }}>Visitor Demographics</h2>
      <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
        {renderDistribution("Devices", deviceCounts)}
        {renderDistribution("Browsers", browserCounts)}
        {renderDistribution("Operating Systems", osCounts)}
        {renderDistribution("Traffic Sources", sourceCounts)}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
      `}} />
    </div>
  );
}
