import type { Metadata } from "next";

import { BlogIndexView } from "@/components/blog/BlogViews";
import { indexMetadata } from "@/lib/blog-seo";

/* Re-check the schedule every 5 minutes so new posts appear on time. */
export const revalidate = 300;

export const metadata: Metadata = indexMetadata("en");

export default function BlogIndexPage() {
  return <BlogIndexView locale="en" />;
}
