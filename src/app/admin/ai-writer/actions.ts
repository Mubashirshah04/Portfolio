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

function escapeJsonStringLiterals(jsonStr: string): string {
  let inString = false;
  let escaped = false;
  let result = "";

  for (let i = 0; i < jsonStr.length; i++) {
    const char = jsonStr[i];

    if (char === '"' && !escaped) {
      inString = !inString;
    }

    if (inString) {
      const code = char.charCodeAt(0);
      if (code < 32) {
        if (char === "\n") {
          result += "\\n";
        } else if (char === "\r") {
          result += "\\r";
        } else if (char === "\t") {
          result += "\\t";
        } else if (char === "\b") {
          result += "\\b";
        } else if (char === "\f") {
          result += "\\f";
        } else {
          const hex = code.toString(16).padStart(4, "0");
          result += `\\u${hex}`;
        }
      } else {
        result += char;
      }
    } else {
      result += char;
    }

    if (char === '\\' && !escaped) {
      escaped = true;
    } else {
      escaped = false;
    }
  }

  return result;
}

function extractKeyWithRegex(jsonStr: string, key: string): string | null {
  const regex = new RegExp(`"${key}"\\s*:\\s*"([\\s\\S]*?)"(?=\\s*,\\s*"|\\s*\\}|\\s*$)`, "i");
  const match = jsonStr.match(regex);
  if (match) {
    return match[1];
  }
  return null;
}

function unescapeString(str: string): string {
  return str.replace(/\\(u[0-9a-fA-F]{4}|[^u])/g, (match, p1) => {
    if (p1.startsWith("u")) {
      return String.fromCharCode(parseInt(p1.slice(1), 16));
    }
    switch (p1) {
      case "n": return "\n";
      case "r": return "\r";
      case "t": return "\t";
      case "b": return "\b";
      case "f": return "\f";
      case '"': return '"';
      case "'": return "'";
      case "\\": return "\\";
      case "/": return "/";
      default: return p1;
    }
  });
}

function getLoremFlickrTag(query: string): string {
  const q = query.toLowerCase();
  
  if (q.includes("cricket")) return "cricket";
  if (q.includes("football") || q.includes("soccer") || q.includes("fifa")) return "soccer";
  if (q.includes("scholarship") || q.includes("scheme") || q.includes("hec") || q.includes("ehsaas") || q.includes("education")) return "education";
  if (q.includes("money") || q.includes("earn") || q.includes("fiverr") || q.includes("pinterest") || q.includes("job") || q.includes("finance") || q.includes("crypto") || q.includes("invest")) return "finance";
  if (q.includes("ai") || q.includes("claude") || q.includes("chatgpt") || q.includes("bot") || q.includes("software") || q.includes("tech") || q.includes("tool") || q.includes("app") || q.includes("creator") || q.includes("youtube")) return "technology";
  if (q.includes("mobile") || q.includes("phone") || q.includes("iphone") || q.includes("android")) return "smartphone";
  if (q.includes("politics") || q.includes("government") || q.includes("budget") || q.includes("election")) return "politics";
  if (q.includes("news") || q.includes("update")) return "news";
  if (q.includes("travel") || q.includes("city") || q.includes("airport")) return "travel";
  
  // Fallback to the first word longer than 3 characters
  const words = q.replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(w => w.length > 3);
  return words[0] || "general";
}

