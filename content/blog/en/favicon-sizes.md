---
title: Favicon Sizes 2027 — The Complete Guide (16, 32, 48, 180, 192, 512)
description: Which favicon sizes you actually need for browsers, Google search, iPhone home screens and Android — with the HTML tags and how to create them from one image.
keywords: favicon size, favicon dimensions, apple touch icon size, favicon 32x32, android icon size, how to make a favicon
---
A favicon is the small icon in browser tabs, bookmarks and Google search results. It is tiny, but a missing or blurry favicon makes a site look unfinished. Here are the sizes that matter today — far fewer than old guides suggest.

## The favicon sizes you need

| File | Size | Used by |
| --- | --- | --- |
| favicon.ico | 16 × 16, 32 × 32, 48 × 48 (inside one file) | Legacy browsers, the default /favicon.ico request |
| icon.svg | Scalable | Modern browsers (can adapt to dark mode) |
| apple-touch-icon.png | 180 × 180 | iPhone and iPad home screen |
| icon-192.png | 192 × 192 | Android home screen (web manifest) |
| icon-512.png | 512 × 512 | Android splash screen, PWA install |

## Favicons in Google search

Google shows favicons next to results. Its guidelines ask for a square icon that is a **multiple of 48 × 48 px** (48, 96, 144...), at a stable URL that Google can crawl. An SVG favicon also works.

## The HTML

Place these in your page head:

- a link with rel *icon* to /favicon.ico (sizes 32x32)
- a link with rel *icon* to /icon.svg (type image/svg+xml)
- a link with rel *apple-touch-icon* to /apple-touch-icon.png
- a link with rel *manifest* to /site.webmanifest, which lists the 192 and 512 px icons

Frameworks such as Next.js and most CMSs generate these tags automatically when you add the icon files.

## Design tips

- **Simple shapes** — a letter, a bold symbol. Details vanish at 16 px.
- **High contrast** — test on light and dark browser tabs.
- **Square canvas** with a little padding.
- **No thin text** — it becomes unreadable.

## How to create all sizes from one image

1. Start with a square logo of at least **512 × 512 px**.
2. Open the [image resizer](/) and add it.
3. Use **Presets → Favicon 64**, **Avatar 128/256/512**, or type 180 × 180 and 192 × 192.
4. Export as **PNG** to keep transparency.
5. Download each size. For favicon.ico, combine the 16/32/48 PNGs with any ICO converter, or serve an SVG/PNG icon instead.

## Frequently asked questions

### What is the standard favicon size?

32 × 32 px for browser tabs, but provide 180 × 180 for Apple and 192/512 for Android too.

### Can a favicon be a PNG?

Yes. All modern browsers accept PNG and SVG favicons. ICO is only needed for very old browsers and the default /favicon.ico request.

### Why isn't my favicon showing in Google?

Make sure it is square, a multiple of 48 px, linked in the page head and not blocked by robots.txt. Google can take days or weeks to update it.

## The bottom line

You need a 32 px tab icon (ICO or SVG), a 180 × 180 Apple touch icon and 192/512 px icons for Android. Make them from one square 512 px logo and your site will look polished everywhere.
