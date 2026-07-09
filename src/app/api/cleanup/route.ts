import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();

  // 1. Clean up categories (Storefront logic)
  const { data: categories } = await supabase
    .from('categories')
    .select('*');

  let deletedCategoriesCount = 0;

  if (categories) {
    const keepNames = ['online earning', 'ai tools', 'mobile apps'];
    const keepSlugs = ['online-earning', 'ai-tools', 'mobile-apps'];

    const idsToKeepArr = categories
      .filter(c => {
        const name = c.name.toLowerCase();
        const slug = c.slug.toLowerCase();
        return keepNames.includes(name) || keepSlugs.includes(slug);
      })
      .map(c => c.id);

    const finalKeepIds = categories
      .filter(c => idsToKeepArr.includes(c.id) || (c.parent_id && idsToKeepArr.includes(c.parent_id)))
      .map(c => c.id);

    const deleteIds = categories
      .filter(c => !finalKeepIds.includes(c.id))
      .map(c => c.id);

    if (deleteIds.length > 0) {
      const { error } = await supabase
        .from('categories')
        .delete()
        .in('id', deleteIds);
        
      if (!error) {
        deletedCategoriesCount = deleteIds.length;
      }
    }
  }

  // 2. Clean up expired Instant Network Shares (Older than 30 minutes)
  let deletedSharesCount = 0;
  try {
    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const { data: deletedShares, error: deleteSharesError } = await supabase
      .from("notifications")
      .delete()
      .eq("type", "share")
      .lt("created_at", thirtyMinutesAgo)
      .select("id"); // returns deleted rows count

    if (!deleteSharesError && deletedShares) {
      deletedSharesCount = deletedShares.length;
    }
  } catch (err) {
    console.error("Failed to clean up expired shares:", err);
  }

  // 3. Automatically ping Bing with the sitemap for indexing
  let pingSuccess = false;
  try {
    const pingRes = await fetch("https://www.bing.com/ping?sitemap=https://shahinsights.com/sitemap.xml", {
      method: "GET",
      cache: "no-store",
    });
    pingSuccess = pingRes.ok;
  } catch (err) {
    console.error("Failed to ping Bing with sitemap:", err);
  }

  return NextResponse.json({ 
    success: true, 
    deletedCategories: deletedCategoriesCount,
    deletedShares: deletedSharesCount,
    pingSitemapToBing: pingSuccess
  });
}
