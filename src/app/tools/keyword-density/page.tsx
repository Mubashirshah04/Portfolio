import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import DensityClient from "./DensityClient";

export const metadata: Metadata = {
  title: "Online Keyword Density Checker - SEO Content Analyzer",
  description: "Analyze your content's keyword distribution to avoid over-optimization, prevent keyword stuffing, and improve search rankings with our free tool.",
  keywords: "keyword density, density checker, seo analyzer, keyword frequency, keyword stuffing, seo content tool, shah insights tools",
  openGraph: {
    title: "Keyword Density Checker - Content SEO Analyzer",
    description: "Scan your articles and analyze keyword density locally in your browser.",
    type: "website",
  },
};

export default function KeywordDensityPage() {
  const schemas = getToolSchema("keyword-density");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <DensityClient />
    </>
  );
}
