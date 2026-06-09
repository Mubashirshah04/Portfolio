import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ThumbnailClient from "./ThumbnailClient";

export const metadata: Metadata = {
  title: "Advanced YouTube Thumbnail Downloader - Download HD & 4K (WebP/PNG)",
  description: "Download high-quality YouTube thumbnails in 4K, HD, and SD resolutions. Convert thumbnails to WebP, PNG, or JPG instantly. The most advanced free YouTube thumbnail extractor.",
  keywords: "youtube thumbnail downloader, download yt thumbnails, youtube thumbnail extractor, 4k youtube thumbnail, hd thumbnail download, youtube to webp, youtube to png, shah insights tools",
  openGraph: {
    title: "YouTube Thumbnail Downloader - Extract HD & 4K Images",
    description: "Get original quality thumbnails from any YouTube video instantly. Supports WebP and PNG conversion.",
    type: "website",
  },
};

export default function ThumbnailPage() {
  const schemas = getToolSchema("youtube-thumbnail-downloader");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ThumbnailClient />
    </>
  );
}
