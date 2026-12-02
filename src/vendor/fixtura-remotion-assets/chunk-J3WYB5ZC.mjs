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
  Basic: () => import("./basic-YP2W3W6V.mjs").then((m) => ({ default: m.Basic })),
  Brickwork: () => import("./brickwork-QLNHVECG.mjs").then((m) => ({ default: m.Brickwork })),
  Classic: () => import("./classic-KANHW7TR.mjs").then((m) => ({ default: m.Classic })),
  CNSW: () => import("./cnsw-G5ISGWTO.mjs").then((m) => ({ default: m.CNSW })),
  CNSWPrivate: () =>
    import("./cnsw-private-IK4MQATM.mjs").then((m) => ({
      default: m.CNSWPrivate,
    })),
  Sixers: () => import("./sixers-OCG7HVEE.mjs").then((m) => ({ default: m.Sixers })),
  Thunder: () => import("./thunder-KCH6SJEP.mjs").then((m) => ({ default: m.Thunder })),
  TwoColumnClassic: () =>
    import("./twoColumnClassic-EB4MCM42.mjs").then((m) => ({
      default: m.TwoColumnClassic,
    })),
  Mudgeeraba: () =>
    import("./mudgeeraba-WOLRAOBM.mjs").then((m) => ({
      default: m.Mudgeeraba,
    })),
  BroadcastPro: () =>
    import("./broadcastPro-HCHL72F4.mjs").then((m) => ({
      default: m.BroadcastPro,
    })),
  BroadcastProRounded: () =>
    import("./broadcastProRounded-6WV5CJHA.mjs").then((m) => ({
      default: m.BroadcastProRounded,
    })),
  Scoreline: () => import("./scoreline-QCYY6MP4.mjs").then((m) => ({ default: m.Scoreline })),
  NightSession: () =>
    import("./nightSession-Z2T3UMUY.mjs").then((m) => ({
      default: m.NightSession,
    })),
};

// src/package/loadPreviewTemplate.ts
function loadPreviewTemplateComponent(templateId) {
  const loader = TEMPLATE_PREVIEW_LOADERS[templateId];
  return loader().then((m) => m.default);
}

export { getProductionCompositionMeta, loadPreviewTemplateComponent };
//# sourceMappingURL=chunk-J3WYB5ZC.mjs.map
