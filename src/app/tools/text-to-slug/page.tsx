import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import SlugClient from "./SlugClient";

export const metadata: Metadata = {
  title: "Text to Slug Converter - Create SEO Friendly URLs Instantly",
  description: "Transform your titles and headings into clean, hyphenated URL slugs for free. Improve your blog SEO with our easy-to-use online slug generator.",
  keywords: "text to slug, url slug generator, seo friendly url, slug converter, online slug tool, permalink generator, shah insights tools",
  openGraph: {
    title: "Text to Slug Converter - Professional Link Formatter",
    description: "Instantly create clean, readable URLs for your articles and pages.",
    type: "website",
  },
};

export default function SlugPage() {
  const schemas = getToolSchema("text-to-slug");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <SlugClient />
    </>
  );
}
