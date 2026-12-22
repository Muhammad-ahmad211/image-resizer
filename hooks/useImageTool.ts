"use client";

/* =========================================================
   The Rescale controller: all tool state, plus the debounced
   render -> encode pipeline that feeds the preview.
   ========================================================= */

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";

import * as BgRemove from "@/lib/bgremove";
import * as Engine from "@/lib/engine";
import * as Upscale from "@/lib/upscale";
import { outputFilename } from "@/lib/filename";
import { PRESETS } from "@/lib/presets";
import { createZip, type ZipEntry } from "@/lib/zip";
import type {
  BgRemoveOptions,
  Dimensions,
  FitMode,
  OutputFormat,
  ResizeMode,
  Rgb,
  SourceImage,
  ToolId,
  UpscaleOptions,
} from "@/lib/types";

/** Resize output bigger than this is refused outright. */
const MAX_RESIZE_PIXELS = 120_000_000;
/** Upscale output bigger than this is refused outright. */
const MAX_UPSCALE_PIXELS = 40_000_000;
/** Debounce before a render starts, and how long before the spinner shows. */
const RENDER_DELAY = 110;
const BUSY_DELAY = 170;

export interface BgState extends BgRemoveOptions {
  keyMode: "auto" | "pick";
}

const UP_DEFAULTS: UpscaleOptions = { scale: 2, sharpen: 40, denoise: false };
const BG_DEFAULTS: BgState = {
  keyMode: "auto",
  key: null,
  tolerance: 30,
  softness: 2,
  connected: true,
  despill: true,
  fill: "transparent",
};

/** How many images can be resized together. */
export const MAX_IMAGES = 20;

/**
 * Which typed value drives the batch size.
 * none   – nothing typed yet: every image keeps its own size
 * width  – aspect locked, every image gets this width
 * height – aspect locked, every image gets this height
 * box    – exact width × height for every image (preset, or lock off)
 */
type Anchor = "none" | "width" | "height" | "box";

interface State {
  /** Every loaded image; the settings apply to all of them. */
  sources: SourceImage[];
  /** Index of the image shown in the preview. */
  active: number;
  anchor: Anchor;
  tool: ToolId;
  mode: ResizeMode;
  width: number;
  height: number;
  lockAspect: boolean;
  percent: number;
  presetIndex: number;
  fit: FitMode;
  format: OutputFormat;
  /** 0..1, as the canvas encoder wants it. */
  quality: number;
  up: UpscaleOptions;
  bg: BgState;
}

const INITIAL: State = {
  sources: [],
  active: 0,
  anchor: "none",
  tool: "resize",
  mode: "dimensions",
  width: 0,
  height: 0,
  lockAspect: true,
  percent: 100,
  presetIndex: -1,
  fit: "contain",
  format: "image/jpeg",
  quality: 0.85,
  up: { ...UP_DEFAULTS },
  bg: { ...BG_DEFAULTS },
};

type Action =
  | { type: "add"; sources: SourceImage[]; tool?: ToolId | null }
  | { type: "remove"; index: number }
  | { type: "select"; index: number }
  | { type: "clear" }
  | { type: "reset" }
  | { type: "tool"; tool: ToolId }
  | { type: "mode"; mode: ResizeMode }
  | { type: "width"; value: number }
  | { type: "height"; value: number }
  | { type: "toggleLock" }
  | { type: "percent"; value: number }
  | { type: "preset"; index: number }
  | { type: "fit"; fit: FitMode }
  | { type: "format"; format: OutputFormat }
  | { type: "quality"; value: number }
  | { type: "up"; patch: Partial<UpscaleOptions> }
  | { type: "bg"; patch: Partial<BgState> };

/** Cutting out to transparency needs an alpha-capable format. */
function needsAlpha(state: State): boolean {
  return state.tool === "removebg" && state.bg.fill === "transparent";
}

/** Swap JPG for PNG when the current settings require transparency. */
function enforceFormat(state: State): State {
  if (needsAlpha(state) && state.format === "image/jpeg") {
    return { ...state, format: "image/png" };
  }
  return state;
}

function activeSource(state: State): SourceImage | null {
  return state.sources[state.active] ?? null;
}

/**
 * Keep the width/height fields describing the active image: with the aspect
 * locked, the value that was not typed follows that image's proportions.
 */
