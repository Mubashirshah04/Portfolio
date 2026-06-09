import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ImageCompressorClient from "./ImageCompressorClient";

export const metadata: Metadata = {
  title: "Online Image Compressor - Reduce Image Size Without Quality Loss",
  description: "Compress JPG, PNG, and WebP images online for free. Boost your website's SEO and speed by reducing image file sizes using our advanced compression tool.",
  keywords: "image compressor, reduce image size, online image optimizer, compress photos, speed up website, jpeg compressor, png optimizer, shah insights tools",
  openGraph: {
    title: "Image Compressor - Professional Web Optimization",
    description: "Instantly reduce image file size while maintaining high visual quality.",
    type: "website",
  },
};

export default function ImageCompressorPage() {
  const schemas = getToolSchema("image-compressor");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ImageCompressorClient />
    </>
  );
}
