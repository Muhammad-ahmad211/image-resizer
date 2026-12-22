import { ImageResponse } from "next/og";

/* iOS ignores SVG icons, so the home-screen icon is rendered as a PNG. */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f2683c",
        }}
      >
        <svg width="140" height="140" viewBox="6 6 20 20">
          <path
            d="M9 21V11h4M23 11v10h-4M13 11l10 10"
            stroke="#fff"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
