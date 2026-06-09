import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import AgeCalculatorClient from "./AgeCalculatorClient";

export const metadata: Metadata = {
  title: "Online Age Calculator - Calculate Your Exact Age Instantly",
  description: "Find your exact age in years, months, and days with our accurate online age calculator. Free, fast, and secure tool for all your chronological needs.",
  keywords: "age calculator, calculate age online, exact age calculator, chronological age, how old am i, birthday calculator, shah insights tools",
  openGraph: {
    title: "Age Calculator - Find Your Exact Age",
    description: "Calculate your age down to the day with our free online tool.",
    type: "website",
  },
};

export default function AgeCalculatorPage() {
  const schemas = getToolSchema("age-calculator");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <AgeCalculatorClient />
    </>
  );
}
