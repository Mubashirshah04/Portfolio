import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import HtmlMinifierClient from "./HtmlMinifierClient";

export const metadata: Metadata = {
  title: "HTML Minifier - Compress Your Website Code Online",
  description: "Reduce your HTML file size instantly with our free online minifier. Remove comments and whitespace to improve your website's PageSpeed and SEO.",
  keywords: "html minifier, compress html, minify code online, speed up website, clean html, developer tools, website optimization, shah insights tools",
  openGraph: {
    title: "HTML Minifier - High Performance Web Optimization",
    description: "Instantly compact your HTML code locally in your browser.",
    type: "website",
  },
};

export default function HtmlMinifierPage() {
  const schemas = getToolSchema("html-minifier");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <HtmlMinifierClient />
    </>
  );
}
