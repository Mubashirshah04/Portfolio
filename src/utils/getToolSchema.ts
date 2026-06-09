import { toolCategories } from "./toolsConfig";

export interface SchemaObject {
  "@context": string;
  "@type": string;
  [key: string]: any;
}

export function getToolSchema(slug: string): SchemaObject[] | null {
  const allTools = toolCategories.flatMap((c) => c.tools);
  const tool = allTools.find((t) => t.slug === slug);
  if (!tool) return null;

  const baseUrl = "https://shahinsights.com";
  
  // Define default FAQs for tools
  let faqs = [
    {
      q: `Is the Online ${tool.name} tool free to use?`,
      a: `Yes, the Online ${tool.name} is 100% free with no registration, no daily usage limits, and no hidden subscription costs required.`
    },
    {
      q: `Does this ${tool.name} upload my files or private data to a server?`,
      a: `No, all operations for the ${tool.name} are performed entirely client-side in your web browser. Your images, files, or text remain secure and never leave your computer.`
    },
    {
      q: `Do I need to install any apps or software to use the ${tool.name}?`,
      a: `No installation is required. The ${tool.name} works instantly directly in any modern desktop or mobile browser, including Chrome, Safari, Firefox, and Edge.`
    }
  ];

  // Customize FAQs for specific tools
  if (slug === "remove-background") {
    faqs = [
      {
        q: "Is this AI background remover completely free?",
        a: "Yes, it is 100% free with no watermark. You can upload and process as many images as you want without any restrictions."
      },
      {
        q: "How does the background removal work without uploading to a server?",
        a: "It uses modern HTML5 canvas color-sampling and brush stroke algorithms to let you isolate the subject and clear the background right inside your browser window, ensuring maximum privacy."
      },
      {
        q: "Can I replace the background with custom colors or images?",
        a: "Absolutely! After removing the background, you can toggle transparent, pick solid colors, choose premium gradients, or upload a custom background photo to place behind your subject."
      }
    ];
  } else if (slug === "image-resizer") {
    faqs = [
      {
        q: "How can I resize an image to custom dimensions?",
        a: "Simply upload your image, select 'Custom Size' or pick a preset dimension, enter your desired width and height in pixels, choose your output format (PNG, JPEG, WebP), and click Resize."
      },
      {
        q: "Will resizing my photo reduce its visual quality?",
        a: "Our resizer uses high-quality canvas scaling. If you are scaling down, it optimizes pixels for crisp display. If you scale up, keep in mind that stretching pixels beyond their original limit can cause minor blurriness."
      },
      {
        q: "Which image formats does this resizer support?",
        a: "You can upload and convert between PNG, JPG, JPEG, and WebP formats. The resize operation is fully processed in your browser."
      }
    ];
  } else if (slug === "image-compressor") {
    faqs = [
      {
        q: "How do I compress images without losing quality?",
        a: "Upload your images, adjust the compression slider to set your desired balance between file size and image quality, and download. It uses lossy compression techniques to optimize file sizes by removing unnecessary metadata."
      },
      {
        q: "Is there a file size limit for image compression?",
        a: "Since the compression runs locally on your device, there are no strict server upload limits. You can compress large photos comfortably without waiting for uploads to complete."
      }
    ];
  } else if (slug === "bulk-image-converter") {
    faqs = [
      {
        q: "Can I convert multiple images at once?",
        a: "Yes! You can select and upload multiple images simultaneously. Set your target format (PNG, JPEG, WebP) and convert all of them in a single batch, saving time."
      },
      {
        q: "What formats can I convert my images to?",
        a: "You can convert any image (PNG, JPG, WebP) to JPEG, PNG, or WebP formats dynamically. Ideal for web designers looking to optimize asset formats."
      }
    ];
  } else if (slug === "youtube-thumbnail-downloader") {
    faqs = [
      {
        q: "How do I download a YouTube video thumbnail?",
        a: "Copy the URL of the YouTube video, paste it into the downloader box, and our tool will extract the thumbnail in multiple resolutions (Full HD 1080p, High Quality, Standard, etc.) for you to save."
      },
      {
        q: "Is it legal to download YouTube thumbnails?",
        a: "Downloading thumbnails is legal for personal use, reference, and educational purposes. If you plan to reuse someone else's thumbnail on your own video, make sure you have permission or license to avoid copyright claims."
      }
    ];
  } else if (slug === "keyword-density") {
    faqs = [
      {
        q: "What is keyword density and why is it important for SEO?",
        a: "Keyword density is the percentage of times a target keyword appears in your text relative to the total word count. Maintaining a natural density (around 1-2%) helps search engines understand your article's topic without triggering search spam penalties (keyword stuffing)."
      },
      {
        q: "How does the Keyword Density Checker work?",
        a: "Simply paste your article or content into the analyzer box. Our tool will automatically clean HTML/special characters, count the words, and display a list of the most frequent 1-word, 2-word, and 3-word phrases along with their percentage densities."
      }
    ];
  }

  const appSchema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": `${tool.name} - Free Online Tool`,
    "operatingSystem": "All",
    "applicationCategory": "UtilityApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": tool.desc,
    "url": `${baseUrl}/tools/${tool.slug}`
  };

  const faqSchema: SchemaObject = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return [appSchema, faqSchema];
}
