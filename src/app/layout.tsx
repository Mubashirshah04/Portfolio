import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "../components/ThemeProvider";
import Navbar from "@/components/Navbar";
import { Footer } from "../components/Footer";
import { AnalyticsTracker } from "../components/AnalyticsTracker";
import "./globals.css";
import "./portfolio.css";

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
  title: "Mubashir Shah — Full-Stack Developer, AI Engineer & Mobile App Specialist",
  description:
    "Portfolio of Mubashir Shah — Full-Stack Developer with 22+ production projects. Specializing in Next.js, React, Flutter, AI integrations (Gemini/OpenAI), and geospatial platforms. Available for freelance & hire.",
  keywords:
    "Mubashir Shah, full stack developer, portfolio, Next.js developer, React developer, Flutter developer, AI engineer, freelance developer, hire developer, web developer Pakistan",
  openGraph: {
    title: "Mubashir Shah — Full-Stack Developer Portfolio",
    description: "22+ production projects across web, mobile, AI & geospatial platforms. Available for hire.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mubashir Shah — Full-Stack Developer Portfolio",
    description: "22+ production projects across web, mobile, AI & geospatial platforms.",
  },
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
          <AnalyticsTracker />
          <Navbar />
          <main className="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
        <Script
          src="https://cdn.zanderio.ai/widget/loader.js"
          data-id="wdg_zQZ0x5VS1HIaVsuKgoFP7prO"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
