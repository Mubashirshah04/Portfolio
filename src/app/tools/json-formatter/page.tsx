import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import JsonClient from "./JsonClient";

export const metadata: Metadata = {
  title: "JSON Formatter & Validator - Clean & Debug Your Data",
  description: "Format, beautify, and validate your JSON data online for free. Use our professional tool to debug API responses and clean up messy code instantly.",
  keywords: "json formatter, json validator, beautify json, minify json, json debugger, online code editor, data formatting, shah insights tools",
  openGraph: {
    title: "JSON Formatter & Validator - Professional Developer Tool",
    description: "Instantly clean up and validate your JSON strings locally.",
    type: "website",
  },
};

export default function JsonPage() {
  const schemas = getToolSchema("json-formatter");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <JsonClient />
    </>
  );
}
