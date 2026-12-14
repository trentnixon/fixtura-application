"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { TypographyMuted } from "@/components/typography";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { RemotionThumbnailStill } from "@/features/remotion-asset-preview";
import {
  previewCompositionKeyFromData,
  previewMediaKeyFromData,
} from "@/features/remotion-asset-preview/utils/preview-media-key-from-data";
import { cn } from "@/lib/utils";

import {
  DASHBOARD_PREVIEW_FILMSTRIP_REMOTION_ROOT_CLASS,
  DASHBOARD_PREVIEW_HERO_REMOTION_ROOT_CLASS,
} from "../_constants/dashboard-preview-layout";

import type { RemotionAssetPreviewState } from "@/features/remotion-asset-preview";
import type { ReactNode } from "react";

type DashboardAssetPreviewHeroStageProps = {
  state: RemotionAssetPreviewState;
};

function PreviewStageMessage({
  children,
  tone = "muted",
}: {
  children: string;
  tone?: "muted" | "error";
}) {
  return (
    <div
      className={cn(
        "border-border/60 bg-background/80 mx-auto flex min-h-[min(40vh,280px)] max-w-md items-center justify-center rounded-2xl border border-dashed px-6 py-10 text-center",
        tone === "error" && "text-destructive border-destructive/30",
      )}
    >
      <TypographyMuted
        className={cn("max-w-md text-sm leading-relaxed", tone === "error" && "text-destructive")}
      >
        {children}
      </TypographyMuted>
    </div>
  );
}

