"use client";

import { ImageIcon } from "./Icons";
import { MAX_IMAGES } from "@/hooks/useImageTool";
import type { ToolId } from "@/lib/types";

interface DropzoneProps {
  /** Opens the file picker; the tool is applied once an image loads. */
  onBrowse: (tool?: ToolId) => void;
  onSample: () => void;
}

export function Dropzone({ onBrowse, onSample }: DropzoneProps) {
  return (
    <section
      className="dropzone"
      tabIndex={0}
      aria-label="Add an image"
      onClick={(e) => {
        // Let the nested buttons handle their own clicks.
        if ((e.target as HTMLElement).closest("button, a")) return;
        onBrowse();
      }}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onBrowse();
        }
      }}
    >
      <div className="dz-inner">
        <div className="dz-frame">
          <ImageIcon />
        </div>
        <p className="dz-title">Drop images to get started</p>
        <p>
          or{" "}
          <button type="button" className="link-btn" onClick={() => onBrowse()}>
            browse your files
          </button>{" "}
          · paste with <kbd>Ctrl</kbd>+<kbd>V</kbd>
        </p>
        <button type="button" className="ghost-btn" onClick={onSample}>
          Try a sample image
        </button>

        <p className="dz-note">
          Up to {MAX_IMAGES} images at once · JPG · PNG · WebP · GIF — processed locally, never
          uploaded.
        </p>
      </div>
    </section>
  );
}
