"use client";

import { DownloadIcon } from "./Icons";
import { ImageStrip } from "./ImageStrip";
import { Readout } from "./Readout";
import { CutoutPanel } from "./panels/CutoutPanel";
import { ResizePanel } from "./panels/ResizePanel";
import { UpscalePanel } from "./panels/UpscalePanel";
import { MAX_IMAGES, type ImageTool } from "@/hooks/useImageTool";
import type { OutputFormat } from "@/lib/types";

interface PanelProps {
  tool: ImageTool;
  onAdd: () => void;
}

export function Panel({ tool, onAdd }: PanelProps) {
  const { state, dispatch, source, output, target, showFit, needsAlpha, keySwatch, batch } = tool;
  if (!source) return null;
  const count = state.sources.length;

  return (
    <aside className="panel">
      <div className="panel-file">
        <div className="pf-name">
          {count} image{count > 1 ? "s" : ""}{" "}
          <span className="pf-limit">· max {MAX_IMAGES}</span>
        </div>
        <div className="pf-actions">
          <button type="button" className="mini-btn" onClick={onAdd} disabled={count >= MAX_IMAGES}>
            Add
          </button>
          <button
            type="button"
            className="mini-btn mini-btn--danger"
            onClick={tool.clearSource}
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="strip-block">
        <ImageStrip
          sources={state.sources}
          active={state.active}
          onSelect={tool.selectImage}
          onRemove={tool.removeImage}
          onAdd={onAdd}
        />
        <p className="strip-caption" title={source.name}>
          Previewing <b>{source.name}</b>
          {count > 1 && " · settings apply to all images"}
        </p>
      </div>

      {state.tool === "resize" && (
        <ResizePanel
          source={source}
          mode={state.mode}
          width={state.width}
          height={state.height}
          lockAspect={state.lockAspect}
          percent={state.percent}
          presetIndex={state.presetIndex}
          fit={state.fit}
          showFit={showFit}
          target={target}
          onMode={(mode) => dispatch({ type: "mode", mode })}
          onWidth={(value) => dispatch({ type: "width", value })}
          onHeight={(value) => dispatch({ type: "height", value })}
          onToggleLock={() => dispatch({ type: "toggleLock" })}
          onPercent={(value) => dispatch({ type: "percent", value })}
          onPreset={(index) => dispatch({ type: "preset", index })}
          onFit={(fit) => dispatch({ type: "fit", fit })}
        />
      )}

      {state.tool === "upscale" && (
        <UpscalePanel
          up={state.up}
          target={target}
          onChange={(patch) => dispatch({ type: "up", patch })}
        />
      )}

      {state.tool === "removebg" && (
        <CutoutPanel
          bg={state.bg}
          keySwatch={keySwatch}
          onChange={(patch) => dispatch({ type: "bg", patch })}
        />
      )}

      <div className="field-block">
        <span className="block-label">Output</span>
        <div className="out-row">
          <label className="field field--grow">
            <span>Format</span>
            <select
              value={state.format}
              onChange={(e) =>
                dispatch({ type: "format", format: e.target.value as OutputFormat })
              }
            >
              {/* JPG has no alpha channel, so a transparent cut-out cannot use it. */}
              <option value="image/jpeg" disabled={needsAlpha}>
                JPG
              </option>
              <option value="image/png">PNG</option>
              <option value="image/webp">WebP</option>
            </select>
          </label>
        </div>

        {state.format !== "image/png" && (
          <label className="field">
            <span>
              Quality <b>{Math.round(state.quality * 100)}</b>
            </span>
            <input
              type="range"
              min={10}
              max={100}
              value={Math.round(state.quality * 100)}
              onChange={(e) => dispatch({ type: "quality", value: Number(e.target.value) / 100 })}
            />
          </label>
        )}
      </div>

      <Readout source={source} target={target} blob={output?.blob ?? null} />

      <div className="panel-actions">
        {count > 1 ? (
          <>
            <button
              type="button"
              className="primary-btn panel-actions-full"
              disabled={Boolean(batch)}
              onClick={tool.downloadAll}
            >
              <DownloadIcon />
              {batch
                ? `Resizing ${batch.done} / ${batch.total}…`
                : `Download all ${count} (.zip)`}
            </button>
            <button
              type="button"
              className="secondary-btn"
              disabled={!output}
              onClick={tool.download}
            >
              Download this one
            </button>
          </>
        ) : (
          <button
            type="button"
            className="primary-btn"
            disabled={!output}
            onClick={tool.download}
          >
            <DownloadIcon />
            Download
          </button>
        )}
        <button
          type="button"
          className="secondary-btn"
          title="Copy the previewed image to the clipboard"
          onClick={tool.copy}
        >
          Copy
        </button>
        <button type="button" className="text-btn" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </div>
    </aside>
  );
}