function HeroPreviewSkeleton() {
  return (
    <div
      className="flex min-h-[min(52vh,420px)] w-full items-center justify-center py-2"
      role="status"
      aria-busy="true"
      aria-label="Loading preview"
    >
      <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-5">
        <Skeleton className={cn("shrink-0", DASHBOARD_PREVIEW_HERO_REMOTION_ROOT_CLASS)} />
        <div className="flex gap-2 overflow-hidden lg:flex-col lg:gap-2.5">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              className={cn("shrink-0", DASHBOARD_PREVIEW_FILMSTRIP_REMOTION_ROOT_CLASS)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FilmstripButton({
  index,
  selected,
  onSelect,
  children,
  layout,
}: {
  index: number;
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  layout: "row" | "column";
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Preview frame ${index + 1}`}
      className={cn(
        "focus-visible:ring-ring shrink-0 cursor-pointer rounded-md transition-[box-shadow,opacity] focus-visible:ring-2 focus-visible:outline-none",
        selected ? "ring-primary shadow-md ring-2 ring-inset" : "opacity-80 hover:opacity-100",
        layout === "row" && "snap-start",
      )}
    >
      {children}
    </button>
  );
}

function ReadyHeroStage({
  state,
  selectedIndex,
  onSelectIndex,
  onHeroRenderStateChange,
}: {
  state: RemotionAssetPreviewState & {
    status: "ready";
    data: NonNullable<RemotionAssetPreviewState["data"]>;
  };
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onHeroRenderStateChange?: (phase: "waiting" | "resume") => void;
}) {
  const { data, durationInFrames, frameTargets } = state;
  const mediaKey = previewMediaKeyFromData(data);
  const safeIndex = Math.min(selectedIndex, Math.max(0, frameTargets.length - 1));
  const heroTarget = frameTargets[safeIndex];
  const showFilmstrip = frameTargets.length > 1;

  if (heroTarget == null) {
    return <PreviewStageMessage>No preview frames.</PreviewStageMessage>;
  }

  const filmstripItems = frameTargets.map((target, index) => {
    const thumb = (
      <RemotionThumbnailStill
        data={data}
        durationInFrames={durationInFrames}
        frameToDisplay={target.frameToDisplay}
        frameKey={`${mediaKey}-dash-strip-${index}-${target.desired}`}
        previewRootClassName={DASHBOARD_PREVIEW_FILMSTRIP_REMOTION_ROOT_CLASS}
      />
    );

    return (
      <FilmstripButton
        key={`${mediaKey}-strip-${index}`}
        index={index}
        selected={index === safeIndex}
        onSelect={() => onSelectIndex(index)}
        layout={showFilmstrip ? "column" : "row"}
      >
        {thumb}
      </FilmstripButton>
    );
  });

  return (
    <div className="flex min-h-[min(52vh,420px)] w-full items-center justify-center py-2">
      <div
        className={cn(
          "flex max-w-full flex-col items-center gap-4",
          showFilmstrip && "lg:flex-row lg:items-center lg:gap-5",
        )}
      >
        <div className="flex shrink-0 justify-center">
          <RemotionThumbnailStill
            data={data}
            durationInFrames={durationInFrames}
            frameToDisplay={heroTarget.frameToDisplay}
            frameKey={`${mediaKey}-dash-hero-${safeIndex}-${heroTarget.desired}`}
            previewRootClassName={DASHBOARD_PREVIEW_HERO_REMOTION_ROOT_CLASS}
            {...(onHeroRenderStateChange != null
              ? { onRenderStateChange: onHeroRenderStateChange }
              : {})}
          />
        </div>

        {showFilmstrip ? (
          <div className="flex w-full min-w-0 justify-center lg:w-auto lg:shrink-0">
            <ScrollArea
              orientation="both"
              aria-label="Preview frames"
              verticalScrollBarClassName="hidden lg:flex"
              horizontalScrollBarClassName="lg:hidden"
              viewportClassName="max-lg:snap-x max-lg:snap-proximity [&>div]:!block"
              className={cn(
                "max-w-full min-w-0",
                "max-lg:-mx-5 max-lg:w-full max-lg:px-5 max-lg:pb-1",
                "lg:h-[min(52vh,420px)] lg:w-[5.5rem] lg:pr-1",
              )}
            >
              <div
                className={cn(
                  "flex justify-center gap-2.5 p-1",
                  "max-lg:w-max max-lg:flex-row",
                  "lg:w-full lg:flex-col lg:justify-start",
                )}
                style={{ scrollPaddingInline: "0.25rem" }}
              >
                {filmstripItems}
              </div>
            </ScrollArea>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Large hero still plus selectable filmstrip for additional frames. */
export function DashboardAssetPreviewHeroStage({ state }: DashboardAssetPreviewHeroStageProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedDesiredFrameRef = useRef<number | null>(null);
  const [awaitingRemotionPaint, setAwaitingRemotionPaint] = useState(false);
  const paintedMediaKeyRef = useRef<string | null>(null);

  const mediaKey =
    state.status === "ready" && state.data !== null ? previewMediaKeyFromData(state.data) : null;

  const compositionKey =
    state.status === "ready" && state.data !== null
      ? previewCompositionKeyFromData(state.data)
      : null;

  const handleSelectIndex = useCallback(
    (index: number) => {
      const desired = state.frameTargets[index]?.desired ?? null;
      selectedDesiredFrameRef.current = desired;
      setSelectedIndex(index);
    },
    [state.frameTargets],
  );

  const handleHeroRenderStateChange = useCallback(
    (phase: "waiting" | "resume") => {
      if (phase === "resume" && mediaKey != null) {
        paintedMediaKeyRef.current = mediaKey;
        setAwaitingRemotionPaint(false);
      }
    },
    [mediaKey],
  );

  useLayoutEffect(() => {
    if (mediaKey == null) return;
    if (paintedMediaKeyRef.current !== null && paintedMediaKeyRef.current !== mediaKey) {
      setAwaitingRemotionPaint(true);
    }
  }, [mediaKey]);

  useEffect(() => {
    setSelectedIndex(0);
    selectedDesiredFrameRef.current = null;
    paintedMediaKeyRef.current = null;
    setAwaitingRemotionPaint(false);
  }, [compositionKey]);

  useEffect(() => {
    if (state.frameTargets.length === 0) return;

    const desired = selectedDesiredFrameRef.current;
    if (desired != null) {
      const idx = state.frameTargets.findIndex((target) => target.desired === desired);
      if (idx >= 0) {
        setSelectedIndex(idx);
        return;
      }
    }

    setSelectedIndex((prev) => {
      if (prev >= state.frameTargets.length) {
        return state.frameTargets.length - 1;
      }
      return prev;
    });
  }, [state.frameTargets]);

  if (state.status === "unsupported-sport") {
    return (
      <PreviewStageMessage>
        Preview is available for Cricket organisations. Your sport is not supported for this preview
        yet.
      </PreviewStageMessage>
    );
  }

  if (state.status === "loading" || state.status === "idle") {
    return <HeroPreviewSkeleton />;
  }

  if (state.status === "error") {
    return (
      <PreviewStageMessage tone="error">
        {state.loadError ?? "Failed to load preview."}
      </PreviewStageMessage>
    );
  }

  if (state.status !== "ready" || state.data === null || state.frameTargets.length === 0) {
    return <PreviewStageMessage>No preview data.</PreviewStageMessage>;
  }

  return (
    <div className="relative w-full">
      <ReadyHeroStage
        state={{ ...state, status: "ready", data: state.data }}
        selectedIndex={selectedIndex}
        onSelectIndex={handleSelectIndex}
        onHeroRenderStateChange={handleHeroRenderStateChange}
      />
      {awaitingRemotionPaint ? (
        <div
          className="bg-background/75 absolute inset-0 z-10 flex items-center justify-center backdrop-blur-[1px]"
          role="status"
          aria-busy="true"
          aria-label="Loading template preview"
        >
          <HeroPreviewSkeleton />
        </div>
      ) : null}
    </div>
  );
}
