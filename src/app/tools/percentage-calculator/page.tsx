import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import PercentageCalculatorClient from "./PercentageCalculatorClient";

export const metadata: Metadata = {
  title: "Percentage Calculator - Fast Online Math Tool",
  description: "Calculate percentages and ratios instantly with our free online tool. Perfect for students, business owners, and financial analysis.",
  keywords: "percentage calculator, calculate percentage, find percent, math tools, online calculator, ratio calculator, shah insights tools",
  openGraph: {
    title: "Percentage Calculator - Accurate & Reliable",
    description: "Instantly find portions of a whole with our easy-to-use math tool.",
    type: "website",
  },
};

export default function PercentageCalculatorPage() {
  const schemas = getToolSchema("percentage-calculator");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <PercentageCalculatorClient />
    </>
  );
}
