import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { getCategoryBySlug, categories } from "@/lib/categories";
import { getToolsByCategory } from "@/lib/tools";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};

  const seoTitle = `${cat.name} – Free Online Utilities & Tools | Shah Insights`;
  const seoDescription = `Access our free suite of online ${cat.name.toLowerCase()}. ${cat.description} 100% private, client-side, and free.`;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: `https://shahinsights.com/category/${cat.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `https://shahinsights.com/category/${cat.slug}`,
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

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    notFound();
  }

  const categoryTools = getToolsByCategory(cat.slug);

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
        "name": cat.name,
        "item": `https://shahinsights.com/category/${cat.slug}`,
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
      {/* Google Schema Markups */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <div className="tool-page">
        {/* Breadcrumb */}
        <div className="tool-page__breadcrumb" style={{ marginBottom: "2rem" }}>
          <Link href="/">Home</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{cat.name}</span>
        </div>

        {/* Category Centered Header Card (SmallSEOTools Style) */}
        <div className="td-section" style={{ marginBottom: "2.5rem" }}>
          <div className="td-header">
            <h1 className="td-header__title">{cat.name}</h1>
            <p className="td-header__desc">{cat.description}</p>
          </div>

          {/* Tools Grid inside Section Card */}
          {categoryTools.length > 0 ? (
            <div className="td-grid">
              {categoryTools.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`} className="td-tool">
                  <span className="td-tool__icon">{tool.icon}</span>
                  <span className="td-tool__name">{tool.title}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div style={{ padding: "4rem 2rem", color: "var(--gray-400)" }}>
              <p>No tools are currently configured under this category.</p>
              <Link href="/" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
                Back to Homepage
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
