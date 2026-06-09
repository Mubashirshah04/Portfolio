import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import RemoveBgClient from "./RemoveBgClient";

export const metadata: Metadata = {
  title: "Free Online AI Background Remover - Shah Insights Tools",
  description: "Remove background from images online for free instantly. A secure, client-side tool to erase background colors, swap background gradients, or add custom backdrops.",
  keywords: "remove background, bg remover, transparent png maker, transparent image generator, erase background, background editor, shah insights tools",
  openGraph: {
    title: "AI Background Remover - Instant Transparent PNG Maker",
    description: "Remove background colors and custom backdrop edits client-side instantly.",
    type: "website",
  },
};

export default function RemoveBgPage() {
  const schemas = getToolSchema("remove-background");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <RemoveBgClient />
    </>
  );
}
