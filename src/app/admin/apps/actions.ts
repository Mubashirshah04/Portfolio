"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { AppItem, AppVersion } from "@/types/app";

// Helper to generate a slug if not provided (safety fallback)
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// 1. Create a new App
export async function createApp(appData: Omit<AppItem, "id" | "created_at" | "updated_at">) {
  const supabase = await createClient();

  const slug = appData.slug ? appData.slug.trim() : generateSlug(appData.title);

  // Auto-fill developer_slug from developer name
  const developer_slug = appData.developer_slug 
    ? appData.developer_slug.trim() 
    : generateSlug(appData.developer);

  const finalData = {
    ...appData,
    slug,
    developer_slug,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    published_at: appData.status === "published" ? new Date().toISOString() : null,
  };

  const { data, error } = await supabase
    .from("apps")
    .insert([finalData])
    .select()
    .single();

  if (error) {
    console.error("Error creating app:", error);
    return { success: false, error: error.message };
  }

  // Revalidate categories and lists paths
  revalidatePath("/admin/apps");
  revalidatePath("/android-apps");
  revalidatePath("/windows-software");
  revalidatePath("/android-games");
  revalidatePath("/windows-games");
  revalidatePath("/mac-apps");
  revalidatePath(`/developer/${developer_slug}`);

  return { success: true, data };
}

// 2. Update an existing App
export async function updateApp(appId: string, appData: Partial<AppItem>) {
  const supabase = await createClient();

  const updates: any = {
    ...appData,
    updated_at: new Date().toISOString(),
  };

  if (appData.status === "published") {
    updates.published_at = new Date().toISOString();
  }

  if (appData.developer) {
    updates.developer_slug = appData.developer_slug || generateSlug(appData.developer);
  }

  const { data, error } = await supabase
    .from("apps")
    .update(updates)
    .eq("id", appId)
    .select()
    .single();

  if (error) {
    console.error("Error updating app:", error);
    return { success: false, error: error.message };
  }

  // Revalidate paths
  revalidatePath("/admin/apps");
  revalidatePath(`/apps/${data.slug}`);
  revalidatePath(`/apps/${data.slug}/download`);
  revalidatePath("/android-apps");
  revalidatePath("/windows-software");
  revalidatePath("/android-games");
  revalidatePath("/windows-games");
  revalidatePath("/mac-apps");
  revalidatePath(`/developer/${data.developer_slug}`);

  return { success: true, data };
}

// 3. Move an App to Trash
export async function trashApp(appId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("apps")
    .update({ status: "trash", updated_at: new Date().toISOString() })
    .eq("id", appId)
    .select()
    .single();

  if (error) {
    console.error("Error trashing app:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/apps");
  revalidatePath("/android-apps");
  revalidatePath("/windows-software");
  revalidatePath("/android-games");
  revalidatePath("/windows-games");
  revalidatePath("/mac-apps");

  return { success: true };
}

// 4. Restore an App from Trash to Draft
export async function restoreApp(appId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("apps")
    .update({ status: "draft", updated_at: new Date().toISOString() })
    .eq("id", appId)
    .select()
    .single();

  if (error) {
    console.error("Error restoring app:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/apps");
  return { success: true };
}

// 5. Delete an App Permanently
export async function deleteAppPermanently(appId: string) {
  const supabase = await createClient();

  // First fetch slug/dev_slug for cache cleaning
  const { data: existingApp } = await supabase
    .from("apps")
    .select("slug, developer_slug")
    .eq("id", appId)
    .single();

  const { error } = await supabase
    .from("apps")
    .delete()
    .eq("id", appId);

  if (error) {
    console.error("Error permanently deleting app:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/apps");
  revalidatePath("/android-apps");
  revalidatePath("/windows-software");
  revalidatePath("/android-games");
  revalidatePath("/windows-games");
  revalidatePath("/mac-apps");
  if (existingApp) {
    revalidatePath(`/apps/${existingApp.slug}`);
    revalidatePath(`/apps/${existingApp.slug}/download`);
    revalidatePath(`/developer/${existingApp.developer_slug}`);
  }

  return { success: true };
}

// 6. Add a historical version release
export async function addAppVersion(versionData: Omit<AppVersion, "id" | "created_at">) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("app_versions")
    .insert([versionData])
    .select()
    .single();

  if (error) {
    console.error("Error adding app version:", error);
    return { success: false, error: error.message };
  }

  // Fetch app slug to revalidate product detail page cache
  const { data: app } = await supabase
    .from("apps")
    .select("slug")
    .eq("id", versionData.app_id)
    .single();

  if (app) {
    revalidatePath(`/apps/${app.slug}`);
  }

  return { success: true, data };
}

// 7. Delete a version release from history
export async function deleteAppVersion(versionId: string) {
  const supabase = await createClient();

  const { data: version } = await supabase
    .from("app_versions")
    .select("app_id")
    .eq("id", versionId)
    .single();

  const { error } = await supabase
    .from("app_versions")
    .delete()
    .eq("id", versionId);

  if (error) {
    console.error("Error deleting app version:", error);
    return { success: false, error: error.message };
  }

  if (version) {
    const { data: app } = await supabase
      .from("apps")
      .select("slug")
      .eq("id", version.app_id)
      .single();

    if (app) {
      revalidatePath(`/apps/${app.slug}`);
    }
  }

  return { success: true };
}

// 8. Increment download count (for transitional page redirect trigger)
export async function incrementDownloadCount(appId: string) {
  // Intercept curated mock UUID downloads to prevent SQL type casting exceptions
  if (appId.startsWith("00000000-0000-0000-0000-")) {
    return { success: true, newCount: 9999 };
  }

  const supabase = await createClient();

  const { data: app } = await supabase
    .from("apps")
    .select("downloads_count, slug")
    .eq("id", appId)
    .single();

  if (!app) return { success: false, error: "App not found" };

  const newCount = (app.downloads_count || 0) + 1;

  const { error } = await supabase
    .from("apps")
    .update({ downloads_count: newCount })
    .eq("id", appId);

  if (error) {
    console.error("Error incrementing downloads:", error);
    return { success: false, error: error.message };
  }

  revalidatePath(`/apps/${app.slug}`);
  return { success: true, newCount };
}
