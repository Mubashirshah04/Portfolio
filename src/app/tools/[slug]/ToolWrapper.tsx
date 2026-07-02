"use client";
import React from "react";
import dynamic from "next/dynamic";
import { createClient } from "@/utils/supabase/client";

// Loading Skeletons
const Loading = () => (
  <div style={{ padding: "3rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
    <div className="skeleton" style={{ height: "40px", width: "40%" }}></div>
    <div className="skeleton" style={{ height: "180px", width: "100%" }}></div>
    <div className="skeleton" style={{ height: "46px", width: "20%" }}></div>
  </div>
);

// Map slugs to dynamic component imports
const components: Record<string, React.ComponentType<any>> = {
  // AI Tools
  "ai-summarizer": dynamic(() => import("@/components/tools/ai/AiSummarizer"), { loading: Loading, ssr: false }),
  "ai-paraphraser": dynamic(() => import("@/components/tools/ai/AiParaphraser"), { loading: Loading, ssr: false }),
  "ai-grammar-checker": dynamic(() => import("@/components/tools/ai/AiGrammarChecker"), { loading: Loading, ssr: false }),
  "ai-email-writer": dynamic(() => import("@/components/tools/ai/AiEmailWriter"), { loading: Loading, ssr: false }),
  "ai-translator": dynamic(() => import("@/components/tools/ai/AiTranslator"), { loading: Loading, ssr: false }),
  "ai-humanizer": dynamic(() => import("@/components/tools/ai/AiHumanizer"), { loading: Loading, ssr: false }),
  "ai-story": dynamic(() => import("@/components/tools/ai/AiStory"), { loading: Loading, ssr: false }),

  // Image Tools
  "image-compressor": dynamic(() => import("@/components/tools/image/ImageCompressor"), { loading: Loading, ssr: false }),
  "image-resizer": dynamic(() => import("@/components/tools/image/ImageResizer"), { loading: Loading, ssr: false }),
  "background-remover": dynamic(() => import("@/components/tools/image/BackgroundRemover"), { loading: Loading, ssr: false }),
  "png-to-jpg": dynamic(() => import("@/components/tools/image/PngToJpg"), { loading: Loading, ssr: false }),
  "jpg-to-png": dynamic(() => import("@/components/tools/image/JpgToPng"), { loading: Loading, ssr: false }),
  "webp-converter": dynamic(() => import("@/components/tools/image/WebpConverter"), { loading: Loading, ssr: false }),
  "image-cropper": dynamic(() => import("@/components/tools/image/ImageCropper"), { loading: Loading, ssr: false }),
  "image-rotator": dynamic(() => import("@/components/tools/image/ImageRotator"), { loading: Loading, ssr: false }),
  "svg-to-png": dynamic(() => import("@/components/tools/image/SvgToPng"), { loading: Loading, ssr: false }),
  "png-to-ico": dynamic(() => import("@/components/tools/image/PngToIco"), { loading: Loading, ssr: false }),
  "rgb-to-hex": dynamic(() => import("@/components/tools/image/RgbHexConverter"), { loading: Loading, ssr: false }),
  "favicon-generator": dynamic(() => import("@/components/tools/image/FaviconGenerator"), { loading: Loading, ssr: false }),
  "image-metadata-viewer": dynamic(() => import("@/components/tools/image/ImageMetadataViewer"), { loading: Loading, ssr: false }),
  "exif-remover": dynamic(() => import("@/components/tools/image/ExifRemover"), { loading: Loading, ssr: false }),
  "ocr-scanner": dynamic(() => import("@/components/tools/image/OcrScanner"), { loading: Loading, ssr: false }),

  // PDF Tools
  "merge-pdf": dynamic(() => import("@/components/tools/pdf/MergePdf"), { loading: Loading, ssr: false }),
  "split-pdf": dynamic(() => import("@/components/tools/pdf/SplitPdf"), { loading: Loading, ssr: false }),
  "compress-pdf": dynamic(() => import("@/components/tools/pdf/CompressPdf"), { loading: Loading, ssr: false }),
  "rotate-pdf": dynamic(() => import("@/components/tools/pdf/RotatePdf"), { loading: Loading, ssr: false }),
  "pdf-to-image": dynamic(() => import("@/components/tools/pdf/PdfToImage"), { loading: Loading, ssr: false }),
  "extract-pdf-pages": dynamic(() => import("@/components/tools/pdf/ExtractPdfPages"), { loading: Loading, ssr: false }),
  "delete-pdf-pages": dynamic(() => import("@/components/tools/pdf/DeletePdfPages"), { loading: Loading, ssr: false }),
  "pdf-to-zip": dynamic(() => import("@/components/tools/pdf/PdfToZip"), { loading: Loading, ssr: false }),

  // Developer Tools
  "instant-share": dynamic(() => import("@/components/tools/developer/InstantShare"), { loading: Loading, ssr: false }),
  "json-formatter": dynamic(() => import("@/components/tools/developer/JsonFormatter"), { loading: Loading, ssr: false }),
  "base64-encoder-decoder": dynamic(() => import("@/components/tools/developer/Base64EncoderDecoder"), { loading: Loading, ssr: false }),
  "url-encoder-decoder": dynamic(() => import("@/components/tools/developer/UrlEncoderDecoder"), { loading: Loading, ssr: false }),
  "uuid-generator": dynamic(() => import("@/components/tools/developer/UuidGenerator"), { loading: Loading, ssr: false }),
  "hash-generator": dynamic(() => import("@/components/tools/developer/HashGenerator"), { loading: Loading, ssr: false }),
  "jwt-decoder": dynamic(() => import("@/components/tools/developer/JwtDecoder"), { loading: Loading, ssr: false }),
  "regex-tester": dynamic(() => import("@/components/tools/developer/RegexTester"), { loading: Loading, ssr: false }),
  "markdown-preview": dynamic(() => import("@/components/tools/developer/MarkdownPreview"), { loading: Loading, ssr: false }),
  "code-formatters": dynamic(() => import("@/components/tools/developer/CodeFormatters"), { loading: Loading, ssr: false }),
  "code-minifiers": dynamic(() => import("@/components/tools/developer/CodeMinifiers"), { loading: Loading, ssr: false }),
  "cron-generator": dynamic(() => import("@/components/tools/developer/CronGenerator"), { loading: Loading, ssr: false }),
  "unix-timestamp": dynamic(() => import("@/components/tools/developer/UnixTimestamp"), { loading: Loading, ssr: false }),
  "color-picker": dynamic(() => import("@/components/tools/developer/ColorPicker"), { loading: Loading, ssr: false }),

  // Text Tools
  "word-counter": dynamic(() => import("@/components/tools/text/WordCounter"), { loading: Loading, ssr: false }),
  "case-converter": dynamic(() => import("@/components/tools/text/CaseConverter"), { loading: Loading, ssr: false }),
  "lorem-ipsum": dynamic(() => import("@/components/tools/text/LoremIpsum"), { loading: Loading, ssr: false }),
  "slug-generator": dynamic(() => import("@/components/tools/text/SlugGenerator"), { loading: Loading, ssr: false }),
  "remove-duplicate-lines": dynamic(() => import("@/components/tools/text/RemoveDuplicates"), { loading: Loading, ssr: false }),
  "reverse-text": dynamic(() => import("@/components/tools/text/ReverseText"), { loading: Loading, ssr: false }),
  "invisible-character": dynamic(() => import("@/components/tools/text/InvisibleCharacter"), { loading: Loading, ssr: false }),
  "bold-text-generator": dynamic(() => import("@/components/tools/text/BoldTextGenerator"), { loading: Loading, ssr: false }),
  "small-caps-generator": dynamic(() => import("@/components/tools/text/SmallCapsGenerator"), { loading: Loading, ssr: false }),
  "upside-down-text": dynamic(() => import("@/components/tools/text/UpsideDownText"), { loading: Loading, ssr: false }),
  "online-notepad": dynamic(() => import("@/components/tools/text/OnlineNotepad"), { loading: Loading, ssr: false }),
  "word-combiner": dynamic(() => import("@/components/tools/text/WordCombiner"), { loading: Loading, ssr: false }),
  "morse-code": dynamic(() => import("@/components/tools/text/MorseCode"), { loading: Loading, ssr: false }),
  "text-to-binary": dynamic(() => import("@/components/tools/text/TextToBinary"), { loading: Loading, ssr: false }),
  "speech-to-text": dynamic(() => import("@/components/tools/text/SpeechToText"), { loading: Loading, ssr: false }),
  "text-to-speech": dynamic(() => import("@/components/tools/text/TextToSpeech"), { loading: Loading, ssr: false }),

  // Calculators
  "age-calculator": dynamic(() => import("@/components/tools/calculators/AgeCalculator"), { loading: Loading, ssr: false }),
  "bmi-calculator": dynamic(() => import("@/components/tools/calculators/BmiCalculator"), { loading: Loading, ssr: false }),
  "percentage-calculator": dynamic(() => import("@/components/tools/calculators/PercentageCalculator"), { loading: Loading, ssr: false }),
  "loan-calculator": dynamic(() => import("@/components/tools/calculators/LoanCalculator"), { loading: Loading, ssr: false }),
  "gst-calculator": dynamic(() => import("@/components/tools/calculators/GstCalculator"), { loading: Loading, ssr: false }),
  "vat-calculator": dynamic(() => import("@/components/tools/calculators/VatCalculator"), { loading: Loading, ssr: false }),
  "emi-calculator": dynamic(() => import("@/components/tools/calculators/EmiCalculator"), { loading: Loading, ssr: false }),
  "discount-calculator": dynamic(() => import("@/components/tools/calculators/DiscountCalculator"), { loading: Loading, ssr: false }),
  "hours-calculator": dynamic(() => import("@/components/tools/calculators/HoursCalculator"), { loading: Loading, ssr: false }),
  "date-difference": dynamic(() => import("@/components/tools/calculators/DateDifference"), { loading: Loading, ssr: false }),
  "unit-converter": dynamic(() => import("@/components/tools/calculators/UnitConverter"), { loading: Loading, ssr: false }),

  // SEO Tools
  "meta-tag-generator": dynamic(() => import("@/components/tools/seo/MetaTagGenerator"), { loading: Loading, ssr: false }),
  "open-graph-generator": dynamic(() => import("@/components/tools/seo/OpenGraphGenerator"), { loading: Loading, ssr: false }),
  "robots-txt-generator": dynamic(() => import("@/components/tools/seo/RobotsGenerator"), { loading: Loading, ssr: false }),
  "keyword-density": dynamic(() => import("@/components/tools/seo/KeywordDensity"), { loading: Loading, ssr: false }),
  "twitter-card-generator": dynamic(() => import("@/components/tools/seo/TwitterCardGenerator"), { loading: Loading, ssr: false }),
  "sitemap-generator": dynamic(() => import("@/components/tools/seo/SitemapGenerator"), { loading: Loading, ssr: false }),
  "keyword-counter": dynamic(() => import("@/components/tools/seo/KeywordCounter"), { loading: Loading, ssr: false }),
};

export default function ToolWrapper({ slug }: { slug: string }) {
  const Comp = components[slug];
  const supabase = createClient();

  const handleContainerClick = async (e: React.MouseEvent) => {
    try {
      const target = e.target as HTMLElement;
      const clickable = target.closest("button, a");
      if (!clickable) return;

      const text = clickable.textContent?.toLowerCase() || "";
      const isDownload = clickable.hasAttribute("download") || text.includes("download") || text.includes("save") || text.includes("export");
      const isTask = text.includes("compress") || text.includes("convert") || text.includes("format") || text.includes("generate") || text.includes("merge") || text.includes("split") || text.includes("run") || text.includes("calculate");

      if (isDownload || isTask) {
        const ua = window.navigator.userAgent;
        let os = "Unknown";
        if (ua.indexOf("Win") !== -1) os = "Windows";
        if (ua.indexOf("Mac") !== -1) os = "MacOS";
        if (ua.indexOf("Android") !== -1) os = "Android";
        if (ua.indexOf("iPhone") !== -1) os = "iOS";

        let browser = "Unknown";
        if (ua.indexOf("Chrome") !== -1) browser = "Chrome";
        else if (ua.indexOf("Firefox") !== -1) browser = "Firefox";
        else if (ua.indexOf("Safari") !== -1) browser = "Safari";

        const deviceType = /Mobile|Android|iPhone/i.test(ua) ? "Mobile" : "Desktop";

        await supabase.from("analytics").insert({
          event_type: isDownload ? "download" : "task_completion",
          path: `/tools/${slug}`,
          browser: browser,
          os: os,
          device_type: deviceType,
          source: "Direct",
        });
      }
    } catch (err) {
      console.error("Failed to track event:", err);
    }
  };

  if (!Comp) {
    return <div style={{ padding: "2rem", color: "var(--brand-danger)", fontWeight: 600 }}>This tool component could not be found or loaded.</div>;
  }

  return (
    <div onClick={handleContainerClick}>
      <Comp />
    </div>
  );
}
