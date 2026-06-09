import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import SplitPdfWrapper from "./SplitPdfWrapper";

export const metadata: Metadata = {
  title: "Split PDF Online - Extract Pages from PDF - Shah Insights",
  description: "Easily extract specific pages or ranges from your PDF document. Free, secure, and browser-based PDF splitter tool.",
  keywords: "split pdf, extract pages from pdf, pdf splitter, free online pdf tool, secure pdf split",
};

export default function SplitPdfPage() {
  const schemas = getToolSchema("split-pdf");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <SplitPdfWrapper />
    </>
  );
}