async function getDynamicUnsplashImage(query: string): Promise<string> {
  const fallbackIds = [
    "photo-1504711434969-e33886168f5c",
    "photo-1495020689067-958852a6565d",
    "photo-1518770660439-4636190af475",
    "photo-1451187580459-43490279c0fa",
    "photo-1488590528505-98d2b5aba04b",
    "photo-1486406146926-c627a92ad1ab",
    "photo-1454165804606-c3d57bc86b40",
    "photo-1460925895917-afdab827c52f",
    "photo-1611162617474-5b21e879e113",
    "photo-1590283603385-17ffb3a7f29f",
    "photo-1526304640581-d334cdbbf45e",
    "photo-1498050108023-c5249f4df085",
    "photo-1506744038136-46273834b3fb",
    "photo-1470071459604-3b5ec3a7fe05",
    "photo-1447752875215-b2761acb3c5d",
    "photo-1472214222541-d510753a4707",
    "photo-1501854140801-50d01698950b",
    "photo-1461749280684-dccba630e2f6",
    "photo-1485827404703-89b55fcc595e",
    "photo-1531297484001-80022131f5a1"
  ];

  try {
    const searchUrl = `https://unsplash.com/s/photos/${encodeURIComponent(query)}`;
    const res = await fetch(searchUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    
    if (res.ok) {
      const html = await res.text();
      const matches: string[] = [];
      const regex = /https:\/\/images\.unsplash\.com\/(photo-[a-zA-Z0-9-]+)/g;
      let match;
      while ((match = regex.exec(html)) !== null) {
        const photoId = match[1];
        if (!matches.includes(photoId)) {
          matches.push(photoId);
        }
      }

      if (matches.length > 0) {
        const index = Math.floor(Math.random() * Math.min(matches.length, 10));
        return `https://images.unsplash.com/${matches[index]}`;
      }
    }
  } catch (e) {
    console.warn("Failed to scrape Unsplash search image:", e);
  }

  // Fallback to LoremFlickr based on a simplified single tag (rate-limit free and avoids cats)
  const tag = getLoremFlickrTag(query);
  console.log(`Unsplash failed, fetching fallback image via LoremFlickr for [${query}] using tag [${tag}]`);
  return `https://loremflickr.com/800/500/${tag}`;
}

async function replaceImagesInMarkdown(content: string, trendTitle: string): Promise<string> {
  let updatedContent = content;

  const placeholderRegex = /\[IMAGE_PLACEHOLDER:\s*([^\]]+)\]/g;
  let match;
  const placeholders: { full: string; keyword: string }[] = [];

  while ((match = placeholderRegex.exec(content)) !== null) {
    placeholders.push({ full: match[0], keyword: match[1].trim() });
  }

  for (const p of placeholders) {
    const imgUrl = await getDynamicUnsplashImage(p.keyword);
    const optimizedUrl = `${imgUrl}?q=80&w=800&auto=format&fit=crop`;
    updatedContent = updatedContent.split(p.full).join(optimizedUrl);
  }

  const defaultPhotoIds = [
    "photo-1504711434969-e33886168f5c",
    "photo-1518770660439-4636190af475",
    "photo-1611162617474-5b21e879e113",
    "photo-1486406146926-c627a92ad1ab"
  ];

  for (const id of defaultPhotoIds) {
    if (updatedContent.includes(id)) {
      const newImgUrl = await getDynamicUnsplashImage(trendTitle);
      const optimizedUrl = `${newImgUrl}?q=80&w=800&auto=format&fit=crop`;
      const regex = new RegExp(`https:\\/\\/images\\.unsplash\\.com\\/${id}[^"\\s]*`, "g");
      updatedContent = updatedContent.replace(regex, optimizedUrl);
    }
  }

  return updatedContent;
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
         - Insert 2 relevant high-quality images inside the article content. Place them between paragraphs contextually using this EXACT HTML tag structure, replacing the descriptive search keywords with relevant ones (e.g. "finance", "mobile gaming", "politics", "smartphone" based on the topic):
           <img src="[IMAGE_PLACEHOLDER: descriptive search keywords]" alt="descriptive alt text" class="wp-editor-image aligncenter" style="max-width:100%; height:auto; border-radius:8px; margin: 20px auto; display:block;" />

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
    const errors: string[] = [];

    // 1. Try Gemini
    try {
      const result = await model.generateContent(prompt);
      responseText = result.response.text().trim();
    } catch (geminiError: any) {
      console.warn("Gemini service failed or overloaded. Trying Groq fallback...", geminiError.message);
      errors.push(`Gemini: ${geminiError.message}`);

      // 2. Try Groq (Llama Models)
      try {
        responseText = await generateWithGroq(prompt);
      } catch (groqError: any) {
        console.warn("Groq fallback failed. Trying OpenRouter fallback...", groqError.message);
        errors.push(`Groq: ${groqError.message}`);

        // 3. Try OpenRouter (Free Models)
        try {
          responseText = await generateWithOpenRouter(prompt);
        } catch (openRouterError: any) {
          console.warn("OpenRouter fallback failed. Trying AgentRouter fallback...", openRouterError.message);
          errors.push(`OpenRouter: ${openRouterError.message}`);

          // 4. Try AgentRouter (Last Resort)
          try {
            responseText = await generateWithAgentRouter(prompt);
          } catch (routerError: any) {
            console.error("All AI writing services failed.");
            errors.push(`AgentRouter: ${routerError.message}`);
            throw new Error(`All AI platforms failed to generate the article. Details:\n\n` + errors.map((e, i) => `${i + 1}. ${e}`).join("\n"));
          }
        }
      }
    }
    
    // Robustly extract JSON block from markdown codeblocks or surrounding conversational text
    let cleanJson = responseText.trim();
    const codeBlockMatch = cleanJson.match(/```json\s*([\s\S]*?)\s*```/i) || cleanJson.match(/```\s*([\s\S]*?)\s*```/i);
    if (codeBlockMatch) {
      cleanJson = codeBlockMatch[1].trim();
    } else {
      const startIdx = cleanJson.indexOf("{");
      const endIdx = cleanJson.lastIndexOf("}");
      if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
        cleanJson = cleanJson.substring(startIdx, endIdx + 1);
      }
    }

    // Escape raw control characters inside string literals (e.g., literal newlines/tabs inside markdown contents)
    const escapedJson = escapeJsonStringLiterals(cleanJson);

    let generated;
    try {
      generated = JSON.parse(escapedJson);
    } catch (parseError: any) {
      console.warn("Standard JSON parse failed, attempting robust regex-based extraction...", parseError.message);
      
      const title = extractKeyWithRegex(cleanJson, "title");
      const contentMarkdown = extractKeyWithRegex(cleanJson, "contentMarkdown");
      const excerpt = extractKeyWithRegex(cleanJson, "excerpt");
      const focus_keyword = extractKeyWithRegex(cleanJson, "focus_keyword");
      const meta_description = extractKeyWithRegex(cleanJson, "meta_description");

      if (title && contentMarkdown) {
        generated = {
          title: unescapeString(title),
          contentMarkdown: unescapeString(contentMarkdown),
          excerpt: excerpt ? unescapeString(excerpt) : "",
          focus_keyword: focus_keyword ? unescapeString(focus_keyword) : trendTitle,
          meta_description: meta_description ? unescapeString(meta_description) : ""
        };
      } else {
        console.error("JSON Parse Error. Cleaned JSON:", escapedJson);
        throw new Error(`Failed to parse AI response. Error: ${parseError.message}. Preview: ${escapedJson.slice(0, 250)}`);
      }
    }
    
    // Create final slug
    const finalSlug = slugify(generated.title) + "-" + Math.floor(Math.random() * 1000);
    
    // Find category theme / set tags
    const tags = [trendTitle.toLowerCase(), "trending", category.toLowerCase()];

    // Generate AI featured image in pro YouTube thumbnail style
    const thumbnailPrompt = `High CTR professional YouTube thumbnail style graphic for: "${trendTitle}". Bold text title overlay, vibrant eye-catching colors, dynamic composition, premium graphic design, high contrast, 3d elements, cinematic lighting, 8k resolution, trending on ArtStation.`;
    const cleanPrompt = thumbnailPrompt.replace(/[^a-zA-Z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
    let defaultFeatured = `https://image.pollinations.ai/prompt/${cleanPrompt}?width=1280&height=720&nologo=true`;

    try {
      console.log("Checking if Pollinations AI is available for featured image...");
      // Check if Pollinations AI is available (status 200)
      const checkRes = await fetch(defaultFeatured, { 
        method: "GET",
        headers: { "User-Agent": "Mozilla/5.0" }
      });
      if (checkRes.status !== 200) {
        throw new Error(`Pollinations AI returned status ${checkRes.status}`);
      }
      console.log("Pollinations AI image loaded successfully!");
    } catch (e: any) {
      const tag = getLoremFlickrTag(trendTitle);
      console.warn(`Pollinations AI is rate-limited or failed, falling back to LoremFlickr for featured image [${trendTitle}] using tag [${tag}]:`, e.message);
      defaultFeatured = `https://loremflickr.com/1280/720/${tag}`;
    }
    const finalContent = await replaceImagesInMarkdown(generated.contentMarkdown, trendTitle);

    const postData = {
      title: generated.title,
      slug: finalSlug,
      content: finalContent,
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

  const models = [
    "deepseek-v4-pro",
    "deepseek-v4-flash",
    "glm-5.1",
    "claude-opus-4-6"
  ];

  const errors: string[] = [];

  for (const model of models) {
    try {
      console.log(`Attempting fallback using AgentRouter model: ${model}...`);
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${agentRouterKey.trim()}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: "user",
              content: prompt
            }
          ]
        })
      });

      const contentType = res.headers.get("content-type") || "";
      const rawText = await res.text();

      if (!res.ok) {
        if (contentType.includes("application/json")) {
          try {
            const errJson = JSON.parse(rawText);
            const errMsg = errJson.error?.message || errJson.message || "Unknown API error";
            throw new Error(`(${res.status}): ${errMsg}`);
          } catch (pErr) {
            // Fallthrough
          }
        }
        throw new Error(`request failed with status ${res.status}`);
      }

      if (!contentType.includes("application/json")) {
        throw new Error("returned an HTML/non-JSON response.");
      }

      let data;
      try {
        data = JSON.parse(rawText);
      } catch (err: any) {
        throw new Error("returned invalid JSON payload.");
      }

      const text = data.choices?.[0]?.message?.content;
      if (!text) {
        throw new Error("returned empty content choices.");
      }

      console.log(`Successfully generated article using AgentRouter model: ${model}`);
      return text.trim();

    } catch (modelError: any) {
      console.warn(`AgentRouter model ${model} failed:`, modelError.message);
      errors.push(`${model} -> ${modelError.message}`);
    }
  }

  throw new Error(`All fallback AgentRouter models failed. Details:\n- ${errors.join("\n- ")}`);
}

