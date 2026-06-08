"use client";
import dynamic from "next/dynamic";

const MergePdfClient = dynamic(() => import("./MergePdfClient"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
      Loading PDF Merger...
    </div>
  )
});

export default function MergePdfWrapper() {
  return <MergePdfClient />;
}
