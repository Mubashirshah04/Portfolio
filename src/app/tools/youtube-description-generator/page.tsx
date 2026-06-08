import { Metadata } from "next";
import DescriptionGeneratorClient from "./DescriptionGeneratorClient";

export const metadata: Metadata = {
  title: "YouTube Description Generator - Professional SEO Templates",
  description: "Create high-ranking, SEO-friendly video descriptions for free. Use our professional templates including timestamps, CTAs, and viral hashtags.",
  keywords: "youtube description generator, video description template, youtube seo description, auto description for youtube, video metadata, shah insights tools",
  openGraph: {
    title: "YouTube Description Generator - Rank Your Videos Higher",
    description: "Generate structured, professional video descriptions in one click.",
    type: "website",
  },
};

export default function DescriptionGeneratorPage() {
  return <DescriptionGeneratorClient />;
}
