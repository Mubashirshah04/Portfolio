import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import PdfToImageWrapper from "./PdfToImageWrapper";

export const metadata: Metadata = {
  title: "PDF to Image Converter - Convert PDF Pages to JPG/PNG - Shah Insights",
  description: "Convert your PDF document into high-quality JPG or PNG images. Fast, free, and secure online PDF to Image converter.",
  keywords: "pdf to jpg, pdf to png, pdf to image converter, free online pdf tool, extract images from pdf",
};

export default function PdfToImagePage() {
  const schemas = getToolSchema("pdf-to-image");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <PdfToImageWrapper />
    </>
  );
}
