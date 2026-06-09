import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ImageToPdfWrapper from "./ImageToPdfWrapper";

export const metadata: Metadata = {
  title: "Image to PDF Converter - Create PDF from Photos - Shah Insights",
  description: "Convert your JPG, PNG, and WebP images into a professional PDF document. Free, fast, and secure online image to PDF converter.",
  keywords: "image to pdf, jpg to pdf, png to pdf, convert photos to pdf, free online pdf tool",
};

export default function ImageToPdfPage() {
  const schemas = getToolSchema("image-to-pdf");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ImageToPdfWrapper />
    </>
  );
}
