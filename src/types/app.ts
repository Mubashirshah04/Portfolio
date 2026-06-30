export interface AppItem {
  id: string;
  title: string;
  slug: string;
  app_type: "app" | "game" | "software";
  platform: "windows" | "android" | "mac" | "ios";
  license?: string;
  version: string;
  developer: string;
  developer_slug: string;
  file_size: string;
  download_url: string;
  official_website?: string;
  icon_url?: string;
  screenshots?: string[];
  changelog?: string;
  description: string;
  excerpt?: string;
  tags?: string[];
  alternative_slugs?: string[];
  rating?: number;
  downloads_count?: number;
  status: "draft" | "published" | "trash";
  created_at?: string;
  updated_at?: string;
  published_at?: string;
}

export interface AppVersion {
  id: string;
  app_id: string;
  version: string;
  download_url: string;
  file_size?: string;
  changelog?: string;
  created_at?: string;
}
