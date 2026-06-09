import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import UrlClient from "./UrlClient";

export const metadata: Metadata = {
  title: "URL Encoder & Decoder - Clean & Secure Link Formatting",
  description: "Encode or decode your URLs instantly with our free online tool. Perfect for developers, marketers, and anyone needing to format web links securely.",
  keywords: "url encoder, url decoder, percent encoding, uri encoder, link formatter, developer tools, online url tool, shah insights tools",
  openGraph: {
    title: "URL Encoder & Decoder - High Speed Link Conversion",
    description: "Format your URLs safely for web transmission locally in your browser.",
    type: "website",
  },
};

export default function UrlPage() {
  const schemas = getToolSchema("url-tool");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <UrlClient />
    </>
  );
}
