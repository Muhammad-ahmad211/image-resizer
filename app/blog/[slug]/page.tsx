import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostView } from "@/components/blog/BlogViews";
import { POST_ORDER, getPost, isPublished } from "@/lib/blog";
import { postMetadata } from "@/lib/blog-seo";

export const revalidate = 300;

/* Only posts already live are prerendered; later ones render on first
   request after their publish time. */
export function generateStaticParams() {
  return POST_ORDER.filter((slug) => isPublished(slug)).map((slug) => ({ slug }));
}

function load(slug: string) {
  return isPublished(slug) ? getPost("en", slug) : null;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = load((await params).slug);
  return post ? postMetadata(post) : {};
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = load((await params).slug);
  if (!post) notFound();
  return <BlogPostView post={post} />;
}
