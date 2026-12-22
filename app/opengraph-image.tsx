import { ImageResponse } from "next/og";

import { OG_IMAGE_ALT } from "@/lib/site";

/* The preview card shown when the site is shared on social media or chat. */

export const alt = OG_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#f2683c";

function Mark({ size: s }: { size: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="7" fill={ACCENT} />
      <path
        d="M9 21V11h4M23 11v10h-4M13 11l10 10"
        stroke="#fff"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Image() {
  const tiles = [
    { w: 220, h: 150, c: "#f2683c" },
    { w: 150, h: 150, c: "#c8407a" },
    { w: 120, h: 180, c: "#3b2a8c" },
    { w: 150, h: 112, c: "#2f8f83" },
  ];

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
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark size={60} />
          <div style={{ fontSize: 38, fontWeight: 700 }}>Rescale</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Free Online Image Resizer
          </div>
          <div style={{ fontSize: 34, color: "#5c554c" }}>
            Resize up to 20 images at once · JPG, PNG, WebP · No uploads
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
          {tiles.map((t, i) => (
            <div
              key={i}
              style={{
                width: t.w,
                height: t.h,
                background: t.c,
                borderRadius: 14,
                boxShadow: "0 10px 30px rgba(0,0,0,.18)",
              }}
            />
          ))}
          <div
            style={{
              marginLeft: "auto",
              flexShrink: 0,
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              padding: "18px 30px",
              borderRadius: 14,
              background: ACCENT,
              color: "#fff",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            Download all (.zip)
          </div>
        </div>
      </div>
    ),
    size,
  );
}
