import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Since this runs server-side, load Supabase Admin or standard client with Service Role / Anon key
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

interface NewTrendDetail {
  title: string;
  traffic: string;
  snippet: string;
  geo: string;
}

function cleanXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .trim();
}

// Consolidates all trends into a single digest email notification
async function sendEmailNotification(newlyDetected: NewTrendDetail[]) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("Skipping email alert: RESEND_API_KEY is not defined in environment variables.");
    return;
  }

  const count = newlyDetected.length;
  if (count === 0) return;

  const first = newlyDetected[0];
  const subject = count === 1 
    ? `🔥 New Trend [${first.geo}]: ${first.title}`
    : `🔥 ${count} New Trends: ${first.title} & more`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey.trim()}`
      },
      body: JSON.stringify({
        from: "Shah Insights Trends <onboarding@resend.dev>", // Resend sandbox default domain
        to: "mobiletesting736@gmail.com", // Admin mail from metadata / config
        subject: subject,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px;">
            <h2 style="color: #ef4444; margin-top: 0; text-align: center; border-bottom: 2px solid #ef4444; padding-bottom: 10px;">
              🔥 Viral Trend Digest Alert
            </h2>
            <p style="text-align: center; color: #64748b; font-size: 14px; margin-bottom: 20px;">
              The system detected ${count} new trending topic(s) with high search volume:
            </p>
            
            ${newlyDetected.map(item => `
              <div style="background: #f8fafc; border-left: 4px solid #3b82f6; padding: 15px; margin: 15px 0; border-radius: 6px; border-right: 1px solid #e2e8f0; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0;">
                <div style="margin-bottom: 8px;">
                  <span style="background: #dbeafe; color: #1e40af; font-size: 11px; font-weight: bold; padding: 3px 8px; border-radius: 9999px; display: inline-block; margin-right: 10px;">
                    Region: ${item.geo}
                  </span>
                  <span style="font-size: 12px; color: #64748b; font-weight: bold; display: inline-block;">
                    🔥 ${item.traffic}+ searches
                  </span>
                </div>
                <h3 style="margin: 5px 0 10px 0; color: #0f172a; font-size: 16px;">${item.title}</h3>
                ${item.snippet ? `<p style="margin: 0 0 12px 0; font-size: 13px; font-style: italic; color: #475569;">"${item.snippet}"</p>` : ""}
                <a href="https://shahinsights.com/admin/ai-writer?topic=${encodeURIComponent(item.title)}" 
                   style="display: inline-block; background: #3b82f6; color: white; padding: 8px 16px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 12px;">
                  ⚡ Auto-Write Article Now
                </a>
              </div>
            `).join("")}

            <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;" />
            <p style="font-size: 11px; color: #94a3b8; text-align: center; margin: 0;">
              This is an automated trend alert digest from Shah Insights Portal.
            </p>
          </div>
        `
      })
    });

    if (res.ok) {
      console.log(`Email digest sent successfully containing ${count} trends.`);
    } else {
      const err = await res.text();
      console.error("Resend API error:", err);
    }
  } catch (error) {
    console.error("Failed to send email digest:", error);
  }
}

export async function GET() {
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Supabase environment variables missing." }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const geos = ["PK", "IN", "US", "GB"];
    const detectedTrends: { title: string; traffic: string; snippet: string; geo: string }[] = [];

    // 1. Fetch Google Trends RSS feed for all regions
    for (const geo of geos) {
      const trendsUrl = `https://trends.google.com/trending/rss?geo=${geo}`;
      try {
        const res = await fetch(trendsUrl, {
          cache: "no-store",
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
          }
        });

        if (!res.ok) {
          console.warn(`Google Trends RSS fetch failed for geo ${geo} with status ${res.status}`);
          continue;
        }

        const xmlText = await res.text();
        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;
        let geoCount = 0;

        while ((match = itemRegex.exec(xmlText)) !== null && geoCount < 10) { // Check top 10 trends for each country
          const itemContent = match[1];

          const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/);
          const title = titleMatch ? cleanXmlEntities(titleMatch[1]) : "";

          const trafficMatch =
            itemContent.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/) ||
            itemContent.match(/approx_traffic>([\s\S]*?)<\/approx_traffic>/);
          const traffic = trafficMatch ? cleanXmlEntities(trafficMatch[1]) : "";

          const snippetMatch = itemContent.match(/<ht:news_item_snippet>([\s\S]*?)<\/ht:news_item_snippet>/) ||
                               itemContent.match(/news_item_snippet>([\s\S]*?)<\/news_item_snippet>/);
          const snippet = snippetMatch ? cleanXmlEntities(snippetMatch[1]) : "";

          if (title) {
            // Avoid duplicate additions in the same scan loop
            if (!detectedTrends.some(t => t.title.toLowerCase() === title.toLowerCase())) {
              detectedTrends.push({ title, traffic, snippet, geo });
              geoCount++;
            }
          }
        }
      } catch (err) {
        console.error(`Failed to scan trends for geo ${geo}:`, err);
      }
    }

    console.log(`Detected ${detectedTrends.length} total trending topics from PK, IN, US, GB.`);

    // 2. Process each trend to find new ones
    let newTrendsCount = 0;
    const newlyDetected: NewTrendDetail[] = [];

    for (const trend of detectedTrends) {
      // Check if already in seen_trends
      const { data: seen } = await supabase
        .from("seen_trends")
        .select("id")
        .eq("title", trend.title)
        .maybeSingle();

      if (!seen) {
        console.log(`🔥 NEW TREND DETECTED [${trend.geo}]: ${trend.title} (${trend.traffic} searches)`);

        // A. Insert into seen_trends
        await supabase.from("seen_trends").insert({ title: trend.title });

        // B. Insert into notifications table
        await supabase.from("notifications").insert({
          title: `🔥 Trend [${trend.geo}]: ${trend.title}`,
          message: `Topic is trending in ${trend.geo} with over ${trend.traffic} searches. Write an article now!`,
          type: "trend",
          link: `/admin/ai-writer?topic=${encodeURIComponent(trend.title)}`
        });

        newlyDetected.push({
          title: trend.title,
          traffic: trend.traffic,
          snippet: trend.snippet,
          geo: trend.geo
        });

        newTrendsCount++;
      }
    }

    // C. Trigger a single consolidated Resend Email Notification
    if (newlyDetected.length > 0) {
      await sendEmailNotification(newlyDetected);
    }

    return NextResponse.json({
      success: true,
      scannedCount: detectedTrends.length,
      newTrendsDetected: newTrendsCount
    });

  } catch (error: any) {
    console.error("Trends Cron Job Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
