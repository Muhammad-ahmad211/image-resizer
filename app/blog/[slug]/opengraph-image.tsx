import { postOgImage, ogSize } from "@/lib/blog-og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Rescale blog article";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return postOgImage("en", (await params).slug);
}
