/* Single source of truth for SEO copy. The visible FAQ and the FAQPage
   JSON-LD are both generated from FAQ below, so they cannot drift apart —
   Google requires them to match. */

/**
 * The site's public origin, used for canonical URLs, Open Graph, JSON-LD,
 * robots.txt and sitemap.xml.
 * 1. NEXT_PUBLIC_SITE_URL — set this once you have a custom domain.
 * 2. VERCEL_PROJECT_PRODUCTION_URL — set automatically by Vercel.
 * 3. localhost, for local development.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`.replace(/\/$/, "");
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "Rescale";

/* ~60 characters so Google shows it whole; main keyword first. */
export const SITE_TITLE = "Image Resizer — Resize Multiple Images Online Free | Rescale";

/* ~155 characters: the snippet under the title in search results. */
export const SITE_DESCRIPTION =
  "Free online image resizer. Resize up to 20 photos at once by pixels, percentage or preset size, then download as JPG, PNG or WebP. No signup, no uploads.";

export const SOCIAL_DESCRIPTION =
  "Resize up to 20 images at once, right in your browser. Free, private, no uploads, no watermark.";

export const OG_IMAGE_ALT = "Rescale — free online image resizer that resizes up to 20 images at once";

export const KEYWORDS = [
  "image resizer",
  "resize image",
  "resize image online",
  "bulk image resizer",
  "resize multiple images",
  "batch resize images",
  "photo resizer",
  "resize image in kb",
  "reduce image size",
  "resize image for instagram",
  "resize jpg",
  "resize png",
];

export const FEATURE_LIST = [
  "Resize up to 20 images at once with the same settings",
  "Resize by pixel dimensions, percentage or preset size",
  "Presets for Instagram, YouTube, X, Facebook, LinkedIn, HD/4K screens and avatars",
  "Lock aspect ratio; fit, fill or stretch to an exact size",
  "Export as JPG, PNG or WebP with a quality control and live file-size readout",
  "Download all resized images as one ZIP file",
  "Runs entirely in the browser — images are never uploaded",
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: "How do I resize multiple images at once?",
    a: "Drop or select up to 20 images together. Set the width, percentage or a preset once and it applies to every image, with each one keeping its own proportions when the aspect-ratio lock is on. Click Download all to get every resized image in a single ZIP file.",
  },
  {
    q: "Are my images uploaded to a server?",
    a: "No. Every image is decoded, resized and re-encoded by your own browser using the HTML5 Canvas API. Nothing is sent to a server, so there is no upload wait and nothing is stored.",
  },
  {
    q: "How do I resize an image without losing quality?",
    a: "Keep the aspect-ratio lock on so the image is not stretched, and export as PNG or WebP for graphics or a high-quality JPG (85–92) for photos. Rescale uses progressive downscaling for large reductions, which keeps edges sharp.",
  },
  {
    q: "Can I resize an image to a specific file size in KB?",
    a: "Yes. Reduce the pixel dimensions and lower the JPG or WebP quality slider while watching the live readout, which shows the exact new file size and the percentage saved. Adjust until you are under your target, such as 100 KB or 1 MB.",
  },
  {
    q: "What size should an Instagram photo be?",
    a: "Instagram uses 1080 × 1080 px for square posts, 1080 × 1350 px for portrait posts and 1080 × 1920 px for Stories and Reels. Pick the matching preset and choose Fill to crop to the exact shape or Fit to keep the whole image.",
  },
  {
    q: "Is this image resizer free?",
    a: "Yes. It is completely free with no account, no sign-up and no watermark.",
  },
  {
    q: "What image formats are supported?",
    a: "You can open JPG, PNG, WebP and GIF files, and export as JPG, PNG or WebP. If your browser cannot encode WebP, Rescale falls back to PNG automatically.",
  },
  {
    q: "Does it work on mobile?",
    a: "Yes. The layout adapts to phones and tablets, and all processing runs on the device, so it works the same on iPhone, Android and desktop.",
  },
];

export function webApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Rescale Image Resizer",
    url: `${SITE_URL}/`,
    description:
      "Free browser-based tool to resize one or many images at once by pixels, percentage or preset size. All processing happens on the user's device — no uploads.",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any (modern web browser)",
    browserRequirements: "Requires JavaScript and HTML5 Canvas",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: FEATURE_LIST,
    screenshot: `${SITE_URL}/opengraph-image`,
    creator: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
  };
}

/** Lets Google show "Rescale" as the site name in results. */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "Rescale Image Resizer",
    url: `${SITE_URL}/`,
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
