import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import Base64Client from "./Base64Client";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder - Secure Online Conversion",
  description: "Encode text to Base64 or decode Base64 strings instantly with our secure online tool. Perfect for developers, data transmission, and embedding resources.",
  keywords: "base64 encoder, base64 decoder, online base64 tool, binary to text, base64 convert, developer tools, shah insights tools",
  openGraph: {
    title: "Base64 Tool - Fast & Private Conversion",
    description: "Instantly encode or decode strings locally in your browser.",
    type: "website",
  },
};

export default function Base64Page() {
  const schemas = getToolSchema("base64-tool");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <Base64Client />
    </>
  );
}
