import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import DiscountCalculatorClient from "./DiscountCalculatorClient";

export const metadata: Metadata = {
  title: "Discount Calculator - Quickly Find Sales Prices & Savings",
  description: "Use our free online discount calculator to find your final price and total savings instantly. Perfect for shopping, seasonal sales, and budget planning.",
  keywords: "discount calculator, sales calculator, savings calculator, calculate percentage off, shopping tool, price markdown, shah insights tools",
  openGraph: {
    title: "Discount Calculator - Smart Shopping Tool",
    description: "Instantly see how much you save on any sale item.",
    type: "website",
  },
};

export default function DiscountCalculatorPage() {
  const schemas = getToolSchema("discount-calculator");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <DiscountCalculatorClient />
    </>
  );
}
