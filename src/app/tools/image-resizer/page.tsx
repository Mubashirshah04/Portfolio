import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ImageResizerClient from "./ImageResizerClient";

export const metadata: Metadata = {
  title: "Online Image Resizer - Resize Photos to Custom Pixels Online",
  description: "Resize your images to any width and height instantly for free. Professional online image resizer for social media, web design, and personal use.",
  keywords: "image resizer, resize photo online, custom pixel resizer, online image tool, web optimization, change image dimensions, shah insights tools",
  openGraph: {
    title: "Image Resizer - Fast & Secure Dimension Adjustment",
    description: "Instantly resize your photos to specific pixels locally in your browser.",
    type: "website",
  },
};

export default function ImageResizerPage() {
  const schemas = getToolSchema("image-resizer");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ImageResizerClient />
    </>
  );
}
