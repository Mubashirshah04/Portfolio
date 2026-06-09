import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import TagGeneratorClient from "./TagGeneratorClient";

export const metadata: Metadata = {
  title: "YouTube Tag Generator - Find Viral SEO Tags for Your Videos",
  description: "Extract high-ranking, trending YouTube tags for free. Use our intelligent multi-query tag generator to boost your video SEO and rank on page #1.",
  keywords: "youtube tag generator, viral youtube tags, youtube seo tool, find youtube tags, tag extractor, trending tags 2026, shah insights tools",
  openGraph: {
    title: "YouTube Tag Generator - Boost Your Video Views",
    description: "Generate SEO-friendly tags from real YouTube search data instantly.",
    type: "website",
  },
};

export default function TagGeneratorPage() {
  const schemas = getToolSchema("youtube-tag-generator");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <TagGeneratorClient />
    </>
  );
}