async function generateWithGroq(prompt: string): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing from environment variables.");
  }
  const url = "https://api.groq.com/openai/v1/chat/completions";

  const models = [
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant",
    "mixtral-8x7b-32768"
  ];

  const errors: string[] = [];

  for (const model of models) {
    try {
      console.log(`Attempting generation with Groq model: ${model}...`);
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey.trim()}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: "user",
              content: prompt
            }
          ]
        })
      });

      const contentType = res.headers.get("content-type") || "";
      const rawText = await res.text();

      if (!res.ok) {
        if (contentType.includes("application/json")) {
          try {
            const errJson = JSON.parse(rawText);
            const errMsg = errJson.error?.message || errJson.message || "Unknown error";
            throw new Error(`(${res.status}): ${errMsg}`);
          } catch (e) {}
        }
        throw new Error(`request failed with status ${res.status}`);
      }

      if (!contentType.includes("application/json")) {
        throw new Error("returned HTML/non-JSON.");
      }

      let data;
      try {
        data = JSON.parse(rawText);
      } catch (err: any) {
        throw new Error("returned invalid JSON.");
      }

      const text = data.choices?.[0]?.message?.content;
      if (!text) {
        throw new Error("returned empty content.");
      }

      console.log(`Successfully generated article with Groq model: ${model}`);
      return text.trim();
    } catch (err: any) {
      console.warn(`Groq model ${model} failed:`, err.message);
      errors.push(`${model} -> ${err.message}`);
    }
  }

  throw new Error(`All Groq models failed. Details:\n- ${errors.join("\n- ")}`);
}

