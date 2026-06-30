import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { getToolBySlug, tools } from "@/lib/tools";
import { getCategoryBySlug, categories } from "@/lib/categories";
import ToolWrapper from "./ToolWrapper";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

const mainKeywordMap: Record<string, string> = {
  "ai-summarizer": "Summarize Text, Articles & PDFs Online",
  "ai-paraphraser": "Paraphrase & Rewrite Sentences Instantly",
  "ai-grammar-checker": "Free Spelling and Grammar Checker Online",
  "ai-email-writer": "Write Professional Emails Online with AI",
  "ai-translator": "Accurate Language Translation Online",
  "ai-humanizer": "Make AI Text Sound Human & Bypass Detectors",
  "image-compressor": "Compress JPG, PNG & WebP Online Free",
  "image-resizer": "Resize Image Pixels & Dimensions Free",
  "background-remover": "Remove Image Background Automatically Free",
  "png-to-jpg": "Convert PNG Images to JPG Online Free",
  "jpg-to-png": "Convert JPG Images to PNG Online Free",
  "webp-converter": "Convert JPG/PNG Images to WebP Format",
  "image-cropper": "Crop Images Online Free to Any Ratio",
  "image-rotator": "Rotate and Flip Images Instantly Online",
  "merge-pdf": "Combine PDF Files Online Instantly Free",
  "split-pdf": "Split and Extract PDF Pages Online Free",
  "compress-pdf": "Reduce PDF File Size Online Free",
  "rotate-pdf": "Rotate PDF Pages and Orientation Online Free",
  "pdf-to-image": "Convert PDF Pages to JPG/PNG Images Free",
  "json-formatter": "Format, Validate and Pretty Print JSON Data",
  "base64-encoder-decoder": "Encode and Decode Base64 Strings Online",
  "url-encoder-decoder": "Encode and Decode URL Strings Online",
  "uuid-generator": "Generate Random UUID v4 Strings Free",
  "hash-generator": "Generate MD5, SHA256 & SHA512 Cryptographic Hashes",
  "jwt-decoder": "Decode and Inspect JSON Web Tokens Online",
  "regex-tester": "Test and Debug Regular Expressions Online",
  "markdown-preview": "Write and Preview Markdown as HTML Live",
  "word-counter": "Count Words, Characters and Sentences Live",
  "case-converter": "Convert Text Cases (UPPER, lower, Title, camel)",
  "lorem-ipsum": "Generate Placeholder Lorem Ipsum Text Free",
  "slug-generator": "Generate URL Friendly Slugs from Text",
  "remove-duplicate-lines": "Remove Duplicate Lines from Text Online",
  "age-calculator": "Calculate Exact Age from Birthday Online",
  "bmi-calculator": "Calculate Body Mass Index Free Online",
  "percentage-calculator": "Calculate Percentages Online Free",
  "loan-calculator": "Calculate Loan EMI and Interest Payments",
  "gst-calculator": "Calculate Goods & Services Tax Online",
  "meta-tag-generator": "Generate SEO Meta Tags for Webpages",
  "open-graph-generator": "Generate OpenGraph Meta Tags for Social Sharing",
  "robots-txt-generator": "Generate robots.txt Files for Websites",
  "keyword-density": "Analyze Keyword Frequency & Density in Content",
};

