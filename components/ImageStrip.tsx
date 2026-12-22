"use client";

import { MAX_IMAGES } from "@/hooks/useImageTool";
import type { SourceImage } from "@/lib/types";

interface ImageStripProps {
  sources: SourceImage[];
  active: number;
  onSelect: (index: number) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
}

/** Thumbnails of every loaded image: click to preview, × to drop one. */
export function ImageStrip({ sources, active, onSelect, onRemove, onAdd }: ImageStripProps) {
  return (
    <div className="strip" role="listbox" aria-label="Images">
      {sources.map((img, i) => (
        <div
          key={img.url}
          className={i === active ? "strip-item is-active" : "strip-item"}
          title={`${img.name} · ${img.width} × ${img.height}`}
        >
          <button
            type="button"
            role="option"
            aria-selected={i === active}
            className="strip-thumb"
            onClick={() => onSelect(i)}
          >
            {/* Local object URL — nothing for next/image to optimise. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt={img.name} />
          </button>
          <button
            type="button"
            className="strip-remove"
            aria-label={`Remove ${img.name}`}
            onClick={() => onRemove(i)}
          >
            ×
          </button>
        </div>
      ))}

      {sources.length < MAX_IMAGES && (
        <button type="button" className="strip-add" onClick={onAdd} title="Add images">
          +
        </button>
      )}
    </div>
  );
}
