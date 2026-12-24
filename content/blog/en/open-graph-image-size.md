---
title: Open Graph Image Size (1200 × 630) — Link Preview Images Explained
description: The ideal og:image size for link previews on Facebook, LinkedIn, X, WhatsApp and Slack — 1200 × 630 explained, plus the meta tags and common mistakes.
keywords: open graph image size, og image size, link preview image size, og:image dimensions, social share image size, 1200x630
---
When someone shares your web page, the preview card — image, title and description — decides whether people click. That image comes from the page's **Open Graph** tags. Get its size right once, and every share looks professional.

## The ideal Open Graph image size

| Property | Recommendation |
| --- | --- |
| Size | **1200 × 630 px** |
| Aspect ratio | 1.91:1 |
| Minimum | 600 × 315 px (smaller images get a tiny thumbnail layout) |
| File size | Under about 1 MB (some apps ignore files over 5 MB) |
| Format | JPG or PNG (WebP isn't supported everywhere) |

1200 × 630 works on Facebook, LinkedIn (1200 × 627 is close enough), X large cards, WhatsApp, Slack, Discord and iMessage.

## The meta tags

Add these to each page's head:

- **og:image** — the full, absolute URL of the image (https://...).
- **og:image:width** and **og:image:height** — 1200 and 630.
- **og:image:alt** — a short description.
- **twitter:card** set to *summary_large_image* for a big preview on X.

Most website builders and frameworks (WordPress SEO plugins, Shopify, Next.js) let you set these per page.

## Design tips

- **Keep text in the centre** — some apps crop the edges or show a square version.
- **Large, short headline** — previews are small on phones.
- **Brand it** — your logo or site name in a corner.
- **Avoid tiny details** — they disappear at preview size.

## Common mistakes

- **Relative URLs** (/images/og.png) — many crawlers need the full https:// address.
- **Image too small** — anything under 600 px wide gets a small side thumbnail.
- **Huge files** — WhatsApp and some apps skip images over a few hundred KB to a few MB.
- **Cached old image** — platforms cache previews. Use Facebook's Sharing Debugger or LinkedIn's Post Inspector to refresh.

## How to create a 1200 × 630 image

1. Open the [image resizer](/) and add your image.
2. Turn the lock off and enter **1200 × 630**.
3. Choose **Fill** to crop to 1.91:1 without stretching.
4. Export as JPG at quality ~85 (or PNG for text-heavy graphics) and check that the file is well under 1 MB.

## Frequently asked questions

### What size should an og:image be?

1200 × 630 px, 1.91:1, under about 1 MB.

### Why is my link preview not showing an image?

Common causes: missing og:image tag, a relative URL, an image blocked by robots.txt, or a cached preview. Use the platform's debugger tool to re-scrape.

### Do I need a different image for X (Twitter)?

No. X uses og:image when no twitter:image is set; 1200 × 630 displays well as a large card. See [X image sizes](/blog/x-twitter-image-sizes) for the rest.

## The bottom line

Use a 1200 × 630 JPG or PNG under 1 MB with an absolute URL, keep the important content centred, and every share of your site will look polished.
