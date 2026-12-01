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
  Basic: () => import("./basic-UH22G32I.mjs").then((m) => ({ default: m.Basic })),
  Brickwork: () => import("./brickwork-ETNUTIVY.mjs").then((m) => ({ default: m.Brickwork })),
  Classic: () => import("./classic-W7R4ZBIL.mjs").then((m) => ({ default: m.Classic })),
  CNSW: () => import("./cnsw-S3ERMTO7.mjs").then((m) => ({ default: m.CNSW })),
  CNSWPrivate: () =>
    import("./cnsw-private-RUQC4MRP.mjs").then((m) => ({
      default: m.CNSWPrivate,
    })),
  Sixers: () => import("./sixers-XZOCX44K.mjs").then((m) => ({ default: m.Sixers })),
  Thunder: () => import("./thunder-ZJWUYXYA.mjs").then((m) => ({ default: m.Thunder })),
  TwoColumnClassic: () =>
    import("./twoColumnClassic-3UDDVC5T.mjs").then((m) => ({
      default: m.TwoColumnClassic,
    })),
  Mudgeeraba: () =>
    import("./mudgeeraba-N7W2J5TQ.mjs").then((m) => ({
      default: m.Mudgeeraba,
    })),
  BroadcastPro: () =>
    import("./broadcastPro-OASAWPGM.mjs").then((m) => ({
      default: m.BroadcastPro,
    })),
  BroadcastProRounded: () =>
    import("./broadcastProRounded-22WC4LX7.mjs").then((m) => ({
      default: m.BroadcastProRounded,
    })),
  Scoreline: () => import("./scoreline-6UAIYRZY.mjs").then((m) => ({ default: m.Scoreline })),
  NightSession: () =>
    import("./nightSession-IOJX6KS2.mjs").then((m) => ({
      default: m.NightSession,
    })),
};

// src/package/loadPreviewTemplate.ts
function loadPreviewTemplateComponent(templateId) {
  const loader = TEMPLATE_PREVIEW_LOADERS[templateId];
  return loader().then((m) => m.default);
}

export { getProductionCompositionMeta, loadPreviewTemplateComponent };
//# sourceMappingURL=chunk-I2ZQHXZZ.mjs.map
