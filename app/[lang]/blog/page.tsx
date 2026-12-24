import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogIndexView } from "@/components/blog/BlogViews";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/blog";
import { indexMetadata } from "@/lib/blog-seo";

export const revalidate = 300;
export const dynamicParams = false;

/** English lives at /blog; this route serves the other languages. */
export function generateStaticParams() {
  return LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((lang) => ({ lang }));
}

function localeOf(lang: string): Locale | null {
  return isLocale(lang) && lang !== DEFAULT_LOCALE ? lang : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const locale = localeOf((await params).lang);
  return locale ? indexMetadata(locale) : {};
}

export default async function LocalizedBlogIndex({ params }: PageProps<"/[lang]/blog">) {
  const locale = localeOf((await params).lang);
  if (!locale) notFound();
  return <BlogIndexView locale={locale} />;
}
