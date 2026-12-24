import Link from "next/link";

import { BrandMark, ShieldIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader({ blogHref = "/blog", blogLabel = "Blog" }: { blogHref?: string; blogLabel?: string }) {
  return (
    <header className="topbar" id="top">
      <Link href="/" className="brand" aria-label="Rescale image resizer — home">
        <span className="brand-mark" aria-hidden="true">
          <BrandMark />
        </span>
        <span className="brand-text">
          <b>Rescale</b>
          <i>darkroom for the browser</i>
        </span>
      </Link>
      <div className="topbar-actions">
        <Link href={blogHref} className="topbar-link">
          {blogLabel}
        </Link>
        <span className="privacy-pill" title="Images never leave this device">
          <ShieldIcon />
          100% on-device
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
