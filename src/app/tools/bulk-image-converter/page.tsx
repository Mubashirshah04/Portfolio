import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import BulkConverterClient from "./BulkConverterClient";

export const metadata: Metadata = {
  title: "Bulk Image Converter - Convert Multiple Photos to WebP, PNG, JPG",
  description: "Convert hundreds of images at once with our free online bulk converter. Download all processed images in a single ZIP file instantly.",
  keywords: "bulk image converter, batch photo converter, convert images to webp, online bulk image tool, zip images, image processing, shah insights tools",
  openGraph: {
    title: "Bulk Image Converter - High Performance Batch Processing",
    description: "Instantly transform libraries of images locally in your browser.",
    type: "website",
  },
};

export default function BulkConverterPage() {
  const schemas = getToolSchema("bulk-image-converter");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <BulkConverterClient />
    </>
  );
}