function syncDims(state: State): State {
  const img = activeSource(state);
  if (!img) return state;
  switch (state.anchor) {
    case "none":
      return { ...state, width: img.width, height: img.height };
    case "width":
      return {
        ...state,
        height: Math.max(1, Math.round((state.width * img.height) / img.width)),
      };
    case "height":
      return {
        ...state,
        width: Math.max(1, Math.round((state.height * img.width) / img.height)),
      };
    default:
      return state;
  }
}

/** The settings that decide an image's output size. */
type SizeSettings = Pick<
  State,
  "tool" | "mode" | "percent" | "width" | "height" | "anchor" | "lockAspect" | "up"
>;

/** The output size for one image under the current (shared) settings. */
function targetFor(state: SizeSettings, img: Dimensions): Dimensions {
  if (state.tool === "upscale") {
    return {
      width: Math.round(img.width * state.up.scale),
      height: Math.round(img.height * state.up.scale),
    };
  }
  if (state.tool === "removebg") return { width: img.width, height: img.height };
  if (state.mode === "percent") {
    return Engine.computeTarget({ ...state, mode: "percent" }, img);
  }
  // Dimensions and Presets.
  if (state.anchor === "none") return { width: img.width, height: img.height };
  if (state.lockAspect && state.anchor === "width") {
    return {
      width: state.width,
      height: Math.max(1, Math.round((state.width * img.height) / img.width)),
    };
  }
  if (state.lockAspect && state.anchor === "height") {
    return {
      width: Math.max(1, Math.round((state.height * img.width) / img.height)),
      height: state.height,
    };
  }
  return { width: Math.max(1, state.width), height: Math.max(1, state.height) };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      if (!action.sources.length) return state;
      if (!state.sources.length) {
        return enforceFormat(
          syncDims({
            ...INITIAL,
            format: state.format,
            quality: state.quality,
            sources: action.sources,
            tool: action.tool || "resize",
            up: { ...UP_DEFAULTS },
            bg: { ...BG_DEFAULTS },
          }),
        );
      }
      // Adding to a batch keeps the settings and shows the first new image.
      return syncDims({
        ...state,
        sources: [...state.sources, ...action.sources],
        active: state.sources.length,
      });
    }

    case "remove": {
      const sources = state.sources.filter((_, i) => i !== action.index);
      if (!sources.length) return { ...INITIAL, format: state.format, quality: state.quality };
      let active = state.active;
      if (action.index < active || active >= sources.length) active = Math.max(0, active - 1);
      return syncDims({ ...state, sources, active });
    }

    case "select":
      if (!state.sources[action.index]) return state;
      return syncDims({ ...state, active: action.index });

    case "clear":
      return { ...INITIAL, format: state.format, quality: state.quality };

    case "reset":
      if (!state.sources.length) return state;
      return syncDims({
        ...INITIAL,
        sources: state.sources,
        active: state.active,
        up: { ...UP_DEFAULTS },
        bg: { ...BG_DEFAULTS },
      });

    case "tool":
      return enforceFormat({ ...state, tool: action.tool });

    case "mode": {
      // Entering Percent, seed the slider from the dimensions already set.
      const img = activeSource(state);
      if (action.mode === "percent" && img) {
        const percent = Engine.clamp(Math.round((state.width / img.width) * 100), 1, 400);
        return { ...state, mode: action.mode, percent };
      }
      return { ...state, mode: action.mode };
    }

    case "width": {
      const width = action.value;
      const img = activeSource(state);
      const height =
        state.lockAspect && img
          ? Math.max(1, Math.round((width * img.height) / img.width))
          : state.height;
      return {
        ...state,
        width,
        height,
        presetIndex: -1,
        anchor: state.lockAspect ? "width" : "box",
      };
    }

    case "height": {
      const height = action.value;
      const img = activeSource(state);
      const width =
        state.lockAspect && img
          ? Math.max(1, Math.round((height * img.width) / img.height))
          : state.width;
      return {
        ...state,
        width,
        height,
        presetIndex: -1,
        anchor: state.lockAspect ? "height" : "box",
      };
    }

    case "toggleLock": {
      const lockAspect = !state.lockAspect;
      const img = activeSource(state);
      if (lockAspect && img) {
        return {
          ...state,
          lockAspect,
          anchor: state.anchor === "none" ? "none" : "width",
          height: Math.max(1, Math.round((state.width * img.height) / img.width)),
        };
      }
      return { ...state, lockAspect, anchor: state.anchor === "none" ? "none" : "box" };
    }

    case "percent":
      return { ...state, percent: Engine.clamp(Math.round(action.value), 1, 400) };

    case "preset": {
      const preset = PRESETS[action.index];
      if (!preset) return state;
      return {
        ...state,
        presetIndex: action.index,
        width: preset.w,
        height: preset.h,
        anchor: "box",
      };
    }

    case "fit":
      return { ...state, fit: action.fit };

    case "format":
      return { ...state, format: action.format };

    case "quality":
      return { ...state, quality: action.value };

    case "up":
      return { ...state, up: { ...state.up, ...action.patch } };

    case "bg": {
      const bg = { ...state.bg, ...action.patch };
      // Switching back to auto detection drops any eyedropped colour.
      if (action.patch.keyMode === "auto") bg.key = null;
      return enforceFormat({ ...state, bg });
    }

    default:
      return state;
  }
}

