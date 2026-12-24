import { postOgImage, ogSize } from "@/lib/blog-og";
import { isLocale } from "@/lib/blog";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Rescale blog article";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  return postOgImage(isLocale(lang) ? lang : "en", slug);
}
