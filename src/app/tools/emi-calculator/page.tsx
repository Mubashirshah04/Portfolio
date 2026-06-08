import { Metadata } from "next";
import EmiCalculatorClient from "./EmiCalculatorClient";

export const metadata: Metadata = {
  title: "Professional EMI Calculator - Plan Your Loan Repayment",
  description: "Calculate your monthly EMI, total interest, and total loan repayment amount for free. Professional financial tool for home, car, and personal loans.",
  keywords: "emi calculator, loan calculator, monthly installment, home loan emi, car loan emi, interest calculator, financial tools, shah insights tools",
  openGraph: {
    title: "EMI Calculator - Fast & Accurate Loan Planning",
    description: "Instantly find your monthly loan commitment and total interest costs.",
    type: "website",
  },
};

export default function EmiCalculatorPage() {
  return <EmiCalculatorClient />;
}
