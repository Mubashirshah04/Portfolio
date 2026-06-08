"use client";
import dynamic from "next/dynamic";

const PdfToImageClient = dynamic(() => import("./PdfToImageClient"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
      Loading PDF Converter...
    </div>
  )
});

export default function PdfToImageWrapper() {
  return <PdfToImageClient />;
}