async function generateWithOpenRouter(prompt: string): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is missing from environment variables.");
  }
  const url = "https://openrouter.ai/api/v1/chat/completions";

  const models = [
    "google/gemma-2-9b-it:free",
    "meta-llama/llama-3-8b-instruct:free",
    "mistralai/mistral-7b-instruct:free"
  ];

  const errors: string[] = [];

  for (const model of models) {
    try {
      console.log(`Attempting generation with OpenRouter model: ${model}...`);
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey.trim()}`,
          "HTTP-Referer": "https://shahinsights.com",
          "X-Title": "Shah Insights Blog Writer"
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: "user",
              content: prompt
            }
          ]
        })
      });

      const contentType = res.headers.get("content-type") || "";
      const rawText = await res.text();

      if (!res.ok) {
        if (contentType.includes("application/json")) {
          try {
            const errJson = JSON.parse(rawText);
            const errMsg = errJson.error?.message || errJson.message || "Unknown error";
            throw new Error(`(${res.status}): ${errMsg}`);
          } catch (e) {}
        }
        throw new Error(`failed with status ${res.status}`);
      }

      if (!contentType.includes("application/json")) {
        throw new Error("returned HTML/non-JSON.");
      }

      let data;
      try {
        data = JSON.parse(rawText);
      } catch (err: any) {
        throw new Error("returned invalid JSON.");
      }

      const text = data.choices?.[0]?.message?.content;
      if (!text) {
        throw new Error("returned empty content.");
      }

      console.log(`Successfully generated article with OpenRouter model: ${model}`);
      return text.trim();
    } catch (err: any) {
      console.warn(`OpenRouter model ${model} failed:`, err.message);
      errors.push(`${model} -> ${err.message}`);
    }
  }

  throw new Error(`All OpenRouter models failed. Details:\n- ${errors.join("\n- ")}`);
}
