import { Metadata } from "next";
import MergePdfWrapper from "./MergePdfWrapper";

export const metadata: Metadata = {
  title: "Merge PDF Online - Combine Multiple PDF Files - Shah Insights",
  description: "Free and secure online tool to merge multiple PDF files into one. Fast, private, and works entirely in your browser without uploading files to a server.",
  keywords: "merge pdf, combine pdf, join pdf files, free pdf merger, secure pdf tools",
};

export default function MergePdfPage() {
  return <MergePdfWrapper />;
}
