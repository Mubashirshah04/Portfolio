export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  metaTitle: string;
  metaDescription: string;
}

export const categories: Category[] = [
  {
    slug: "ai-tools",
    name: "AI Tools",
    description: "Harness the power of artificial intelligence for writing, summarizing, translating, and more.",
    icon: "🤖",
    color: "#6366f1",
    gradient: "from-indigo-500 to-purple-600",
    metaTitle: "Free AI Tools Online — Shah Insights",
    metaDescription: "Use free AI-powered tools for text summarization, grammar checking, paraphrasing, email writing, translation, and more.",
  },
  {
    slug: "image-tools",
    name: "Image Tools",
    description: "Compress, resize, crop, convert, and edit images directly in your browser — no upload needed.",
    icon: "🖼️",
    color: "#ec4899",
    gradient: "from-pink-500 to-rose-600",
    metaTitle: "Free Online Image Tools — Shah Insights",
    metaDescription: "Compress, resize, crop, rotate, convert PNG/JPG/WebP, remove background and more — all free and browser-based.",
  },
  {
    slug: "pdf-tools",
    name: "PDF Tools",
    description: "Merge, split, compress, rotate, and convert PDF files online — fast and free.",
    icon: "📄",
    color: "#ef4444",
    gradient: "from-red-500 to-orange-500",
    metaTitle: "Free PDF Tools Online — Shah Insights",
    metaDescription: "Merge, split, compress, rotate, and convert PDF files online for free. No installation required.",
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description: "JSON formatter, Base64, URL encoder, regex tester, UUID generator, hash tools and more.",
    icon: "⌨️",
    color: "#10b981",
    gradient: "from-emerald-500 to-teal-600",
    metaTitle: "Free Developer Tools Online — Shah Insights",
    metaDescription: "JSON formatter, Base64 encoder/decoder, URL encoder, UUID generator, hash generator, regex tester and more.",
  },
  {
    slug: "seo-tools",
    name: "SEO Tools",
    description: "Meta tag generator, keyword density checker, open graph generator, and more SEO utilities.",
    icon: "📈",
    color: "#f59e0b",
    gradient: "from-amber-500 to-yellow-600",
    metaTitle: "Free SEO Tools Online — Shah Insights",
    metaDescription: "Generate meta tags, check keyword density, create open graph tags, generate robots.txt and more — all free.",
  },
  {
    slug: "text-tools",
    name: "Text Tools",
    description: "Word counter, case converter, lorem ipsum generator, slug generator, and text manipulation tools.",
    icon: "📝",
    color: "#3b82f6",
    gradient: "from-blue-500 to-cyan-600",
    metaTitle: "Free Text Tools Online — Shah Insights",
    metaDescription: "Word counter, case converter, lorem ipsum, slug generator, remove duplicates and many more text tools.",
  },
  {
    slug: "calculators",
    name: "Calculators",
    description: "Age, BMI, percentage, loan, GST, discount calculators and many more.",
    icon: "🧮",
    color: "#8b5cf6",
    gradient: "from-violet-500 to-purple-600",
    metaTitle: "Free Online Calculators — Shah Insights",
    metaDescription: "Age calculator, BMI calculator, loan calculator, GST calculator, percentage calculator and more.",
  },
  {
    slug: "unit-converters",
    name: "Unit Converters",
    description: "Convert length, weight, temperature, speed, area, volume, pressure and more units.",
    icon: "🔄",
    color: "#06b6d4",
    gradient: "from-cyan-500 to-blue-600",
    metaTitle: "Free Unit Converters Online — Shah Insights",
    metaDescription: "Convert length, weight, temperature, speed, area, volume, data storage, and more units instantly.",
  },
  {
    slug: "color-tools",
    name: "Color Tools",
    description: "Color picker, hex to RGB converter, color palette generator, gradient maker and more.",
    icon: "🎨",
    color: "#f43f5e",
    gradient: "from-rose-500 to-pink-600",
    metaTitle: "Free Color Tools Online — Shah Insights",
    metaDescription: "Color picker, hex to RGB, color palette generator, gradient maker and more color utilities.",
  },
  {
    slug: "encoding-tools",
    name: "Encoding Tools",
    description: "Base64, URL, HTML, Binary, Morse code encoding and decoding tools.",
    icon: "🔐",
    color: "#64748b",
    gradient: "from-slate-500 to-gray-600",
    metaTitle: "Free Encoding & Decoding Tools — Shah Insights",
    metaDescription: "Base64, URL, HTML entity, binary, and Morse code encoding/decoding tools — all free and browser-based.",
  },
  {
    slug: "json-tools",
    name: "JSON Tools",
    description: "Format, validate, minify, diff, and convert JSON data with ease.",
    icon: "{ }",
    color: "#059669",
    gradient: "from-green-500 to-emerald-600",
    metaTitle: "Free JSON Tools Online — Shah Insights",
    metaDescription: "JSON formatter, validator, minifier, diff tool, and JSON to CSV converter — all free and instant.",
  },
  {
    slug: "security-tools",
    name: "Security Tools",
    description: "Password generator, hash calculator, JWT decoder, and encryption tools.",
    icon: "🛡️",
    color: "#dc2626",
    gradient: "from-red-600 to-rose-700",
    metaTitle: "Free Security Tools Online — Shah Insights",
    metaDescription: "Password generator, hash calculator, JWT decoder, and online encryption/decryption tools.",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
