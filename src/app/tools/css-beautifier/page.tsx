import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import CssBeautifierClient from "./CssBeautifierClient";

export const metadata: Metadata = {
  title: "CSS Beautifier & Minifier - Clean Your Code for Faster Loading",
  description: "Format messy CSS code or minify it for better performance with our free online CSS tool. Improve readability and speed up your website instantly.",
  keywords: "css beautifier, css minifier, format css, clean css, online css editor, minify css code, website performance, shah insights tools",
  openGraph: {
    title: "CSS Beautifier & Minifier - Optimize Your Stylesheets",
    description: "Instantly beautify or minify your CSS code locally in your browser.",
    type: "website",
  },
};

export default function CssBeautifierPage() {
  const schemas = getToolSchema("css-beautifier");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <CssBeautifierClient />
    </>
  );
}
