import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogPostView } from "@/components/blog/BlogViews";
import { DEFAULT_LOCALE, LOCALES, POST_ORDER, getPost, isLocale, isPublished } from "@/lib/blog";
import { postMetadata } from "@/lib/blog-seo";

export const revalidate = 300;

export function generateStaticParams() {
  return LOCALES.filter((l) => l !== DEFAULT_LOCALE).flatMap((lang) =>
    POST_ORDER.filter((slug) => isPublished(slug)).map((slug) => ({ lang, slug })),
  );
}

function load(lang: string, slug: string) {
  if (!isLocale(lang) || lang === DEFAULT_LOCALE || !isPublished(slug)) return null;
  return getPost(lang, slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = load(lang, slug);
  return post ? postMetadata(post) : {};
}

export default async function LocalizedBlogPost({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const post = load(lang, slug);
  if (!post) notFound();
  return <BlogPostView post={post} />;
}
