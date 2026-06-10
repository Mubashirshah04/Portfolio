"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

interface TrendItem {
  title: string;
  traffic: string;
  description: string;
  pubDate: string;
  news: {
    title: string;
    snippet: string;
    url: string;
    source: string;
  }[];
}

function cleanXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1") // Strip CDATA tags
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .trim();
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
}

export async function fetchTrendingTopics(countryCode: string): Promise<{ success: boolean; data?: TrendItem[]; error?: string }> {
  try {
    const url = `https://trends.google.com/trending/rss?geo=${countryCode}`;
    const res = await fetch(url, {
      next: { revalidate: 60 },
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "application/rss+xml, application/xml, text/xml, */*",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache"
      }
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch Trends. Status: ${res.status}`);
    }
    const xmlText = await res.text();

    const items: TrendItem[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xmlText)) !== null) {
      const itemContent = match[1];

      const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/);
      const title = titleMatch ? titleMatch[1].trim() : "";

      const trafficMatch =
        itemContent.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/) ||
        itemContent.match(/approx_traffic>([\s\S]*?)<\/approx_traffic>/);
      const traffic = trafficMatch ? trafficMatch[1].trim() : "";

      const descMatch = itemContent.match(/<description>([\s\S]*?)<\/description>/);
      const description = descMatch ? descMatch[1].trim() : "";

      const pubDateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
      const pubDate = pubDateMatch ? pubDateMatch[1].trim() : "";

      const newsItems: { title: string; snippet: string; url: string; source: string }[] = [];
      const newsRegex = /<ht:news_item>([\s\S]*?)<\/ht:news_item>/g;
      let newsMatch;

      while ((newsMatch = newsRegex.exec(itemContent)) !== null) {
        const newsContent = newsMatch[1];

        const nTitleMatch =
          newsContent.match(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/) ||
          newsContent.match(/news_item_title>([\s\S]*?)<\/news_item_title>/);
        const nTitle = nTitleMatch ? nTitleMatch[1].trim() : "";

        const nSnippetMatch =
          newsContent.match(/<ht:news_item_snippet>([\s\S]*?)<\/ht:news_item_snippet>/) ||
          newsContent.match(/news_item_snippet>([\s\S]*?)<\/news_item_snippet>/);
        const nSnippet = nSnippetMatch ? nSnippetMatch[1].trim() : "";

        const nUrlMatch =
          newsContent.match(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/) ||
          newsContent.match(/news_item_url>([\s\S]*?)<\/news_item_url>/);
        const nUrl = nUrlMatch ? nUrlMatch[1].trim() : "";

        const nSourceMatch =
          newsContent.match(/<ht:news_item_source>([\s\S]*?)<\/ht:news_item_source>/) ||
          newsContent.match(/news_item_source>([\s\S]*?)<\/news_item_source>/);
        const nSource = nSourceMatch ? nSourceMatch[1].trim() : "";

        if (nTitle) {
          newsItems.push({
            title: cleanXmlEntities(nTitle),
            snippet: cleanXmlEntities(nSnippet),
            url: cleanXmlEntities(nUrl),
            source: cleanXmlEntities(nSource),
          });
        }
      }

      if (title) {
        items.push({
          title: cleanXmlEntities(title),
          traffic: cleanXmlEntities(traffic),
          description: cleanXmlEntities(description),
          pubDate: cleanXmlEntities(pubDate),
          news: newsItems,
        });
      }
    }

    return { success: true, data: items };
  } catch (error: any) {
    console.error("Trends Fetch Error:", error);
    return { success: false, error: error.message };
  }
}

export async function generateTrendingArticle(
  trendTitle: string,
  traffic: string,
  newsContext: string,
  category: string
): Promise<{ success: boolean; postId?: string; error?: string; title?: string }> {
  try {
    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return { success: false, error: "GOOGLE_AI_API_KEY API Key is missing. Please add it to your environment variables." };
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const prompt = `
      You are a world-class professional copywriter, SEO journalist, and human blogger. 
      Write a highly detailed, professional, and engaging blog post about the trending topic: "${trendTitle}".
      This topic is currently trending with an traffic of ${traffic} searches.
      
      Below is the context and recent news articles related to this topic:
      ${newsContext}

      Writing Instructions (CRITICAL FOR SEO & HUMAN SCORE):
      1. FOCUS KEYWORD DENSITY: The focus keyword is "${trendTitle}". You must include this exact keyword (or a very close grammatical variant) throughout the article with a density of 1.5% to 2.5% (approx. 18 to 28 times for a 1200-word post). Place it in:
         - The main Title.
         - The first paragraph (within the first 100 words).
         - At least one H2 subheading.
         - Naturally scattered throughout the body paragraphs and bullet lists.
      
      2. AI BYPASS & HUMAN TONE (100% HUMAN WRITTEN SCORE):
         - Use "Burstiness": Vary sentence lengths drastically. Follow a long complex sentence (20+ words) with a very short, punchy sentence (4-8 words). This mimics natural human cadence.
         - Use "Perplexity": Use diverse, idiomatic vocabulary and conversational phrases (e.g., "let's be honest", "here is the real story", "what this means for you").
         - Use active voice and common contractions (e.g., "it's", "you'll", "don't", "we've", "can't").
         - DO NOT write robotic transitions or paragraph starters (e.g. "Firstly", "Secondly", "Additionally", "Moreover", "Furthermore", "Lastly"). Start paragraphs with direct statements or questions.
         - DO NOT use typical AI clichés: "delve", "testament", "beacon", "tapestry", "in conclusion", "to sum up", "it is important to note", "look no further".
         - DO NOT write a boring summary conclusion. End with a bold forward-looking prediction, action step, or takeaway.
         - Get straight to the point in the first sentence. Avoid generic intros like "In today's digital world..." or "With the rapid advancement of...".

      3. STRUCTURE:
         - Write a comprehensive post (around 1000 - 1500 words).
         - Organize the article with clear H2 and H3 tags. Add bullet points and lists to break down complex concepts.
         - Include an "FAQ" section at the end answering common questions about this trend.
         - Insert 2 relevant high-quality images inside the article content. Place them between paragraphs contextually using this EXACT HTML tag structure:
           <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800" alt="related news image" class="wp-editor-image aligncenter" style="max-width:100%; height:auto; border-radius:8px; margin: 20px auto; display:block;" />
           (Choose a realistic, high-quality, existing Unsplash image URL pattern. For example, use photo IDs like:
           - News/Politics: 1504711434969-e33886168f5c
           - Technology/AI: 1518770660439-4636190af475
           - Finance/Earning: 1611162617474-5b21e879e113
           - General/Social: 1486406146926-c627a92ad1ab)

      4. Output format must be a raw JSON structure matching this format. Do NOT wrap it in markdown backticks or write any other text besides the JSON:
      {
        "title": "A highly engaging SEO-optimized headline (containing the keyword)",
        "contentMarkdown": "The full blog post content in Markdown format, with H2/H3 headers as ## and ###, bold text as **, lists, and the HTML <img> tags placed naturally between paragraphs",
        "excerpt": "A compelling 2-line SEO meta description for the blog post (max 160 characters)",
        "focus_keyword": "${trendTitle}",
        "meta_description": "Meta description (max 160 characters)"
      }
    `;

    let responseText = "";
    try {
      const result = await model.generateContent(prompt);
      responseText = result.response.text().trim();
    } catch (geminiError: any) {
      console.warn("Gemini service failed or overloaded. Falling back to AgentRouter (DeepSeek)...", geminiError);
      try {
        responseText = await generateWithAgentRouter(prompt);
      } catch (routerError: any) {
        console.error("AgentRouter fallback failed too:", routerError);
        throw new Error(`Both Gemini and AgentRouter failed. Gemini Error: ${geminiError.message}. AgentRouter Error: ${routerError.message}`);
      }
    }
    
    // Clean response if AI wraps it in ```json ... ```
    let cleanJson = responseText;
    if (cleanJson.startsWith("```")) {
      cleanJson = cleanJson.replace(/^```json\s*/i, "").replace(/```\s*$/g, "").trim();
    }

    const generated = JSON.parse(cleanJson);
    
    // Create final slug
    const finalSlug = slugify(generated.title) + "-" + Math.floor(Math.random() * 1000);
    
    // Find category theme / set tags
    const tags = [trendTitle.toLowerCase(), "trending", category.toLowerCase()];

    // Generate a default featured image related to the topic
    const defaultFeatured = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop";

    const postData = {
      title: generated.title,
      slug: finalSlug,
      content: generated.contentMarkdown,
      excerpt: generated.excerpt || generated.meta_description || "",
      featured_image: defaultFeatured,
      category: category,
      tags: tags,
      status: "draft", // Always draft as requested
      author_id: user?.id || null,
      focus_keyword: generated.focus_keyword || trendTitle,
      seo_title: generated.title,
      meta_description: generated.meta_description || generated.excerpt || "",
      published_at: null,
      updated_at: new Date().toISOString(),
      created_at: new Date().toISOString()
    };

    const { data, error } = await supabase.from("posts").insert(postData).select("id").single();

    if (error) {
      console.error("Database Insert Error:", error);
      return { success: false, error: error.message };
    }

    revalidatePath("/admin/posts");
    return { success: true, postId: data.id, title: generated.title };

  } catch (error: any) {
    console.error("AI Writer Error:", error);
    return { success: false, error: error.message };
  }
}

