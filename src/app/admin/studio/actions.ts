"use server";

import { google } from "googleapis";
import { createClient } from "@/utils/supabase/server";

async function getOauth2Client() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  
  if (!clientId || !clientSecret) {
    throw new Error("Google Client ID or Client Secret is missing in environment variables.");
  }

  const oauth2Client = new google.auth.OAuth2(
    clientId,
    clientSecret,
    "http://localhost:3000/api/auth/google/callback" // Dummy redirect since we are only refreshing the tokens
  );

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("settings")
    .select("value")
    .eq("key", "google_gsc_refresh_token")
    .single();

  if (error || !data?.value) {
    throw new Error("GSC_NOT_CONNECTED");
  }

  oauth2Client.setCredentials({
    refresh_token: data.value,
  });

  return oauth2Client;
}

export async function checkConnection(): Promise<{ connected: boolean; error?: string }> {
  try {
    const oauth2Client = await getOauth2Client();
    const tokens = await oauth2Client.getAccessToken();
    return { connected: !!tokens.token };
  } catch (err: any) {
    return { connected: false, error: err.message };
  }
}

export async function fetchSearchConsoleData(daysRange: number = 30) {
  try {
    const auth = await getOauth2Client();
    const searchconsole = google.searchconsole({
      version: "v1",
      auth,
    });

    const siteUrl = process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL || "https://shahinsights.com/";

    const today = new Date();
    
    // GSC data has a standard 3-day verification and loading delay
    const start = new Date();
    start.setDate(today.getDate() - daysRange - 3);
    
    const end = new Date();
    end.setDate(today.getDate() - 3);

    const formatDate = (date: Date) => date.toISOString().split("T")[0];

    // 1. Fetch Performance Summary
    const summaryResponse = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: formatDate(start),
        endDate: formatDate(end),
      },
    });

    const summaryRow = summaryResponse.data.rows?.[0] || {
      clicks: 0,
      impressions: 0,
      ctr: 0,
      position: 0,
    };

    // 2. Fetch Daily Trend
    const trendResponse = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: formatDate(start),
        endDate: formatDate(end),
        dimensions: ["date"],
        rowLimit: 100,
      },
    });

    const dailyTrend = trendResponse.data.rows?.map(row => ({
      date: row.keys?.[0] || "",
      clicks: row.clicks || 0,
      impressions: row.impressions || 0,
    })).sort((a, b) => a.date.localeCompare(b.date)) || [];

    // 3. Fetch Top Queries (Keywords)
    const queriesResponse = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: formatDate(start),
        endDate: formatDate(end),
        dimensions: ["query"],
        rowLimit: 25,
      },
    });

    const topQueries = queriesResponse.data.rows?.map(row => ({
      query: row.keys?.[0] || "",
      clicks: row.clicks || 0,
      impressions: row.impressions || 0,
      ctr: (row.ctr || 0) * 100, // convert fraction to percentage
      position: Math.round((row.position || 0) * 10) / 10,
    })) || [];

    // 4. Fetch Top Pages
    const pagesResponse = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: formatDate(start),
        endDate: formatDate(end),
        dimensions: ["page"],
        rowLimit: 25,
      },
    });

    // Clean page URLs to relative paths for dashboard display
    const cleanUrl = (url: string) => {
      try {
        const u = new URL(url);
        return u.pathname;
      } catch (e) {
        return url;
      }
    };

    const topPages = pagesResponse.data.rows?.map(row => ({
      page: cleanUrl(row.keys?.[0] || ""),
      fullUrl: row.keys?.[0] || "",
      clicks: row.clicks || 0,
      impressions: row.impressions || 0,
      ctr: (row.ctr || 0) * 100,
      position: Math.round((row.position || 0) * 10) / 10,
    })) || [];

    // 5. Fetch Device Breakdown
    const devicesResponse = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: formatDate(start),
        endDate: formatDate(end),
        dimensions: ["device"],
      },
    });

    const deviceMap = devicesResponse.data.rows?.reduce((acc, row) => {
      const dev = row.keys?.[0] || "Desktop";
      acc[dev] = row.clicks || 0;
      return acc;
    }, {} as Record<string, number>) || { DESKTOP: 0, MOBILE: 0, TABLET: 0 };

    // Standardize device names
    const devices = {
      Desktop: deviceMap.DESKTOP || deviceMap.desktop || deviceMap.Desktop || 0,
      Mobile: deviceMap.MOBILE || deviceMap.mobile || deviceMap.Mobile || 0,
      Tablet: deviceMap.TABLET || deviceMap.tablet || deviceMap.Tablet || 0,
    };

    // 6. Fetch Country Breakdown
    const countriesResponse = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: formatDate(start),
        endDate: formatDate(end),
        dimensions: ["country"],
        rowLimit: 5,
      },
    });

    const topCountries = countriesResponse.data.rows?.map(row => ({
      country: (row.keys?.[0] || "").toUpperCase(),
      clicks: row.clicks || 0,
      impressions: row.impressions || 0,
    })) || [];

    return {
      success: true,
      summary: {
        clicks: summaryRow.clicks || 0,
        impressions: summaryRow.impressions || 0,
        ctr: Math.round((summaryRow.ctr || 0) * 100 * 10) / 10,
        position: Math.round((summaryRow.position || 0) * 10) / 10,
      },
      dailyTrend,
      topQueries,
      topPages,
      devices,
      topCountries,
    };

  } catch (err: any) {
    console.error("GSC Fetch Error:", err);
    return { success: false, error: err.message };
  }
}