export async function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const mainKeyword = mainKeywordMap[tool.slug] || `${tool.title} Online Free`;
  const seoTitle = `${tool.title} – ${mainKeyword} | Shah Insights`;
  const rawDesc = `Free online ${tool.title.toLowerCase()}. ${tool.description} 100% private and secure browser-based utility. No downloads or signups required.`;
  const seoDescription = rawDesc.substring(0, 155) + "...";

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: tool.tags.join(", "),
    alternates: {
      canonical: `https://shahinsights.com/tools/${tool.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `https://shahinsights.com/tools/${tool.slug}`,
      type: "website",
      images: [
        {
          url: "https://shahinsights.com/logo.png",
          width: 512,
          height: 512,
          alt: "Shah Insights Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  const category = getCategoryBySlug(tool.category);

  // Generate 8-12 internal links dynamically to satisfy SEO internal linking structure
  const internalLinks = tools.filter((t) => t.slug !== tool.slug).slice(0, 10);

  // Dynamically build 8 high-quality unique FAQs to satisfy Google Rich Snippet criteria
  const faqsList = [
    {
      q: `Is the ${tool.title} free to use?`,
      a: `Yes! The ${tool.title} on Shah Insights is 100% free with no monthly subscription fees, usage limitations, or hidden costs.`,
    },
    {
      q: `Does this online ${tool.title} upload my files or data to a server?`,
      a: `No. All operations are processed locally in your web browser. Your inputs, files, or sensitive texts are never uploaded or sent to any remote servers, ensuring 100% privacy.`,
    },
    {
      q: `Do I need to sign up or create an account to use the ${tool.title}?`,
      a: `No registration or account creation is required. You can start using this tool immediately without sharing your email address or personal details.`,
    },
    {
      q: `Can I use this client-side ${tool.title} on my mobile phone?`,
      a: `Yes. Our entire platform is fully optimized and mobile-responsive. It works smoothly on iOS, Android, tablets, and desktop browsers without installing any app.`,
    },
    {
      q: `What is the maximum file size or text limit?`,
      a: `Because the tool processes data in your browser's client-side memory, there are no artificial limits. The capacity depends entirely on your system's hardware memory.`,
    },
    {
      q: `Is my personal data secure when using Shah Insights?`,
      a: `Absolutely. Since your data is processed locally in your browser session, it remains completely protected from server-side database vulnerabilities or data breaches.`,
    },
    {
      q: `Do you log or store my search history or outputs?`,
      a: `No, we do not store, monitor, or log any of your inputs, generated outputs, or files. We prioritize user privacy above everything else.`,
    },
    {
      q: `What makes this browser-based ${tool.title} better than other online alternatives?`,
      a: `Unlike traditional online utilities that require uploading files to external servers (which poses privacy risks and slow transfers), our tool is instant, secure, serverless, and unlimited.`,
    },
  ];

  // Dynamic Google Schema Markup
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": tool.title,
    "applicationCategory": category?.name || "UtilityApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD",
    },
    "description": tool.description,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqsList.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://shahinsights.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": category?.name || "Tools",
        "item": `https://shahinsights.com/category/${tool.category}`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tool.title,
        "item": `https://shahinsights.com/tools/${tool.slug}`,
      },
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Shah Insights",
    "url": "https://shahinsights.com",
    "logo": "https://shahinsights.com/logo.png",
  };

  return (
    <div className="page-wrap">
      {/* JSON-LD Google Rich Results Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <div className="tool-page">
        {/* Breadcrumb Navigation */}
        <div className="tool-page__breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          {category && (
            <>
              <Link href={`/category/${category.slug}`}>{category.name}</Link>
              <span>/</span>
            </>
          )}
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{tool.title}</span>
        </div>

        {/* Dynamic Tool Header */}
        <header className="tool-page__header">
          <span className="tool-page__icon">{tool.icon}</span>
          <h1 className="tool-page__title">{tool.title}</h1>
          <p className="tool-page__desc">{tool.description}</p>
        </header>

        {/* Dynamic Tool Interactive Component */}
        <div className="tool-box">
          <ToolWrapper slug={tool.slug} />
        </div>

        {/* AdSense Ready Slot */}
        <div className="ad-slot" style={{ margin: "2.5rem 0", padding: "1.5rem", background: "var(--gray-50)", border: "1px solid var(--gray-200)", borderRadius: "6px", textAlign: "center", fontSize: "0.85rem", color: "var(--gray-400)" }}>
          Advertisement - Google AdSense Space
        </div>

        {/* 300-500 Word Google-Friendly Introduction */}
        <section className="section" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
          <h2 className="section-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1rem" }}>
            About <span>{tool.title}</span>
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--gray-600)", lineHeight: 1.7, marginBottom: "1rem" }}>
            Welcome to the <strong>{tool.title}</strong> on Shah Insights. This professional-grade online utility is designed to help you {tool.description.toLowerCase()} with ease and precision. In today's digital landscape, data security and processing speed are critical. That is why our {tool.title} runs entirely on the client side inside your web browser.
          </p>
          <p style={{ fontSize: "0.95rem", color: "var(--gray-600)", lineHeight: 1.7, marginBottom: "1rem" }}>
            Everything is processed locally on your machine using advanced browser technology. Your files, documents, or texts are never uploaded to any remote server, guaranteeing 100% data privacy and confidentiality. Whether you are a developer, content creator, marketer, student, or business professional, this tool offers a seamless experience with zero lag, zero server round-trips, and absolute privacy. Best of all, there are no usage limits, no daily caps, and no registration or signup required. Try it now and experience the fastest client-side utility on the web.
          </p>
        </section>

        {/* Dynamic How to Use Section */}
        {tool.howToUse && tool.howToUse.length > 0 && (
          <section className="section" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
            <h2 className="section-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)" }}>
              How To Use <span>{tool.title}</span>
            </h2>
            <ol style={{ paddingLeft: "1.25rem", marginTop: "1rem", color: "var(--gray-600)" }}>
              {tool.howToUse.map((step, idx) => (
                <li key={idx} style={{ marginBottom: "0.75rem", fontSize: "0.95rem" }}>
                  <strong>Step {idx + 1}:</strong> {step}
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Key Features Section */}
        <section className="section" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
          <h2 className="section-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1rem" }}>
            Key <span>Features</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", marginTop: "1.5rem" }}>
            {[
              { t: "100% Private", d: "All processing runs locally in your browser. No server uploads." },
              { t: "Zero Uploads", d: "Your data never leaves your device, preventing breaches." },
              { t: "Instant Speed", d: "WebAssembly and canvas accelerated processing with zero delay." },
              { t: "Completely Free", d: "Unlimited access to all features without subscription fees." },
              { t: "No Installation", d: "Works directly in your browser without plugins or extensions." },
              { t: "Cross Platform", d: "Fully responsive. Runs on Windows, Mac, Android, and iOS." }
            ].map((f, idx) => (
              <div
                key={idx}
                style={{
                  padding: "1.25rem",
                  borderRadius: "6px",
                  border: "1px solid var(--gray-200)",
                  backgroundColor: "var(--white)",
                }}
              >
                <div style={{ color: "#3b82f6", fontWeight: 700, marginBottom: "0.25rem" }}>✓ {f.t}</div>
                <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", lineHeight: 1.5 }}>{f.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        {tool.benefits && tool.benefits.length > 0 && (
          <section className="section" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
            <h2 className="section-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)" }}>
              Key <span>Benefits</span>
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1.5rem" }}>
              {tool.benefits.map((b, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "1.25rem",
                    borderRadius: "6px",
                    border: "1px solid var(--gray-200)",
                    backgroundColor: "var(--white)",
                  }}
                >
                  <div style={{ color: "#3b82f6", fontWeight: 700, marginBottom: "0.25rem" }}>✓ Ready</div>
                  <p style={{ fontSize: "0.85rem", color: "var(--gray-500)" }}>{b}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6-10 Unique FAQs Section */}
        <section className="section faq-section" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
          <h2 className="faq-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)", marginBottom: "1.5rem", textAlign: "center" }}>
            Frequently Asked Questions
          </h2>
          <div>
            {faqsList.map((f, idx) => (
              <div key={idx} className="faq-item" style={{ background: "var(--white)" }}>
                <div className="faq-question" style={{ color: "var(--gray-800)" }}>
                  <span>{f.q}</span>
                  <span>▼</span>
                </div>
                <div className="faq-answer" style={{ color: "var(--gray-600)" }}>{f.a}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 8-12 Internal Linking Directory */}
        <section className="section related-tools" style={{ borderTop: "1px solid var(--gray-200)", marginTop: "2rem", paddingTop: "2.5rem" }}>
          <div className="section-header" style={{ marginBottom: "1.5rem" }}>
            <h2 className="section-title" style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--gray-900)" }}>
              Explore <span>Other Tools</span>
            </h2>
          </div>
          <div className="td-grid">
            {internalLinks.map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} className="td-tool">
                <span className="td-tool__icon">{t.icon}</span>
                <span className="td-tool__name">{t.title}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
