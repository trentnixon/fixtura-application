import {
  buildProductionCompositionIds,
  calculateOutroDurationFromSponsors,
  hasSponsors,
  isTemplateId,
} from "./chunk-YK56TEJF.mjs";

// src/core/preview/getProductionCompositionMeta.ts
function getProductionCompositionMeta(data) {
  var _a, _b, _c;
  const videoType = data.videoMeta.video;
  const { appearance, templateVariation, metadata } = videoType;
  const templateId = appearance.template || null;
  const compositionId = metadata.compositionId || null;
  const legacyUseBackground = templateVariation.useBackground || "Solid";
  if (!templateId) {
    throw new Error("No template ID provided for production render");
  }
  if (!legacyUseBackground) {
    throw new Error("No useBackground provided for production render");
  }
  if (!compositionId) {
    throw new Error("No composition ID provided for production render");
  }
  if (!isTemplateId(templateId)) {
    throw new Error(`Unknown template ID: ${templateId}`);
  }
  const { remoteCompositionId, studioGeneratedCompositionId } = buildProductionCompositionIds({
    templateId,
    compositionId,
    legacyUseBackground,
    appearanceType: appearance.type,
  });
  const sponsors = (_a = data.videoMeta.club) == null ? void 0 : _a.sponsors;
  const doesAccountHaveSponsors = Boolean(metadata.includeSponsors) || hasSponsors(sponsors);
  const durationInFrames =
    ((_b = data.timings.FPS_INTRO) != null ? _b : 0) +
    ((_c = data.timings.FPS_MAIN) != null ? _c : 0) +
    calculateOutroDurationFromSponsors(sponsors, doesAccountHaveSponsors);
  return {
    templateId,
    remoteCompositionId,
    studioGeneratedCompositionId,
    durationInFrames,
  };
}

// src/templates/templatePreviewLoaders.ts
var TEMPLATE_PREVIEW_LOADERS = {
  Basic: () => import("./basic-SBEOF6BJ.mjs").then((m) => ({ default: m.Basic })),
  Brickwork: () => import("./brickwork-TIRZHIO7.mjs").then((m) => ({ default: m.Brickwork })),
  Classic: () => import("./classic-XRIQZBR4.mjs").then((m) => ({ default: m.Classic })),
  CNSW: () => import("./cnsw-SHVC2ULG.mjs").then((m) => ({ default: m.CNSW })),
  CNSWPrivate: () =>
    import("./cnsw-private-LSN3O3I3.mjs").then((m) => ({
      default: m.CNSWPrivate,
    })),
  Sixers: () => import("./sixers-BMMI5P2H.mjs").then((m) => ({ default: m.Sixers })),
  Thunder: () => import("./thunder-NOQCBW5Z.mjs").then((m) => ({ default: m.Thunder })),
  TwoColumnClassic: () =>
    import("./twoColumnClassic-OMXK6AQQ.mjs").then((m) => ({
      default: m.TwoColumnClassic,
    })),
  Mudgeeraba: () =>
    import("./mudgeeraba-QWVQJE6U.mjs").then((m) => ({
      default: m.Mudgeeraba,
    })),
  BroadcastPro: () =>
    import("./broadcastPro-KQKKYTO6.mjs").then((m) => ({
      default: m.BroadcastPro,
    })),
  BroadcastProRounded: () =>
    import("./broadcastProRounded-GLUFMDFG.mjs").then((m) => ({
      default: m.BroadcastProRounded,
    })),
  Scoreline: () => import("./scoreline-3CLX5GIR.mjs").then((m) => ({ default: m.Scoreline })),
  NightSession: () =>
    import("./nightSession-SWFGZZUS.mjs").then((m) => ({
      default: m.NightSession,
    })),
};

// src/package/loadPreviewTemplate.ts
function loadPreviewTemplateComponent(templateId) {
  const loader = TEMPLATE_PREVIEW_LOADERS[templateId];
  return loader().then((m) => m.default);
}

export { getProductionCompositionMeta, loadPreviewTemplateComponent };
//# sourceMappingURL=chunk-WNLCSBET.mjs.map
