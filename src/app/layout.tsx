import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "../components/ThemeProvider";
import Navbar from "@/components/Navbar";
import { Footer } from "../components/Footer";
import { AdminBar } from "../components/AdminBar";
import { AnalyticsTracker } from "../components/AnalyticsTracker";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Shah Insights — Free AI, PDF, Image & Developer Tools Online",
  description:
    "Access 40+ free browser-based tools for AI writing, PDF editing, image optimization, and developer utilities. No signup, no installation, 100% private. Works on any device.",
  keywords:
    "free online tools, ai tools, pdf tools, image tools, developer tools, browser tools, shah insights, free ai writer, pdf merger, image compressor",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <AdminBar />
          <AnalyticsTracker />
          <Navbar />
          <main className="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
