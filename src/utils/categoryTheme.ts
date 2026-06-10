/**
 * Utility to get custom theme colors based on the blog category name.
 * Provides CSS properties for background, text, borders, solid color, and hover glow.
 */
export function getCategoryTheme(categoryName: string | null = "") {
  const cat = (categoryName || "").trim().toLowerCase();

  // 1. Scholarships & Govt Schemes (Blue / Royal Navy theme)
  if (cat.includes("scholarship") || cat.includes("scheme")) {
    return {
      bg: "rgba(59, 130, 246, 0.12)",
      text: "var(--scholarship-text, #3b82f6)",
      border: "rgba(59, 130, 246, 0.25)",
      solid: "#3b82f6",
      glow: "rgba(59, 130, 246, 0.25)"
    };
  }

  // 2. Online Earning & Jobs (Green / Success theme)
  if (cat.includes("earning") || cat.includes("job") || cat.includes("tip")) {
    return {
      bg: "rgba(16, 185, 129, 0.12)",
      text: "var(--earning-text, #10b981)",
      border: "rgba(16, 185, 129, 0.25)",
      solid: "#10b981",
      glow: "rgba(16, 185, 129, 0.25)"
    };
  }

  // 3. Creator Space & Updates (Purple / Indigo theme)
  if (cat.includes("creator") || cat.includes("update") || cat.includes("youtube")) {
    return {
      bg: "rgba(139, 92, 246, 0.12)",
      text: "var(--creator-text, #a78bfa)",
      border: "rgba(139, 92, 246, 0.25)",
      solid: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.25)"
    };
  }

  // 4. AI Tools & Mobile Apps (Teal / Cyan theme)
  if (cat.includes("tool") || cat.includes("app")) {
    return {
      bg: "rgba(6, 182, 212, 0.12)",
      text: "var(--tools-text, #06b6d4)",
      border: "rgba(6, 182, 212, 0.25)",
      solid: "#0891b2",
      glow: "rgba(6, 182, 212, 0.25)"
    };
  }

  // 5. News & Politics / Sports (Crimson / Red theme)
  if (cat.includes("news") || cat.includes("politics") || cat.includes("cricket")) {
    return {
      bg: "rgba(239, 68, 68, 0.12)",
      text: "var(--news-text, #f87171)",
      border: "rgba(239, 68, 68, 0.25)",
      solid: "#ef4444",
      glow: "rgba(239, 68, 68, 0.25)"
    };
  }

  // Default: Theme Primary (Fallback)
  return {
    bg: "rgba(59, 130, 246, 0.1)",
    text: "var(--primary-color, #3b82f6)",
    border: "rgba(59, 130, 246, 0.2)",
    solid: "var(--primary-color, #3b82f6)",
    glow: "rgba(59, 130, 246, 0.15)"
  };
}
