import type { FixturaDataset } from "@/vendor/fixtura-remotion-assets/preview";

function readVideoMetaRecords(data: FixturaDataset): {
  appearance: Record<string, unknown> | undefined;
  meta: Record<string, unknown> | undefined;
} {
  const r = data as Record<string, unknown>;
  const vm = r["videoMeta"] as Record<string, unknown> | undefined;
  const video = vm?.["video"] as Record<string, unknown> | undefined;
  return {
    appearance: video?.["appearance"] as Record<string, unknown> | undefined,
    meta: video?.["metadata"] as Record<string, unknown> | undefined,
  };
}

/** Stable across template / branding overlay changes for the same asset preview. */
export function previewCompositionKeyFromData(data: FixturaDataset): string {
  const { meta } = readVideoMetaRecords(data);
  const comp = typeof meta?.["compositionId"] === "string" ? meta["compositionId"] : "";
  return comp;
}

export function previewMediaKeyFromData(data: FixturaDataset): string {
  const { appearance, meta } = readVideoMetaRecords(data);
  const template = typeof appearance?.["template"] === "string" ? appearance["template"] : "";
  const comp = typeof meta?.["compositionId"] === "string" ? meta["compositionId"] : "";
  return `${template}-${comp}`;
}
