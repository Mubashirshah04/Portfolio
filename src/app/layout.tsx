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
  title: "Shah Insights — Free Online AI, PDF, Image & Developer Tools",
  description:
    "Access a comprehensive suite of free browser-based online tools for AI writing, PDF editing, image optimization, developer utilities, and calculations. 100% private, secure, and free.",
  keywords:
    "free online tools, ai tools, pdf tools, image tools, developer tools, browser tools, shah insights, free ai writer, pdf merger, image compressor, online utility tools",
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
      <head>
        <script
          src="https://quge5.com/88/tag.min.js"
          data-zone="263274"
          async
          data-cfasync="false"
        />
      </head>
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
