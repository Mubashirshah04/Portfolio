import { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { toolCategories } from "@/utils/toolsConfig";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://shahinsights.com";
  
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    // Fetch all posts
    const { data: posts } = await supabase
      .from("posts")
      .select("slug, updated_at, created_at")
      .eq("status", "published");

    // Fetch all categories
    const { data: categories } = await supabase
      .from("categories")
      .select("slug, created_at");

    // Fetch all custom pages
    const { data: dbPages } = await supabase
      .from("pages")
      .select("slug, updated_at")
      .eq("status", "published");

    const postUrls = (posts || []).map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at || post.created_at || new Date()),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

    const categoryUrls = (categories || []).map((cat) => ({
      url: `${baseUrl}/category/${cat.slug}`,
      lastModified: new Date(cat.created_at || new Date()),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

    const dbPageUrls = (dbPages || []).map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: new Date(page.updated_at || new Date()),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

    // Static Routes
    const staticRoutes = [
      "",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
      "/disclaimer",
      "/tools",
    ].map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("daily" as const) : route === "/tools" ? ("daily" as const) : ("monthly" as const),
      priority: route === "" ? 1.0 : route === "/tools" ? 0.9 : 0.8,
    }));

    // Tool Routes
    const toolUrls = toolCategories
      .flatMap((cat) => cat.tools)
      .map((tool) => ({
        url: `${baseUrl}/tools/${tool.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));

    return [...staticRoutes, ...toolUrls, ...postUrls, ...categoryUrls, ...dbPageUrls];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 1,
      },
    ];
  }
}
