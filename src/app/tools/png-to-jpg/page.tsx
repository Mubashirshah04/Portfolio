import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import PngToJpgClient from "./PngToJpgClient";

export const metadata: Metadata = {
  title: "PNG to JPG Converter - High Quality Online Image Conversion",
  description: "Convert transparent PNG images to high-quality JPG format for free. Fast, secure, and browser-based image converter with no uploads required.",
  keywords: "png to jpg converter, convert png to jpeg, online image converter, high quality png to jpg, transparency to white background, shah insights tools",
  openGraph: {
    title: "PNG to JPG Converter - Professional Quality Results",
    description: "Instantly convert your PNG files to optimized JPGs locally in your browser.",
    type: "website",
  },
};

export default function PngToJpgPage() {
  const schemas = getToolSchema("png-to-jpg");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <PngToJpgClient />
    </>
  );
}
