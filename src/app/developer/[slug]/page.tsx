import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import styles from "./developer.module.css";
import JsonLd from "@/components/JsonLd";
import { AppItem } from "@/types/app";

export const revalidate = 60; // Cache page for 60 seconds

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: apps } = await supabase
    .from("apps")
    .select("developer")
    .eq("developer_slug", slug)
    .limit(1);

  if (!apps || apps.length === 0) {
    return {
      title: "Developer Not Found - Shah Insights",
    };
  }

  const devName = apps[0].developer;
  const title = `All Software & Apps Developed by ${devName} | Shah Insights`;
  const description = `Browse and download clean, verified, and safe software, games, and mobile applications created by ${devName}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function DeveloperAppsPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  // Fetch all apps published under this developer slug
  const { data, error } = await supabase
    .from("apps")
    .select("*")
    .eq("developer_slug", slug)
    .eq("status", "published")
    .order("downloads_count", { ascending: false });

  if (error || !data || data.length === 0) {
    return notFound();
  }

  const apps = data as AppItem[];
  const developerName = apps[0].developer;

  // Breadcrumbs schema setup
  const siteUrl = "https://shahinsights.com";
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Developers",
        "item": `${siteUrl}/developer/${slug}`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": developerName,
        "item": `${siteUrl}/developer/${slug}`,
      },
    ],
  };

  const formatNumber = (num: number = 0) => {
    return new Intl.NumberFormat().format(num);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "windows":
        return "🪟";
      case "android":
        return "🤖";
      case "mac":
        return "🍎";
      case "ios":
        return "📱";
      default:
        return "⚙️";
    }
  };

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <div className={styles.container}>
        {/* Breadcrumbs */}
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span className={styles.separator}>/</span>
          <span className={styles.current}>{developerName} Apps</span>
        </nav>

        {/* Hero Section */}
        <header className={`${styles.hero} glass-effect`}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>🏢 Official Developer Page</div>
            <h1 className={styles.title}>{developerName}</h1>
            <p className={styles.subtitle}>
              List of all clean, verified, and free software download releases developed by {developerName}.
            </p>
            <div className={styles.stats}>
              <span>{apps.length} Applications</span>
              <span className={styles.dot}>•</span>
              <span>
                {formatNumber(apps.reduce((sum, item) => sum + (item.downloads_count || 0), 0))} Total Downloads
              </span>
            </div>
          </div>
        </header>

        {/* Apps Grid */}
        <div className={styles.grid}>
          {apps.map((app) => (
            <Link key={app.id} href={`/apps/${app.slug}`} className={`${styles.card} glass-effect`}>
              <div className={styles.cardHeader}>
                <div className={styles.iconContainer}>
                  {app.icon_url ? (
                    <Image
                      src={app.icon_url}
                      alt={app.title}
                      width={48}
                      height={48}
                      className={styles.appIcon}
                      unoptimized
                    />
                  ) : (
                    <div className={styles.iconPlaceholder}>
                      {app.title.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className={styles.headerInfo}>
                  <h3 className={styles.appTitle}>{app.title}</h3>
                  <div className={styles.metaRow}>
                    <span>{getPlatformIcon(app.platform)} {app.platform.charAt(0).toUpperCase() + app.platform.slice(1)}</span>
                    <span className={styles.bullet}>•</span>
                    <span>{app.license || "Freeware"}</span>
                  </div>
                </div>
              </div>
              <p className={styles.excerpt}>{app.excerpt || "Download official, safe files for this application."}</p>
              <div className={styles.cardFooter}>
                <span className={styles.downloads}>
                  {formatNumber(app.downloads_count || 0)} downloads
                </span>
                <span className={styles.downloadBtn}>Download &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
