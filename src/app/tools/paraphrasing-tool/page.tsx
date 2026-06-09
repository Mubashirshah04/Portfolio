import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ParaphraserClient from "./ParaphraserClient";

export const metadata: Metadata = {
  title: "AI Paraphrasing Tool - Reword Sentences & Articles Online",
  description: "Rewrite your text instantly with our free AI paraphrasing tool. Improve readability, avoid plagiarism, and refresh your content with professional vocabulary.",
  keywords: "paraphrasing tool, sentence rewriter, ai text rewriter, article rewriter, reword sentences, avoid plagiarism, shah insights tools",
  openGraph: {
    title: "AI Paraphrasing Tool - Write Better & Faster",
    description: "Instantly paraphrase any text while maintaining its original meaning.",
    type: "website",
  },
};

export default function ParaphrasingPage() {
  const schemas = getToolSchema("paraphrasing-tool");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ParaphraserClient />
    </>
  );
}
