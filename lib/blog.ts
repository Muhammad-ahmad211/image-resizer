/* =========================================================
   Blog: posts, languages and the daily publishing schedule.

   Posts live in content/blog/<lang>/<slug>.md. Post N in POST_ORDER
   goes live N-1 days after SCHEDULE_START. Blog pages revalidate every
   few minutes, so a post appears on its own at its time — no redeploy.
   ========================================================= */

import fs from "node:fs";
import path from "node:path";

export const LOCALES = ["en", "es", "pt", "fr", "de", "hi"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** First post: 24 Dec 2026, 18:00 Pakistan time (UTC+5) = 13:00 UTC. */
export const SCHEDULE_START = Date.UTC(2026, 11, 24, 13, 0, 0);
const DAY = 24 * 60 * 60 * 1000;

/** Publishing order: one post per day. */
export const POST_ORDER = [
  "how-to-resize-an-image-without-losing-quality",
  "instagram-image-size-guide",
  "how-to-reduce-image-size-in-kb",
  "how-to-resize-multiple-images-at-once",
  "youtube-thumbnail-size",
  "jpg-vs-png-vs-webp",
  "how-to-resize-an-image-on-iphone",
  "how-to-resize-an-image-on-android",
  "how-to-resize-an-image-on-windows",
  "how-to-resize-an-image-on-mac",
  "passport-photo-size-guide",
  "resize-photo-and-signature-for-online-forms",
  "facebook-image-sizes",
  "best-image-size-for-websites",
  "linkedin-image-sizes",
  "x-twitter-image-sizes",
  "tiktok-image-sizes",
  "profile-picture-sizes",
  "aspect-ratio-explained",
  "pixels-dpi-and-print-size",
  "how-to-compress-images-for-email",
  "how-to-convert-png-to-jpg",
  "what-is-webp",
  "pinterest-pin-size",
  "ecommerce-product-image-size",
  "open-graph-image-size",
  "crop-vs-resize",
  "favicon-sizes",
  "image-seo-guide",
  "wallpaper-sizes",
] as const;

export function publishAt(slug: string): Date | null {
  const index = (POST_ORDER as readonly string[]).indexOf(slug);
  return index < 0 ? null : new Date(SCHEDULE_START + index * DAY);
}

/** `BLOG_PREVIEW=1 npm run dev` shows every post early. Ignored in production. */
const PREVIEW_ALL =
  process.env.NODE_ENV !== "production" && process.env.BLOG_PREVIEW === "1";

export function isPublished(slug: string, now = Date.now()): boolean {
  const at = publishAt(slug);
  return Boolean(at && (PREVIEW_ALL || at.getTime() <= now));
}

export interface PostMeta {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  keywords: string[];
  date: Date;
  /** Rough reading time in minutes. */
  minutes: number;
}

export interface Post extends PostMeta {
  body: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

/** `---\nkey: value\n---\nbody` → fields + body. */
function parseFrontmatter(raw: string): { fields: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { fields: {}, body: raw };
  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) fields[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return { fields, body: match[2] };
}

export function getPost(locale: Locale, slug: string): Post | null {
  const date = publishAt(slug);
  if (!date) return null;
  let raw: string;
  try {
    raw = fs.readFileSync(path.join(CONTENT_DIR, locale, `${slug}.md`), "utf8");
  } catch {
    return null;
  }
  const { fields, body } = parseFrontmatter(raw);
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    locale,
    title: fields.title ?? slug,
    description: fields.description ?? "",
    keywords: (fields.keywords ?? "").split(",").map((k) => k.trim()).filter(Boolean),
    date,
    minutes: Math.max(1, Math.round(words / 220)),
    body,
  };
}

/** Published posts in a language, newest first. */
export function listPublished(locale: Locale, now = Date.now()): PostMeta[] {
  return POST_ORDER.filter((slug) => isPublished(slug, now))
    .map((slug) => getPost(locale, slug))
    .filter((p): p is Post => Boolean(p))
    .map(({ body: _body, ...meta }) => meta)
    .reverse();
}

/** Languages a post exists in. */
export function localesFor(slug: string): Locale[] {
  return LOCALES.filter((l) => fs.existsSync(path.join(CONTENT_DIR, l, `${slug}.md`)));
}

/* ---- URLs ------------------------------------------------ */

export function blogPath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "/blog" : `/${locale}/blog`;
}

export function postPath(locale: Locale, slug: string): string {
  return `${blogPath(locale)}/${slug}`;
}

/** hreflang map for a post (or for the blog index when slug is omitted). */
export function languageAlternates(slug?: string): Record<string, string> {
  const locales = slug ? localesFor(slug) : [...LOCALES];
  const map: Record<string, string> = {};
  for (const l of locales) map[l] = slug ? postPath(l, slug) : blogPath(l);
  map["x-default"] = slug ? postPath(DEFAULT_LOCALE, slug) : blogPath(DEFAULT_LOCALE);
  return map;
}

/* ---- Interface text --------------------------------------- */

export interface BlogStrings {
  languageName: string;
  /** BCP 47 tag for dates and og:locale. */
  tag: string;
  blogTitle: string;
  blogDescription: string;
  readMore: string;
  minRead: string;
  published: string;
  related: string;
  backToBlog: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  home: string;
  noPosts: string;
}

