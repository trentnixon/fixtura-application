"use client";

import { Thumbnail } from "@remotion/player";
import { useEffect, useRef } from "react";

import {
  REMOTION_PREVIEW_COMPOSITION_HEIGHT,
  REMOTION_PREVIEW_COMPOSITION_WIDTH,
  REMOTION_PREVIEW_FPS,
} from "@/components/remotion/_constants/remotion-player";
import "@/components/remotion/remotion-preview.css";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { FixturaTemplateScene } from "@/vendor/fixtura-remotion-assets/preview";

import type { FixturaDataset } from "@/vendor/fixtura-remotion-assets/preview";
import type { RenderLoading, ThumbnailRef } from "@remotion/player";

/** Composition-sized frame so the still has non-zero height without relying on a tall flex ancestor (Embla viewport is often `h-auto`). */
const defaultAspectFrameClassName =
  "relative mx-auto w-full min-w-0 max-w-full max-h-[min(78vh,720px)] aspect-[1080/1350] overflow-hidden rounded-xl";

export type RemotionThumbnailStillProps = {
  data: FixturaDataset;
  durationInFrames: number;
  frameToDisplay: number;
  /** Stable key for Remotion `Thumbnail` remounts (e.g. template + composition + frame). */
  frameKey: string;
  className?: string;
  aspectFrameClassName?: string;
  /**
   * Surface + sizing on `[data-remotion-preview-root]` itself (fitted to the still).
   * When set, skips the full-width aspect frame + absolute inset layout.
   */
  previewRootClassName?: string;
  renderLoading?: RenderLoading;
  onRenderStateChange?: (phase: "waiting" | "resume") => void;
};

function defaultThumbnailRenderLoading({
  previewRootClassName,
}: {
  previewRootClassName?: string;
}): RenderLoading {
  return function ThumbnailRenderLoading() {
    if (previewRootClassName != null) {
      return <Skeleton className={cn("h-full w-full rounded-[inherit]", previewRootClassName)} />;
    }
    return <Skeleton className="absolute inset-0 h-full w-full rounded-[inherit]" />;
  };
}

export function RemotionThumbnailStill({
  data,
  durationInFrames,
  frameToDisplay,
  frameKey,
  className,
  aspectFrameClassName,
  previewRootClassName,
  renderLoading,
  onRenderStateChange,
}: RemotionThumbnailStillProps) {
  const thumbnailRef = useRef<ThumbnailRef>(null);

  useEffect(() => {
    if (onRenderStateChange == null) return;
    const node = thumbnailRef.current;
    if (node == null) return;

    const onWaiting = () => onRenderStateChange("waiting");
    const onResume = () => onRenderStateChange("resume");

    node.addEventListener("waiting", onWaiting);
    node.addEventListener("resume", onResume);

    return () => {
      node.removeEventListener("waiting", onWaiting);
      node.removeEventListener("resume", onResume);
    };
  }, [frameKey, onRenderStateChange]);

  const resolvedRenderLoading =
    renderLoading ??
    defaultThumbnailRenderLoading(previewRootClassName != null ? { previewRootClassName } : {});

  const thumbnail = (
    <Thumbnail
      ref={thumbnailRef}
      key={frameKey}
      component={FixturaTemplateScene}
      durationInFrames={durationInFrames}
      compositionWidth={REMOTION_PREVIEW_COMPOSITION_WIDTH}
      compositionHeight={REMOTION_PREVIEW_COMPOSITION_HEIGHT}
      fps={REMOTION_PREVIEW_FPS}
      inputProps={{ data }}
      frameToDisplay={frameToDisplay}
      style={{ width: "100%", height: "100%" }}
      renderLoading={resolvedRenderLoading}
    />
  );

  if (previewRootClassName != null) {
    return (
      <div className={cn("flex min-h-0 w-full min-w-0 justify-center", className)}>
        <div
          data-remotion-preview-root
          className={cn("not-prose relative min-h-0 overflow-hidden", previewRootClassName)}
        >
          {thumbnail}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex min-h-0 w-full min-w-0 justify-center", className)}>
      <div className={cn(defaultAspectFrameClassName, aspectFrameClassName)}>
        <div
          data-remotion-preview-root
          className="not-prose absolute inset-0 min-h-0 min-w-0 overflow-hidden"
        >
          {thumbnail}
        </div>
      </div>
    </div>
  );
}