async function generateWithAgentRouter(prompt: string): Promise<string> {
  const agentRouterKey = process.env.AGENT_ROUTER_API_KEY;
  if (!agentRouterKey) {
    throw new Error("AGENT_ROUTER_API_KEY is missing. Please add it to your environment variables.");
  }
  const url = "https://agentrouter.org/v1/chat/completions";

  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${agentRouterKey.trim()}`
      },
      body: JSON.stringify({
        model: "deepseek-v4-flash",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      })
    });
  } catch (fetchError: any) {
    throw new Error(`Failed to connect to AgentRouter: ${fetchError.message}`);
  }

  const contentType = res.headers.get("content-type") || "";
  const rawText = await res.text();

  if (!res.ok) {
    if (contentType.includes("application/json")) {
      try {
        const errJson = JSON.parse(rawText);
        const errMsg = errJson.error?.message || errJson.message || "Unknown API error";
        throw new Error(`AgentRouter error (${res.status}): ${errMsg}`);
      } catch (pErr) {
        // Fallthrough if parsing fails
      }
    }
    throw new Error(`AgentRouter request failed with status ${res.status}: ${rawText.slice(0, 150)}`);
  }

  if (!contentType.includes("application/json")) {
    throw new Error(`AgentRouter returned an HTML/non-JSON response. Status: ${res.status}. Preview: ${rawText.slice(0, 150)}`);
  }

  let data;
  try {
    data = JSON.parse(rawText);
  } catch (err: any) {
    throw new Error(`Failed to parse AgentRouter JSON response. Preview: ${rawText.slice(0, 150)}`);
  }

  const text = data.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("No content returned from AgentRouter. Please verify your account balance and API key status.");
  }
  return text.trim();
}
