import Link from "next/link";

import { SiteHeader } from "@/components/SiteHeader";
import {
  LOCALES,
  STRINGS,
  blogPath,
  formatDate,
  listPublished,
  localesFor,
  postPath,
  type Locale,
  type Post,
} from "@/lib/blog";
import { postJsonLd } from "@/lib/blog-seo";
import { headings, renderMarkdown } from "@/lib/markdown";

function LanguageSwitch({ current, hrefFor }: { current: Locale; hrefFor: (l: Locale) => string | null }) {
  return (
    <nav className="lang-switch" aria-label="Language">
      {LOCALES.map((l) => {
        const href = hrefFor(l);
        if (!href) return null;
        return l === current ? (
          <span key={l} aria-current="true">
            {STRINGS[l].languageName}
          </span>
        ) : (
          <Link key={l} href={href} hrefLang={l} lang={l}>
            {STRINGS[l].languageName}
          </Link>
        );
      })}
    </nav>
  );
}

function BlogFooter({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  return (
    <footer className="footer">
      <nav className="footer-nav" aria-label="Site">
        <Link href="/">{t.home}</Link>
        <Link href={blogPath(locale)}>Blog</Link>
      </nav>
      <p className="footer-copy">© {new Date().getFullYear()} Rescale.</p>
    </footer>
  );
}

function Cta({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  return (
    <section className="blog-cta">
      <h2>{t.ctaTitle}</h2>
      <p>{t.ctaText}</p>
      <Link href="/" className="primary-btn">
        {t.ctaButton}
      </Link>
    </section>
  );
}

export function BlogIndexView({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  const posts = listPublished(locale);

  return (
    <>
      <SiteHeader blogHref={blogPath(locale)} />
      <main className="blog" lang={locale}>
        <div className="blog-wrap">
          <LanguageSwitch current={locale} hrefFor={(l) => blogPath(l)} />
          <h1>{t.blogTitle}</h1>
          <p className="lede">{t.blogDescription}</p>

          {posts.length ? (
            <ul className="post-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <article>
                    <p className="post-meta">
                      <time dateTime={p.date.toISOString()}>{formatDate(p.date, locale)}</time> ·{" "}
                      {p.minutes} {t.minRead}
                    </p>
                    <h2>
                      <Link href={postPath(locale, p.slug)}>{p.title}</Link>
                    </h2>
                    <p>{p.description}</p>
                    <Link href={postPath(locale, p.slug)} className="read-more">
                      {t.readMore} →
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p>{t.noPosts}</p>
          )}

          <Cta locale={locale} />
        </div>
      </main>
      <BlogFooter locale={locale} />
    </>
  );
}

export function BlogPostView({ post }: { post: Post }) {
  const { locale } = post;
  const t = STRINGS[locale];
  const available = localesFor(post.slug);
  const toc = headings(post.body);
  const related = listPublished(locale)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <SiteHeader blogHref={blogPath(locale)} />
      <main className="blog" lang={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd(post)) }}
        />
        <article className="blog-wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{t.home}</Link> / <Link href={blogPath(locale)}>Blog</Link>
          </nav>
          <LanguageSwitch
            current={locale}
            hrefFor={(l) => (available.includes(l) ? postPath(l, post.slug) : null)}
          />

          <h1>{post.title}</h1>
          <p className="post-meta">
            {t.published}{" "}
            <time dateTime={post.date.toISOString()}>{formatDate(post.date, locale)}</time> ·{" "}
            {post.minutes} {t.minRead}
          </p>

          {toc.length > 2 && (
            <nav className="toc" aria-label="Contents">
              <ol>
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="prose">{renderMarkdown(post.body)}</div>

          <Cta locale={locale} />

          {related.length > 0 && (
            <section className="related">
              <h2>{t.related}</h2>
              <ul>
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={postPath(locale, p.slug)}>{p.title}</Link>
                  </li>
                ))}
              </ul>
              <Link href={blogPath(locale)} className="read-more">
                ← {t.backToBlog}
              </Link>
            </section>
          )}
        </article>
      </main>
      <BlogFooter locale={locale} />
    </>
  );
}
