import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import BulkResizerClient from "./BulkResizerClient";

export const metadata: Metadata = {
  title: "Bulk Image Resizer - Resize Multiple Images Online for Free",
  description: "Resize hundreds of images at once with our fast bulk image resizer. Perfect for YouTube thumbnails, social media, and websites. 100% private and secure.",
  keywords: "bulk image resizer, resize multiple images, batch image resizer, online image resizer, resize photos for social media, bulk image optimization, shah insights tools",
  openGraph: {
    title: "Bulk Image Resizer - Fast & Private Batch Processing",
    description: "Instantly resize folders of images for social media and web apps.",
    type: "website",
  },
};

export default function BulkResizerPage() {
  const schemas = getToolSchema("bulk-image-resizer");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <BulkResizerClient />
    </>
  );
}
