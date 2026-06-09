import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ReadabilityClient from "./ReadabilityClient";

export const metadata: Metadata = {
  title: "Readability Checker - Online Text Complexity Analysis",
  description: "Check the readability of your content online for free. Use the Flesch-Kincaid score to ensure your writing matches your target audience's level.",
  keywords: "readability checker, flesch kincaid score, writing analyzer, check reading level, seo writing tool, improve readability, shah insights tools",
  openGraph: {
    title: "Readability Checker - Master Your Writing Style",
    description: "Analyze and optimize your content for better user engagement.",
    type: "website",
  },
};

export default function ReadabilityPage() {
  const schemas = getToolSchema("readability-checker");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ReadabilityClient />
    </>
  );
}
