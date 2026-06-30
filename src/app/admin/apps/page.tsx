import React from "react";
import { Metadata } from "next";
import { createClient } from "@/utils/supabase/server";
import AppListClient from "./AppListClient";
import { AppItem } from "@/types/app";

export const revalidate = 0; // disable server cache for admin portal page

export const metadata: Metadata = {
  title: "Manage Applications - Shah Insights Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  }
};

export default async function AdminAppsPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("apps")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching admin apps:", error);
  }

  const apps: AppItem[] = (data as AppItem[]) || [];

  return <AppListClient initialApps={apps} />;
}
