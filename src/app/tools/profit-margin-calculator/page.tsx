import { getToolSchema } from "@/utils/getToolSchema";
import JsonLd from "@/components/JsonLd";
import { Metadata } from "next";
import ProfitCalculatorClient from "./ProfitCalculatorClient";

export const metadata: Metadata = {
  title: "Profit Margin Calculator - Optimize Your Business Pricing",
  description: "Calculate your profit margin and net profit instantly with our free online tool. Perfect for retailers, ecommerce owners, and financial analysts.",
  keywords: "profit margin calculator, margin calculator, net profit calculator, markup vs margin, business math tools, sales profit, shah insights tools",
  openGraph: {
    title: "Profit Margin Calculator - Professional Business Tool",
    description: "Instantly analyze your product profitability and sales efficiency.",
    type: "website",
  },
};

export default function ProfitCalculatorPage() {
  const schemas = getToolSchema("profit-margin-calculator");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      <ProfitCalculatorClient />
    </>
  );
}