export interface Output {
  blob: Blob;
  url: string;
  target: Dimensions;
  /** The image this result was rendered from. */
  source: SourceImage;
}

export interface BatchProgress {
  done: number;
  total: number;
}

/** Resize one image to `target` with the current fit and format settings. */
function renderResize(
  source: SourceImage,
  target: Dimensions,
  fit: FitMode,
  format: OutputFormat,
): HTMLCanvasElement {
  const differ = Engine.aspectsDiffer(target.width, target.height, source.width, source.height);
  return Engine.render(
    source,
    target.width,
    target.height,
    differ ? fit : "stretch",
    format === "image/jpeg" ? "#ffffff" : null,
  );
}

function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Give the download a moment to start before the URL goes away.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function useImageTool(notify: (message: string) => void) {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const [latestOutput, setOutput] = useState<Output | null>(null);
  const [busy, setBusy] = useState(false);
  const [batch, setBatch] = useState<BatchProgress | null>(null);
  /** Key colour the auto-detector settled on, for the swatch. */
  const [detected, setDetected] = useState<{ source: SourceImage; key: Rgb } | null>(null);

  const runIdRef = useRef(0);
  const outputUrlRef = useRef<string | null>(null);
  const prevSourcesRef = useRef<SourceImage[]>([]);
  /** Count of images loaded so far, read when more files arrive. */
  const countRef = useRef(0);
  /* Held in a ref so an unstable `notify` never restarts the render pipeline. */
  const notifyRef = useRef(notify);
  useEffect(() => {
    notifyRef.current = notify;
  }, [notify]);

  const source = activeSource(state);

  /* ---- Object-URL hygiene ------------------------------- */

  useEffect(() => {
    const kept = new Set(state.sources);
    for (const prev of prevSourcesRef.current) {
      if (!kept.has(prev)) URL.revokeObjectURL(prev.url);
    }
    prevSourcesRef.current = state.sources;
    countRef.current = state.sources.length;
  }, [state.sources]);

  const publishOutput = useCallback((next: Output | null) => {
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
    outputUrlRef.current = next ? next.url : null;
    setOutput(next);
  }, []);

  /* Results rendered for another image are hidden until the new one lands. */
  const output = latestOutput && latestOutput.source === source ? latestOutput : null;
  const detectedKey = detected && detected.source === source ? detected.key : null;

  /* ---- Loading ------------------------------------------ */

  const addSources = useCallback((sources: SourceImage[], tool?: ToolId | null) => {
    dispatch({ type: "add", sources, tool });
  }, []);

  const openFiles = useCallback(
    (files: FileList | File[] | null, tool?: ToolId | null) => {
      if (!files || !files.length) return;
      const images = Array.from(files).filter((f) => f.type && f.type.startsWith("image/"));
      if (!images.length) {
        notifyRef.current("That doesn't look like an image.");
        return;
      }

      const room = MAX_IMAGES - countRef.current;
      if (room <= 0) {
        notifyRef.current(`You can resize up to ${MAX_IMAGES} images at a time.`);
        return;
      }
      const accepted = images.slice(0, room);
      // Reserve the slots now so a second drop before decoding finishes
      // cannot overshoot the limit.
      countRef.current += accepted.length;

      Promise.allSettled(accepted.map((file) => Engine.loadFile(file))).then((results) => {
        const loaded: SourceImage[] = [];
        let failed = 0;
        for (const r of results) {
          if (r.status === "fulfilled") loaded.push(r.value);
          else failed++;
        }
        countRef.current -= failed;
        addSources(loaded, tool);

        const notes: string[] = [];
        if (images.length > accepted.length) {
          notes.push(`Only ${MAX_IMAGES} images at a time — ${images.length - accepted.length} skipped.`);
        }
        if (failed) notes.push(`${failed} file${failed > 1 ? "s" : ""} couldn't be opened.`);
        if (notes.length) notifyRef.current(notes.join(" "));
      });
    },
    [addSources],
  );

  const loadSample = useCallback(() => {
    const canvas = Engine.makeSample(1600, 1000);
    canvas.toBlob((blob) => {
      if (!blob) {
        notifyRef.current("Couldn't generate the sample image.");
        return;
      }
      Engine.loadBlob(blob, "rescale-sample.png")
        .then((s) => addSources([s]))
        .catch((err: Error) => notifyRef.current(err.message));
    }, "image/png");
  }, [addSources]);

  const clearSource = useCallback(() => {
    runIdRef.current++; // orphan any render in flight
    publishOutput(null);
    setDetected(null);
    setBusy(false);
    dispatch({ type: "clear" });
  }, [publishOutput]);

  const removeImage = useCallback((index: number) => {
    dispatch({ type: "remove", index });
  }, []);

  const selectImage = useCallback((index: number) => {
    dispatch({ type: "select", index });
  }, []);

  /* ---- Derived values ----------------------------------- */

  const { sources, tool, mode, width, height, percent, fit, format, quality, up, bg } = state;
  const { anchor, lockAspect } = state;

  /** The size the active image will be resized to. */
  const target = useMemo<Dimensions | null>(
    () =>
      source
        ? targetFor({ tool, mode, percent, width, height, anchor, lockAspect, up }, source)
        : null,
    [source, tool, mode, percent, width, height, anchor, lockAspect, up],
  );

  /** Fit controls matter when any image's proportions would change. */
  const showFit = useMemo(() => {
    if (tool !== "resize" || !sources.length) return false;
    const s: SizeSettings = { tool, mode, percent, width, height, anchor, lockAspect, up };
    return sources.some((img) => {
      const t = targetFor(s, img);
      return Engine.aspectsDiffer(t.width, t.height, img.width, img.height);
    });
  }, [sources, tool, mode, percent, width, height, anchor, lockAspect, up]);

  /* ---- Render pipeline (preview of the active image) ---- */

  useEffect(() => {
    if (!source || !target) return;

    const runId = ++runIdRef.current;
    const stale = () => runId !== runIdRef.current;

    const busyTimer = setTimeout(() => setBusy(true), BUSY_DELAY);

    const renderTimer = setTimeout(async () => {
      const finish = () => {
        clearTimeout(busyTimer);
        if (!stale()) setBusy(false);
      };

      let canvas: HTMLCanvasElement;

      try {
        if (tool === "resize") {
          if (target.width * target.height > MAX_RESIZE_PIXELS) {
            finish();
            notifyRef.current("That target size is too large to render.");
            return;
          }
          canvas = renderResize(source, target, fit, format);
        } else {
          if (tool === "upscale" && target.width * target.height > MAX_UPSCALE_PIXELS) {
            finish();
            notifyRef.current("Upscaled size would exceed 40 MP — try a smaller factor.");
            return;
          }

          // Upscale / cut-out block the main thread for a while: show the
          // spinner and let the browser paint it before starting.
          clearTimeout(busyTimer);
          setBusy(true);
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => setTimeout(resolve, 0)),
          );
          if (stale()) return;

          if (tool === "upscale") {
            canvas = Upscale.run(source, up);
          } else {
            const result = BgRemove.run(source, bg);
            canvas = result.canvas;
            if (bg.keyMode === "auto") setDetected({ source, key: result.key });
          }
        }
      } catch (err) {
        finish();
        notifyRef.current(`Processing failed: ${(err as Error).message}`);
        return;
      }

      try {
        const blob = await Engine.encode(canvas, format, quality);
        if (stale()) return;

        publishOutput({ blob, url: URL.createObjectURL(blob), target, source });

        if (format === "image/webp" && blob.type !== "image/webp") {
          notifyRef.current(
            `WebP export isn't available here — saved as ${blob.type.split("/")[1]?.toUpperCase() ?? "PNG"}.`,
          );
        }
      } catch (err) {
        notifyRef.current(`Encoding failed: ${(err as Error).message}`);
      } finally {
        finish();
      }
    }, RENDER_DELAY);

    return () => {
      clearTimeout(busyTimer);
      clearTimeout(renderTimer);
    };
    // `target` is memoised, so this re-runs exactly when an input changes.
  }, [source, target, tool, fit, format, quality, up, bg, publishOutput]);

  /* ---- Actions ------------------------------------------ */

  const pickKeyAt = useCallback(
    (x: number, y: number) => {
      if (!source) return;
      const key = BgRemove.pickColor(source, x, y);
      setDetected({ source, key });
      dispatch({ type: "bg", patch: { key } });
    },
    [source],
  );

  /** Download the previewed (active) image only. */
  const download = useCallback(() => {
    if (!output) return;
    const a = document.createElement("a");
    a.href = output.url;
    a.download = filenameFor(state, source, output.target, output.blob.type);
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, [output, state, source]);

  /** Resize every image with the current settings and save them as one ZIP. */
  const downloadAll = useCallback(async () => {
    if (batch) return;
    const snapshot = state;
    const list = snapshot.sources;
    if (!list.length) return;
    if (list.length === 1) {
      download();
      return;
    }

    setBatch({ done: 0, total: list.length });
    const entries: ZipEntry[] = [];
    const used = new Set<string>();
    let skipped = 0;
    let fellBack = false;

    try {
      for (let i = 0; i < list.length; i++) {
        // Let the progress label paint between images.
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
        const img = list[i];
        const t = targetFor(snapshot, img);
        if (t.width * t.height > MAX_RESIZE_PIXELS) {
          skipped++;
        } else {
          const canvas = renderResize(img, t, snapshot.fit, snapshot.format);
          const blob = await Engine.encode(canvas, snapshot.format, snapshot.quality);
          if (blob.type !== snapshot.format) fellBack = true;
          entries.push({ name: uniqueName(filenameFor(snapshot, img, t, blob.type), used), blob });
        }
        setBatch({ done: i + 1, total: list.length });
      }

      if (!entries.length) {
        notifyRef.current("Those target sizes are too large to render.");
        return;
      }
      const zip = await createZip(entries);
      saveBlob(zip, `rescale-${entries.length}-images.zip`);

      const notes: string[] = [];
      if (skipped) notes.push(`${skipped} image${skipped > 1 ? "s were" : " was"} too large and skipped.`);
      if (fellBack) notes.push("WebP isn't available here — some files were saved as PNG.");
      notifyRef.current(notes.length ? notes.join(" ") : `Saved ${entries.length} images.`);
    } catch (err) {
      notifyRef.current(`Batch failed: ${(err as Error).message}`);
    } finally {
      setBatch(null);
    }
  }, [batch, state, download]);

  const copy = useCallback(async () => {
    if (!output) return;
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
      notifyRef.current("Clipboard copy isn't supported in this browser.");
      return;
    }
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ [output.blob.type]: output.blob }),
      ]);
      notifyRef.current("Copied image to clipboard.");
    } catch {
      notifyRef.current("Couldn't copy — try downloading instead.");
    }
  }, [output]);

  return {
    state,
    dispatch,
    /** The image shown in the preview. */
    source,
    output,
    busy,
    /** Progress of a "Download all" run, or null when idle. */
    batch,
    target,
    showFit,
    needsAlpha: needsAlpha(state),
    /** Colour shown in the cut-out swatch: eyedropped, else auto-detected. */
    keySwatch: bg.key ?? detectedKey,
    openFiles,
    loadSample,
    clearSource,
    removeImage,
    selectImage,
    pickKeyAt,
    download,
    downloadAll,
    copy,
  };
}

function filenameFor(
  state: State,
  source: SourceImage | null,
  target: Dimensions,
  type: string,
): string {
  return outputFilename(source?.name, target, state.tool, type || state.format, state.up.scale);
}

/** `photo.jpg`, then `photo-2.jpg`, `photo-3.jpg`… */
function uniqueName(name: string, used: Set<string>): string {
  let candidate = name;
  const dot = name.lastIndexOf(".");
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : "";
  for (let n = 2; used.has(candidate.toLowerCase()); n++) candidate = `${stem}-${n}${ext}`;
  used.add(candidate.toLowerCase());
  return candidate;
}

/** Everything the panel components need, in one object. */
export type ImageTool = ReturnType<typeof useImageTool>;
