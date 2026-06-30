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

  return {
    title: cat.metaTitle,
    description: cat.metaDescription,
    alternates: {
      canonical: `http://localhost:3000/category/${cat.slug}`,
    },
    openGraph: {
      title: cat.metaTitle,
      description: cat.metaDescription,
      url: `http://localhost:3000/category/${cat.slug}`,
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

  return (
    <div className="page-wrap">
      <main className="container" style={{ padding: "3rem 1.5rem" }}>
        
        {/* Breadcrumb */}
        <div className="tool-page__breadcrumb" style={{ marginBottom: "1.5rem" }}>
          <Link href="/">Home</Link>
          <span>/</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{cat.name}</span>
        </div>

        {/* Category Header */}
        <header style={{ marginBottom: "3rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "2.5rem" }}>{cat.icon}</span>
            <h1 style={{ fontSize: "2.25rem", fontWeight: 900 }}>{cat.name}</h1>
          </div>
          <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)", maxWidth: "700px" }}>
            {cat.description}
          </p>
        </header>

        {/* Category Tools Grid */}
        {categoryTools.length > 0 ? (
          <div className="tools-grid">
            {categoryTools.map((tool) => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`} className="tool-card">
                <div className="tool-card__icon">{tool.icon}</div>
                <h3 className="tool-card__title">{tool.title}</h3>
                <p className="tool-card__desc">{tool.shortDesc}</p>
                {tool.popular && <span className="tool-card__badge badge-hot">Popular</span>}
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ padding: "4rem 2rem", textAlign: "center", border: "1.5px dashed var(--border-color)", borderRadius: "12px", color: "var(--text-muted)" }}>
            <span style={{ fontSize: "2rem" }}>📂</span>
            <p style={{ marginTop: "0.5rem" }}>No tools are currently configured under this category.</p>
            <Link href="/" className="btn btn-primary mt-4">Back to Homepage</Link>
          </div>
        )}

      </main>
    </div>
  );
}
