import { ImageResponse } from "next/og";

import { getPost, type Locale } from "./blog";

export const ogSize = { width: 1200, height: 630 };

/** Share card for a post. Hindi falls back to the English title, because the
    built-in OG font has no Devanagari glyphs. */
export function postOgImage(locale: Locale, slug: string) {
  const post = getPost(locale, slug);
  const title = (locale === "hi" ? getPost("en", slug)?.title : post?.title) ?? "Rescale Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#f4f1ec",
          color: "#1e1b17",
          fontFamily: "sans-serif",
          borderBottom: "18px solid #f2683c",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#f2683c",
              display: "flex",
            }}
          />
          Rescale Blog
        </div>
        <div style={{ fontSize: title.length > 60 ? 60 : 72, lineHeight: 1.1, letterSpacing: -1.5 }}>
          {title}
        </div>
        <div style={{ fontSize: 28, color: "#5c554c" }}>Free online image resizer · rescale</div>
      </div>
    ),
    ogSize,
  );
}
