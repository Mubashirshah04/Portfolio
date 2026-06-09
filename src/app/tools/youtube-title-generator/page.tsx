import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import TitleGeneratorClient from "./TitleGeneratorClient";

export const metadata: Metadata = {
  title: "YouTube Title Generator - Generate Viral High-CTR Titles",
  description: "Create catchy and viral titles for your YouTube videos for free. Boost your click-through rate (CTR) with our AI-powered title generator tool.",
  keywords: "youtube title generator, viral titles, clickbait titles, youtube click through rate, video title ideas, youtube seo, shah insights tools",
  openGraph: {
    title: "YouTube Title Generator - Get More Views Instantly",
    description: "Generate proven viral titles for any video topic in seconds.",
    type: "website",
  },
};

export default function TitleGeneratorPage() {
  const schemas = getToolSchema("youtube-title-generator");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <TitleGeneratorClient />
    </>
  );
}
