import type { Metadata } from "next";

import {
  STRINGS,
  blogPath,
  languageAlternates,
  postPath,
  type Locale,
  type Post,
} from "./blog";
import { SITE_NAME, SITE_URL } from "./site";

export function indexMetadata(locale: Locale): Metadata {
  const t = STRINGS[locale];
  return {
    title: `${t.blogTitle} | ${SITE_NAME}`,
    description: t.blogDescription,
    alternates: { canonical: blogPath(locale), languages: languageAlternates() },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: t.blogTitle,
      description: t.blogDescription,
      url: blogPath(locale),
      locale: t.tag.replace("-", "_"),
    },
  };
}

export function postMetadata(post: Post): Metadata {
  const t = STRINGS[post.locale];
  const url = postPath(post.locale, post.slug);
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url, languages: languageAlternates(post.slug) },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title: post.title,
      description: post.description,
      url,
      locale: t.tag.replace("-", "_"),
      publishedTime: post.date.toISOString(),
      authors: [SITE_NAME],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export function postJsonLd(post: Post) {
  const url = `${SITE_URL}${postPath(post.locale, post.slug)}`;
  const t = STRINGS[post.locale];
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      inLanguage: t.tag,
      datePublished: post.date.toISOString(),
      dateModified: post.date.toISOString(),
      mainEntityOfPage: url,
      url,
      image: `${url}/opengraph-image`,
      keywords: post.keywords.join(", "),
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-icon` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}${blogPath(post.locale)}` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
}