export const STRINGS: Record<Locale, BlogStrings> = {
  en: {
    languageName: "English",
    tag: "en-US",
    blogTitle: "Image Resizing Blog — Guides, Sizes & Tips",
    blogDescription:
      "Practical guides to resizing, compressing and preparing images: social media sizes, file size in KB, formats and more.",
    readMore: "Read article",
    minRead: "min read",
    published: "Published",
    related: "Keep reading",
    backToBlog: "All articles",
    ctaTitle: "Resize your images now — free",
    ctaText: "Resize up to 20 images at once in your browser. No sign-up, no uploads, no watermark.",
    ctaButton: "Open the image resizer",
    home: "Home",
    noPosts: "The first article is coming soon.",
  },
  es: {
    languageName: "Español",
    tag: "es-ES",
    blogTitle: "Blog de redimensionar imágenes — guías, tamaños y consejos",
    blogDescription:
      "Guías prácticas para redimensionar, comprimir y preparar imágenes: tamaños para redes sociales, peso en KB, formatos y más.",
    readMore: "Leer artículo",
    minRead: "min de lectura",
    published: "Publicado",
    related: "Sigue leyendo",
    backToBlog: "Todos los artículos",
    ctaTitle: "Redimensiona tus imágenes ahora, gratis",
    ctaText:
      "Redimensiona hasta 20 imágenes a la vez en tu navegador. Sin registro, sin subir archivos y sin marca de agua.",
    ctaButton: "Abrir el redimensionador",
    home: "Inicio",
    noPosts: "El primer artículo llegará pronto.",
  },
  pt: {
    languageName: "Português",
    tag: "pt-BR",
    blogTitle: "Blog de redimensionar imagens — guias, tamanhos e dicas",
    blogDescription:
      "Guias práticos para redimensionar, comprimir e preparar imagens: tamanhos para redes sociais, peso em KB, formatos e mais.",
    readMore: "Ler artigo",
    minRead: "min de leitura",
    published: "Publicado",
    related: "Continue lendo",
    backToBlog: "Todos os artigos",
    ctaTitle: "Redimensione suas imagens agora, grátis",
    ctaText:
      "Redimensione até 20 imagens de uma vez no navegador. Sem cadastro, sem upload e sem marca d'água.",
    ctaButton: "Abrir o redimensionador",
    home: "Início",
    noPosts: "O primeiro artigo chega em breve.",
  },
  fr: {
    languageName: "Français",
    tag: "fr-FR",
    blogTitle: "Blog redimensionnement d'images — guides, tailles et astuces",
    blogDescription:
      "Guides pratiques pour redimensionner, compresser et préparer vos images : tailles réseaux sociaux, poids en Ko, formats et plus.",
    readMore: "Lire l'article",
    minRead: "min de lecture",
    published: "Publié le",
    related: "À lire aussi",
    backToBlog: "Tous les articles",
    ctaTitle: "Redimensionnez vos images maintenant, gratuitement",
    ctaText:
      "Redimensionnez jusqu'à 20 images à la fois dans votre navigateur. Sans inscription, sans envoi, sans filigrane.",
    ctaButton: "Ouvrir l'outil",
    home: "Accueil",
    noPosts: "Le premier article arrive bientôt.",
  },
  de: {
    languageName: "Deutsch",
    tag: "de-DE",
    blogTitle: "Bildgrößen-Blog — Anleitungen, Formate und Tipps",
    blogDescription:
      "Praktische Anleitungen zum Verkleinern, Komprimieren und Vorbereiten von Bildern: Social-Media-Größen, Dateigröße in KB, Formate und mehr.",
    readMore: "Artikel lesen",
    minRead: "Min. Lesezeit",
    published: "Veröffentlicht",
    related: "Weiterlesen",
    backToBlog: "Alle Artikel",
    ctaTitle: "Bilder jetzt kostenlos verkleinern",
    ctaText:
      "Bis zu 20 Bilder gleichzeitig im Browser skalieren. Ohne Anmeldung, ohne Upload, ohne Wasserzeichen.",
    ctaButton: "Bildgrößen-Tool öffnen",
    home: "Startseite",
    noPosts: "Der erste Artikel erscheint in Kürze.",
  },
  hi: {
    languageName: "हिन्दी",
    tag: "hi-IN",
    blogTitle: "इमेज रिसाइज़ ब्लॉग — गाइड, साइज़ और टिप्स",
    blogDescription:
      "इमेज को रिसाइज़, कंप्रेस और तैयार करने की आसान गाइड: सोशल मीडिया साइज़, KB में फ़ाइल साइज़, फ़ॉर्मैट और बहुत कुछ।",
    readMore: "लेख पढ़ें",
    minRead: "मिनट में पढ़ें",
    published: "प्रकाशित",
    related: "और पढ़ें",
    backToBlog: "सभी लेख",
    ctaTitle: "अभी अपनी इमेज रिसाइज़ करें — मुफ़्त",
    ctaText:
      "ब्राउज़र में एक साथ 20 इमेज तक रिसाइज़ करें। न साइन-अप, न अपलोड, न वॉटरमार्क।",
    ctaButton: "इमेज रिसाइज़र खोलें",
    home: "होम",
    noPosts: "पहला लेख जल्द आ रहा है।",
  },
};

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(STRINGS[locale].tag, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Karachi",
  }).format(date);
}
