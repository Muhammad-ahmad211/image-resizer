import { BrandMark, ShieldIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ToolApp } from "@/components/ToolApp";
import { FAQ } from "@/lib/site";

export default function Home() {
  return (
    <>
      <header className="topbar" id="top">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <BrandMark />
          </span>
          <span className="brand-text">
            <b>Rescale</b>
            <i>darkroom for the browser</i>
          </span>
        </div>
        <div className="topbar-actions">
          <span className="privacy-pill" title="Images never leave this device">
            <ShieldIcon />
            100% on-device
          </span>
          <ThemeToggle />
        </div>
      </header>

      <div className="layout">
        {/* Ad rails appear at >=1240px and collapse once an image is loaded.
            To monetise, drop your <ins class="adsbygoogle"> unit into .ad-slot
            and load the AdSense script with next/script in app/layout.tsx. */}
        <aside className="ad-rail ad-rail--left" aria-hidden="true">
          <div className="ad-slot" />
        </aside>

        <main className="stage-wrap">
          <ToolApp />
        </main>

        <aside className="ad-rail ad-rail--right" aria-hidden="true">
          <div className="ad-slot" />
        </aside>
      </div>

      {/* ===== Indexable content — server-rendered, no JS required ===== */}
      <section className="page-copy" id="about">
        <div className="copy-wrap">
          <h1>Free Online Image Resizer — Resize Multiple Images at Once</h1>
          <p className="lede">
            Resize one photo or up to 20 at the same time, in seconds and entirely in your browser.
            Set an exact size in pixels, scale by percentage or pick a preset for Instagram,
            YouTube or Full HD, then download every image in one ZIP. There is no account, no
            watermark and no upload: every pixel is processed on your own device.
          </p>

          <h2 id="how-to">How to resize an image online</h2>
          <ol className="steps">
            <li>
              <strong>Add your images.</strong> Drag files onto the page, click to browse, or
              paste from the clipboard with <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>V</kbd>. Add up to
              20 JPG, PNG, WebP or GIF images at once.
            </li>
            <li>
              <strong>Choose a size.</strong> Enter a width or height in pixels, scale by
              percentage, or pick a ready-made size such as 1920×1080 or a 1080×1080 Instagram
              post. Keep the lock on and every image keeps its own aspect ratio.
            </li>
            <li>
              <strong>Set the output.</strong> Export as JPG, PNG or WebP and use the quality
              slider while the live readout shows the exact new file size and how much smaller it
              is.
            </li>
            <li>
              <strong>Download.</strong> Save the image you are previewing, or click{" "}
              <em>Download all</em> to get every resized image in a single ZIP file.
            </li>
          </ol>

          <h2>Bulk image resizer: resize many photos at once</h2>
          <p>
            Resizing a folder of photos one by one is slow. With Rescale you add up to 20 images,
            choose the size once, and the same settings are applied to all of them. With the
            aspect-ratio lock on, a width of 1200 px makes every photo 1200 px wide while each
            keeps its natural height, so nothing is stretched. Click any thumbnail to preview it,
            remove the ones you do not need, and download the whole batch as a ZIP.
          </p>

          <h2>Resize by pixels, percentage or preset</h2>
          <p>
            Set exact dimensions in pixels, shrink or enlarge by a percentage, or choose a preset
            for screens, social media and avatars. When the target shape differs from the
            original you can fit (letterbox), fill (centre-crop) or stretch. Large reductions use
            progressive downscaling, so edges stay sharp instead of jagged.
          </p>

          <h3>Image sizes for social media</h3>
          <ul>
            <li>Instagram post: 1080 × 1080 px (square) or 1080 × 1350 px (portrait)</li>
            <li>Instagram Story, Reel or TikTok: 1080 × 1920 px</li>
            <li>YouTube thumbnail: 1280 × 720 px</li>
            <li>X (Twitter) post: 1600 × 900 px</li>
            <li>Facebook cover: 820 × 312 px</li>
            <li>LinkedIn banner: 1584 × 396 px</li>
          </ul>

          <h2>Reduce image size in KB or MB</h2>
          <p>
            Need a photo under 100 KB for a form, or under 1 MB for email? Lower the pixel
            dimensions and the JPG or WebP quality while the live readout shows the exact output
            size. Smaller dimensions and a quality of 70–85 usually cut a phone photo from several
            megabytes to a few hundred kilobytes with no visible difference.
          </p>

          <h2>Private by design</h2>
          <p>
            Most online image tools upload your file, process it on their servers and keep it for
            some period of time. Rescale does none of that. The page is statically rendered and
            every tool runs client-side; there is no backend and no cookies. We only count
            anonymous page views with cookieless Vercel Web Analytics — your images are never
            sent anywhere.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          {/* Same source as the FAQPage JSON-LD in app/layout.tsx, which Google
              requires to match the visible text. */}
          {FAQ.map((item) => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <nav className="footer-nav" aria-label="Page sections">
          <a href="#top">Tool</a>
          <a href="#how-to">How&nbsp;to</a>
          <a href="#faq">FAQ</a>
          <a href="#about">About</a>
        </nav>
        <p className="footer-note">
          Rescale runs entirely in your browser using the Canvas API — no uploads, no cookies,
          only anonymous page-view counts.
        </p>
        <p className="footer-copy">
          © {new Date().getFullYear()} Rescale. Platform names are trademarks of their respective
          owners and are used only to describe image sizes.
        </p>
      </footer>
    </>
  );
}
