import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Lora } from "next/font/google";
import { ThemeProvider } from "../components/ThemeProvider";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { AdminBar } from "../components/AdminBar";
import { AnalyticsTracker } from "../components/AnalyticsTracker";
import DirectLinkHandler from "../components/DirectLinkHandler";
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

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Shah Insights - Online Earning, AI Tools & Mobile Apps",
  description: "Welcome to Shah Insights, your trusted guide for Online Earning, AI Tools, and Mobile Apps. We provide simple, actionable, and research-based content to help you master digital skills and discover real earning opportunities in 2026.",
  keywords: "online earning, ai tools, mobile apps, online jobs, youtube tips, earning apps, shah insights, digital growth, make money online, work from home",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${lora.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9082080620747102"
          crossOrigin="anonymous"
        ></script>

        <script dangerouslySetInnerHTML={{
          __html: `(function(s){s.dataset.zone='11199570',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`
        }} />
        <script dangerouslySetInnerHTML={{
          __html: `(function(s){s.dataset.zone='11199601',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`
        }} />
        <script dangerouslySetInnerHTML={{
          __html: `(function(s){s.dataset.zone='11199700',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`
        }} />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <DirectLinkHandler />
          <AdminBar />
          <AnalyticsTracker />
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
