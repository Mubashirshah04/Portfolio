import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import AppForm from "../../AppForm";
import { AppItem, AppVersion } from "@/types/app";

interface EditAppPageProps {
  params: Promise<{ id: string }>;
}

export const revalidate = 0; // disable server cache for editor

export const metadata: Metadata = {
  title: "Edit Application - Shah Insights Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  }
};

export default async function EditAppPage({ params }: EditAppPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  // Fetch App details
  const { data: appData, error: appError } = await supabase
    .from("apps")
    .select("*")
    .eq("id", id)
    .single();

  if (appError || !appData) {
    return notFound();
  }

  const app = appData as AppItem;

  // Fetch older release versions
  const { data: versionsData } = await supabase
    .from("app_versions")
    .select("*")
    .eq("app_id", id)
    .order("created_at", { ascending: false });

  const versions: AppVersion[] = (versionsData as AppVersion[]) || [];

  return <AppForm app={app} versions={versions} isEditMode={true} />;
}
