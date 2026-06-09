import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import WordCounterClient from "./WordCounterClient";

export const metadata: Metadata = {
  title: "Advanced Word Counter - Check Word & Character Count Online",
  description: "Free online word counter and character count tool. Calculate reading time, monitor SEO length, and analyze your text instantly with zero data storage.",
  keywords: "word counter, character count, online word counter, reading time calculator, seo content length, text analysis tool, shah insights tools",
  openGraph: {
    title: "Word Counter - Professional Text Analysis Tool",
    description: "Track your writing progress and SEO stats in real-time.",
    type: "website",
  },
};

export default function WordCounterPage() {
  const schemas = getToolSchema("word-counter");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <WordCounterClient />
    </>
  );
}
