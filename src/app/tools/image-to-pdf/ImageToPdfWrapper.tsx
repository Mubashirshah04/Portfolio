"use client";
import dynamic from "next/dynamic";

const ImageToPdfClient = dynamic(() => import("./ImageToPdfClient"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
      Loading Image to PDF Tool...
    </div>
  )
});

export default function ImageToPdfWrapper() {
  return <ImageToPdfClient />;
}
