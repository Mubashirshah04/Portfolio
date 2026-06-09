import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import JpgToWebpClient from "./JpgToWebpClient";

export const metadata: Metadata = {
  title: "JPG to WebP Converter - Convert Images to Next-Gen Format",
  description: "Convert your JPG images to WebP online for free. Improve your website speed and SEO performance with high-quality next-gen image conversion.",
  keywords: "jpg to webp converter, convert jpeg to webp, online webp converter, next-gen image format, optimize images for web, shah insights tools",
  openGraph: {
    title: "JPG to WebP Converter - High Performance Images",
    description: "Instantly transform your JPEGs into high-efficiency WebP files locally.",
    type: "website",
  },
};

export default function JpgToWebpPage() {
  const schemas = getToolSchema("jpg-to-webp");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <JpgToWebpClient />
    </>
  );
}
