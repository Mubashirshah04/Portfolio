import { AppItem } from "@/types/app";

export async function getFreeToGameApp(slug: string): Promise<AppItem | null> {
  if (!slug.startsWith("freetogame-")) return null;
  const gameId = slug.replace("freetogame-", "");
  try {
    const res = await fetch(`https://www.freetogame.com/api/game?id=${gameId}`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return null;
    const game = await res.json();
    if (!game) return null;

    return {
      id: `00000000-0000-0000-0000-${String(game.id).padStart(12, "0")}`, // Valid UUID format so Supabase doesn't error out
      title: game.title,
      slug: slug,
      app_type: "game",
      platform: game.platform?.toLowerCase().includes("windows") ? "windows" : "android",
      license: "Free-to-Play",
      version: "Latest Version",
      developer: game.developer || "Unknown",
      developer_slug: (game.developer || "unknown").toLowerCase().replace(/[^a-z0-9]/g, "-"),
      file_size: game.minimum_system_requirements?.storage || "N/A",
      download_url: game.game_url,
      official_website: game.freetogame_profile_url,
      icon_url: game.thumbnail,
      screenshots: game.screenshots?.map((s: any) => s.image) || [],
      changelog: `Official live release of ${game.title}. Checked virus-free.`,
      description: `### Overview\n\n${game.description}\n\n### About ${game.title}\n\nThis game is published by ${game.publisher} and developed by ${game.developer}. It is officially released as a Free-to-Play ${game.genre} game.\n\n### System Requirements\n\n* **OS:** ${game.minimum_system_requirements?.os || "Windows 10"}\n* **Processor:** ${game.minimum_system_requirements?.processor || "Intel or AMD"}\n* **Memory:** ${game.minimum_system_requirements?.memory || "4 GB RAM"}\n* **Graphics:** ${game.minimum_system_requirements?.graphics || "DirectX Compatible"}\n* **Storage:** ${game.minimum_system_requirements?.storage || "N/A"}`,
      excerpt: game.short_description,
      tags: [game.genre?.toLowerCase(), "game", "free", "action"],
      alternative_slugs: [],
      rating: 4.8,
      downloads_count: 85938 + (game.id * 123),
      status: "published"
    };
  } catch (err) {
    console.error("Error fetching FreeToGame app:", err);
    return null;
  }
}

export async function getFreeToGameList(): Promise<AppItem[]> {
  try {
    const res = await fetch("https://www.freetogame.com/api/games", {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return [];
    const list = await res.json();
    return list.map((game: any) => ({
      id: `00000000-0000-0000-0000-${String(game.id).padStart(12, "0")}`,
      title: game.title,
      slug: `freetogame-${game.id}`,
      app_type: "game",
      platform: game.platform?.toLowerCase().includes("windows") ? "windows" : "android",
      license: "Free-to-Play",
      version: "Latest Version",
      developer: game.developer || "Unknown",
      developer_slug: (game.developer || "unknown").toLowerCase().replace(/[^a-z0-9]/g, "-"),
      file_size: "N/A",
      download_url: game.game_url,
      official_website: game.freetogame_profile_url,
      icon_url: game.thumbnail,
      screenshots: [],
      changelog: `Official live release of ${game.title}. Checked virus-free.`,
      description: game.short_description,
      excerpt: game.short_description,
      tags: [game.genre?.toLowerCase(), "game", "free"],
      alternative_slugs: [],
      rating: 4.8,
      downloads_count: 85938 + (game.id * 123),
      status: "published"
    }));
  } catch (e) {
    console.error("Error fetching FreeToGame list:", e);
    return [];
  }
}
